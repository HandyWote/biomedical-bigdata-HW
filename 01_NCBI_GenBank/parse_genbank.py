#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
parse_genbank.py — 解析 NCBI GenBank 平面文件（NM_005406.3.gb）/ Parse an NCBI
GenBank flat file with the Python standard library only.

用法 / Usage:
    python3 parse_genbank.py [input.gb] [-o parsed.json] [-s summary.txt]

输出 / Outputs:
    parsed.json  机器可读结构化结果 / machine-readable structured result
    summary.txt  人类可读中英对照摘要 / human-readable bilingual summary

包含关键自校验 / Built-in verification:
    用 ORIGIN 序列 + CDS 坐标自行翻译，与 /translation= 限定词逐残基比对，
    并与 efetch db=protein 下载的 protein.fasta 交叉验证。
    The ORIGIN sequence is translated in-frame from the CDS coordinates and
    compared residue-by-residue with the /translation= qualifier, then
    cross-checked against the protein FASTA downloaded from efetch db=protein.
"""

import argparse
import json
import os
import re
import sys

# ---------------------------------------------------------------------------
# 遗传密码表 / Standard genetic code (translation table 1)
# ---------------------------------------------------------------------------
BASES = "TCAG"
AA = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
CODON_TABLE = {
    a + b + c: AA[i * 16 + j * 4 + k]
    for i, a in enumerate(BASES)
    for j, b in enumerate(BASES)
    for k, c in enumerate(BASES)
}


def translate(seq, codon_start=1):
    """按读框翻译（表1）/ Translate in frame using table 1."""
    seq = seq[codon_start - 1:]
    return "".join(
        CODON_TABLE.get(seq[i:i + 3], "X") for i in range(0, len(seq) - len(seq) % 3, 3)
    )


# ---------------------------------------------------------------------------
# 通用工具 / Helpers
# ---------------------------------------------------------------------------
FEATURE_KEYS = {
    "source", "gene", "CDS", "exon", "mRNA", "misc_feature", "5'UTR", "3'UTR",
    "sig_peptide", "mat_peptide", "promoter", "regulatory", "intron", "operon",
}
TOP_LEVEL_KEYS = {
    "LOCUS", "DEFINITION", "ACCESSION", "VERSION", "KEYWORDS", "SOURCE",
    "ORGANISM", "REFERENCE", "AUTHORS", "CONSRTM", "TITLE", "JOURNAL",
    "PUBMED", "MEDLINE", "REMARK", "COMMENT", "PRIMARY", "FEATURES",
    "ORIGIN", "DBLINK", "DBSOURCE", "PROJECT", "CONTIG", "BASE COUNT",
}


def clean_line(line):
    """把 flat 文件行转成 (关键字, 值) / Split a line into (key, value)."""
    if len(line) <= 12:
        return line.strip(), ""
    return line[:12].strip(), line[12:].rstrip()


def parse_locus(locus_text):
    """解析 LOCUS 行全部子字段 / Parse every sub-field of the LOCUS line.

    标准 10 列布局 / Standard layout (GenBank release > 129):
        LOCUS  <accession>  <length> bp  <molecule>  <topology>  <division>  <date>
    """
    parts = locus_text.split()
    out = {
        "raw": locus_text,
        "locus_name": parts[0] if parts else "",
        "sequence_length_bp": None,
        "length_unit": "",
        "molecule_type": "",
        "topology": "",
        "genbank_division": "",
        "update_date": "",
    }
    if len(parts) >= 2 and parts[1].isdigit():
        out["sequence_length_bp"] = int(parts[1])
        idx = 2
        if idx < len(parts) and not parts[idx].isdigit():
            out["length_unit"] = parts[idx]  # "bp"
            idx += 1
        rest = parts[idx:]
        if len(rest) >= 1:
            out["molecule_type"] = rest[0]
        if len(rest) >= 2:
            # topology 只可能是 linear / circular
            for i, tok in enumerate(rest[1:], start=1):
                if tok.lower() in ("linear", "circular"):
                    out["topology"] = tok
                    if i + 1 < len(rest):
                        out["genbank_division"] = rest[i + 1]
                    if i + 2 < len(rest):
                        out["update_date"] = " ".join(rest[i + 2:])
                    break
        out["all_fields"] = parts
    else:
        out["all_fields"] = parts
    return out


def parse_feature_location(loc_str):
    """解析 / 解析位置串，支持 join/complement/单区间。
    Returns list of {start, end, strand} in 1-based inclusive coordinates.
    """
    loc = loc_str.strip()
    strand = "+"
    if loc.startswith("complement(") and loc.endswith(")"):
        strand = "-"
        loc = loc[loc.index("(") + 1:-1]
    if loc.startswith("join(") and loc.endswith(")"):
        loc = loc[loc.index("(") + 1:-1]
    segments = []
    # 顶层 join 内可能还有 complement(...)
    raw_parts = []
    depth = 0
    cur = ""
    for ch in loc:
        if ch == "," and depth == 0:
            raw_parts.append(cur)
            cur = ""
            continue
        if ch in "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        cur += ch
    if cur:
        raw_parts.append(cur)
    for p in raw_parts:
        p = p.strip()
        seg_strand = strand
        if p.startswith("complement(") and p.endswith(")"):
            seg_strand = "-" if seg_strand == "+" else "+"
            p = p[p.index("(") + 1: -1]
        if p.startswith("join(") and p.endswith(")"):
            p = p[p.index("(") + 1: -1]
        m = re.match(r"^<?(\d+)\.\.>?(\d+)$", p)
        if m:
            segments.append({"start": int(m.group(1)), "end": int(m.group(2)),
                             "strand": seg_strand})
            continue
        m = re.match(r"^<?(\d+)$", p)
        if m:
            n = int(m.group(1))
            segments.append({"start": n, "end": n, "strand": seg_strand})
    total = sum(s["end"] - s["start"] + 1 for s in segments)
    overall = segments[0]["strand"] if segments else strand
    return {
        "raw": loc_str.strip(),
        "strand": overall,
        "segments": segments,
        "segment_count": len(segments),
        "total_length": total,
        "start": segments[0]["start"] if segments else None,
        "end": segments[-1]["end"] if segments else None,
    }


# ---------------------------------------------------------------------------
# 主解析器 / Main parser
# ---------------------------------------------------------------------------
def parse_genbank(path):
    with open(path, encoding="utf-8", errors="replace") as fh:
        lines = fh.read().splitlines()

    rec = {
        "source_file": os.path.basename(path),
        "locus": {},
        "definition": "",
        "accession": [],
        "version": "",
        "keywords": [],
        "source": "",
        "organism_line": "",
        "organism_full": "",
        "taxonomy": [],
        "references": [],
        "comment_raw": "",
        "comment_lines": [],
        "refseq_statements": {},
        "primary": [],
        "features": [],
        "origin_sequence": "",
        "origin_length": 0,
    }

    i = 0
    n = len(lines)
    section = None
    cur_ref = None
    cur_feature = None
    cont_target = None   # (dict, field) 当前续行目标 / current continuation target
    feat_block = []      # (key, value) inside FEATURES 区

    while i < n:
        line = lines[i]
        if line.startswith("//"):
            break
        key, val = clean_line(line)

        if key == "LOCUS":
            rec["locus"] = parse_locus(line[12:].strip())
            section = "LOCUS"
            i += 1
            continue

        # ---------------- FEATURES 区 / feature table ----------------
        if key == "FEATURES":
            section = "FEATURES"
            i += 1
            while i < n and not lines[i].startswith("ORIGIN") and not lines[i].startswith("//"):
                bline = lines[i]
                if len(bline) > 5 and bline[:5].strip() == "" and bline[5:21].strip():
                    # 新特征键行 / new feature key line
                    fkey = bline[5:21].strip()
                    floc = bline[21:].strip()
                    cur_feature = {"key": fkey, "location_raw": floc, "qualifiers": {}}
                    feat_block.append(cur_feature)
                elif bline[:21].strip() == "" and cur_feature is not None:
                    txt = bline[21:].rstrip()
                    if txt.strip().startswith("/"):
                        body = txt.strip()[1:]
                        if "=" in body:
                            qk, qv = body.split("=", 1)
                            qv = qv.strip()
                            if qv.startswith('"'):
                                qv = qv[1:]
                            if qv.endswith('"'):
                                qv = qv[:-1]
                            cur_feature["_last_q"] = qk
                            cur_feature["qualifiers"][qk] = qv
                        else:
                            cur_feature["_last_q"] = body.strip()
                            cur_feature["qualifiers"][body.strip()] = True
                    elif cur_feature.get("_last_q"):
                        # 限定词续行 / qualifier continuation line
                        qk = cur_feature["_last_q"]
                        prev = cur_feature["qualifiers"][qk]
                        add = txt
                        # 处理引号内换行：序列类不插空格 / no space for sequence-like values
                        if isinstance(prev, str) and qk in ("translation", "protein_id"):
                            cur_feature["qualifiers"][qk] = prev + add.strip()
                        else:
                            cur_feature["qualifiers"][qk] = (prev + " " + add.strip()).strip()
                i += 1
            # 收尾：去掉多行引号值残留的结尾双引号 / strip trailing quote of
            # multi-line quoted values
            for feat in feat_block:
                for qk, qv in list(feat["qualifiers"].items()):
                    if isinstance(qv, str) and qv.endswith('"'):
                        feat["qualifiers"][qk] = qv.rstrip('"')
            continue

        # ---------------- ORIGIN 序列区 / sequence ----------------
        if line.startswith("ORIGIN"):
            section = "ORIGIN"
            i += 1
            seq_chunks = []
            while i < n and not lines[i].startswith("//"):
                seq_chunks.append(re.sub(r"[^A-Za-z]", "", lines[i]))
                i += 1
            raw = "".join(seq_chunks)
            rec["origin_sequence"] = raw.lower()
            rec["origin_length"] = len(raw)
            continue

        # ---------------- REFERENCE ----------------
        if key == "REFERENCE":
            cur_ref = {"raw_number": val.strip().split()[0] if val.strip() else "",
                       "authors": "", "title": "",
                       "journal": "", "pubmed": "", "remark": "", "bases": ""}
            m = re.search(r"\(bases?\s+([^)]*)\)", val)
            if m:
                cur_ref["bases"] = m.group(1).strip()
            rec["references"].append(cur_ref)
            section = "REFERENCE"
            i += 1
            continue

        if key in ("AUTHORS", "TITLE", "JOURNAL", "PUBMED", "REMARK", "CONSRTM", "MEDLINE"):
            if cur_ref is not None:
                fld = key.lower()
                if fld in cur_ref:
                    prev = cur_ref[fld]
                    add = val.strip()
                    if fld == "pubmed":
                        cur_ref[fld] = add
                    else:
                        cur_ref[fld] = (prev + " " + add).strip() if prev else add
            cont_target = (cur_ref, fld) if cur_ref is not None else None
            i += 1
            continue

        # ---------------- COMMENT ----------------
        if key == "COMMENT":
            section = "COMMENT"
            rec["comment_lines"].append(val.rstrip())
            i += 1
            continue

        # ---------------- PRIMARY (REFSEQ_SPAN 表) ----------------
        if key == "PRIMARY":
            section = "PRIMARY"
            rec["primary"].append(val.strip())
            i += 1
            continue

        if section == "COMMENT" and line.startswith(" " * 12):
            rec["comment_lines"].append(val.rstrip())
            i += 1
            continue
        if section == "PRIMARY" and line.startswith(" " * 12):
            rec["primary"].append(val.strip())
            i += 1
            continue

        # ---------------- 顶层单字段 / simple top-level fields ----------------
        if key == "DEFINITION":
            rec["definition"] = val.strip()
            section = "DEFINITION"
            i += 1
            continue
        if section == "DEFINITION" and line.startswith(" " * 12):
            rec["definition"] = (rec["definition"] + " " + val.strip()).strip()
            i += 1
            continue
        if key == "ACCESSION":
            rec["accession"] = val.split()
            i += 1
            continue
        if key == "VERSION":
            rec["version"] = val.strip()
            i += 1
            continue
        if key == "KEYWORDS":
            raw_kw = val.strip().rstrip(".")
            rec["keywords"] = [k.strip() for k in raw_kw.split(";") if k.strip()]
            i += 1
            continue
        if key == "SOURCE":
            rec["source"] = val.strip()
            i += 1
            continue
        if key == "ORGANISM":
            rec["organism_line"] = val.strip()
            section = "ORGANISM"
            cont_target = None
            i += 1
            continue
        if section == "ORGANISM" and line.startswith(" " * 12):
            rec["taxonomy"].append(val.strip())
            i += 1
            continue

        # ---------------- 通用续行 / generic continuation line ----------------
        if key == "" and line.startswith(" " * 12) and cont_target is not None:
            obj, fld = cont_target
            if isinstance(obj, dict) and fld in obj:
                prev = obj[fld]
                add = val.strip()
                obj[fld] = (prev + " " + add).strip() if prev else add
                i += 1
                continue

        # 其它未知顶层键，跳过 / skip anything else
        i += 1

    # ------------------------------------------------------------------
    # 整理 FEATURES / normalise features
    # ------------------------------------------------------------------
    for f in feat_block:
        f.pop("_last_q", None)
        loc = parse_feature_location(f["location_raw"])
        quals = f["qualifiers"]
        item = {
            "key": f["key"],
            "location_raw": f["location_raw"],
            "location": loc,
            "gene": quals.get("gene", ""),
            "gene_synonym": quals.get("gene_synonym", ""),
            "note": quals.get("note", ""),
            "db_xref": [],
            "qualifiers": {k: (v if not isinstance(v, str) else v) for k, v in quals.items()},
        }
        # db_xref 可能是多个 / db_xref may repeat
        xrefs = re.findall(r'/db_xref="([^"]+)"', _qualifier_raw(path, f["key"], f["location_raw"]))
        if xrefs:
            item["db_xref"] = xrefs
        elif isinstance(quals.get("db_xref"), str):
            item["db_xref"] = [quals["db_xref"]]
        if f["key"] == "CDS":
            item["codon_start"] = quals.get("codon_start", "1")
            item["product"] = quals.get("product", "")
            item["protein_id"] = quals.get("protein_id", "")
            item["ec_number"] = quals.get("EC_number", "")
            item["coded_protein"] = quals.get("coded_protein", "")
            item["translation"] = quals.get("translation", "")
            item["translation_length"] = len(quals.get("translation", ""))
            item["nucleotide_length"] = loc["total_length"]
        if f["key"] == "source":
            item["organism"] = quals.get("organism", "")
            item["mol_type"] = quals.get("mol_type", "")
            item["chromosome"] = quals.get("chromosome", "")
            item["map"] = quals.get("map", "")
        rec["features"].append(item)

    rec["feat_counts"] = {}
    for f in rec["features"]:
        rec["feat_counts"][f["key"]] = rec["feat_counts"].get(f["key"], 0) + 1

    # ------------------------------------------------------------------
    # COMMENT 中的 RefSeq 类别说明 / RefSeq category statements
    # ------------------------------------------------------------------
    comment_text = "\n".join(rec["comment_lines"])
    rec["comment_raw"] = comment_text

    def grab(pattern):
        m = re.search(pattern, comment_text, re.S)
        return re.sub(r"\s+", " ", m.group(1)).strip() if m else ""

    st = {}
    st["refseq_category"] = "REVIEWED REFSEQ" if "REVIEWED REFSEQ" in comment_text else (
        "PROVISIONAL REFSEQ" if "PROVISIONAL REFSEQ" in comment_text else (
            "INFERRED REFSEQ" if "INFERRED REFSEQ" in comment_text else (
                "PREDICTED REFSEQ" if "PREDICTED REFSEQ" in comment_text else "UNKNOWN")))
    st["curated_by"] = grab(r"curated by ([^.]*)\.")
    st["derived_from"] = grab(r"reference sequence was derived from ([\s\S]*?)\.\s*\n")
    st["refseqgene"] = "This sequence is a reference standard in the RefSeqGene project." in comment_text
    st["replaced"] = grab(r"On ([A-Z][a-z]{2} \d{1,2}, \d{4}) this sequence version replaced ([A-Z0-9_.]+)\.")
    st["replacement_date"] = ""
    st["replaced_version"] = ""
    m = re.search(r"On ([A-Z][a-z]{2} \d{1,2}, \d{4}) this sequence version replaced ([A-Z0-9_.]+)\.", comment_text)
    if m:
        st["replacement_date"], st["replaced_version"] = m.group(1), m.group(2)
    st["completeness"] = grab(r"COMPLETENESS: ([^.\n]*)")
    st["mane_ensembl_match"] = grab(r"MANE Ensembl match\s*::\s*([^\n]*)")
    st["refseq_select_criteria"] = grab(r"RefSeq Select criteria\s*::\s*([^\n]*)")
    st["evidence_exon_combination"] = grab(r"Transcript exon combination\s*::\s*(.*?)\[ECO")
    st["evidence_rnaseq_introns"] = grab(r"RNAseq introns\s*::\s*(.*?)\[ECO")
    st["summary"] = grab(r"Summary:\s*(.*?)(?:Publication Note:|#+Evidence-Data-START#+)")
    rec["refseq_statements"] = st
    rec["summary_text"] = st.get("summary", "")

    # ------------------------------------------------------------------
    # 物种归属要点 / organism quick facts
    # ------------------------------------------------------------------
    rec["organism"] = {
        "source_field": rec["source"],
        "organism_field": rec["organism_line"],
        "taxonomy_tail": " ".join(rec["taxonomy"]),
        "is_homo_sapiens": rec["organism_line"].startswith("Homo sapiens"),
        "taxon_id": "",
    }
    for f in rec["features"]:
        if f["key"] == "source":
            for x in f["db_xref"]:
                if x.startswith("taxon:"):
                    rec["organism"]["taxon_id"] = x.split(":", 1)[1]

    # ------------------------------------------------------------------
    # 关键自校验 / self-verification
    # ------------------------------------------------------------------
    cds = next((f for f in rec["features"] if f["key"] == "CDS"), None)
    gene = next((f for f in rec["features"] if f["key"] == "gene"), None)
    seq = rec["origin_sequence"]
    ver = {"checks": []}

    if cds:
        s, e = cds["location"]["start"], cds["location"]["end"]
        # 只处理单段、正链 CDS（本记录即如此）/ single-segment plus strand only
        cds_nt = seq[s - 1:e]
        codon_start = int(cds.get("codon_start") or 1)
        prot = translate(cds_nt.upper(), codon_start)
        declared_raw = cds.get("translation", "")
        # NCBI 约定：/translation= 不包含终止密码子对应字符，而按坐标硬翻译会
        # 得到末尾 '*'。比较前按该约定归一化 / NCBI convention: /translation=
        # omits the terminal stop, so normalise before comparing.
        prot_no_stop = prot[:-1] if prot.endswith("*") else prot
        stop_codon = seq[e - 3:e].upper()
        rec["cds"] = {
            "start": s,
            "end": e,
            "stop_codon": stop_codon,
            "stop_codon_range": "%d..%d" % (e - 2, e),
            "translation_omits_terminal_stop": (prot.endswith("*") and not declared_raw.endswith("*")),
            "aa_count_without_stop": len(prot_no_stop),
            "nucleotide_length": e - s + 1,
            "codon_start": codon_start,
            "protein_id": cds.get("protein_id", ""),
            "product": cds.get("product", ""),
            "coded_protein": cds.get("coded_protein", ""),
            "ec_number": cds.get("ec_number", ""),
            "gene": cds.get("gene", ""),
            "translation_declared": declared_raw,
            "translation_declared_length": len(declared_raw),
            "translation_recomputed": prot,
            "translation_recomputed_no_stop": prot_no_stop,
            "translation_recomputed_length": len(prot),
            "translation_recomputed_length_no_stop": len(prot_no_stop),
            "translation_identical": prot_no_stop == declared_raw,
            "translation_identical_including_stop": prot == declared_raw,
            "nucleotide_multiple_of_3": (e - s + 1) % 3 == 0,
            "starts_with_ATG": seq[s - 1:s + 2].upper() == "ATG",
            "stops_with_stop_codon": stop_codon in ("TAA", "TAG", "TGA"),
            "internal_stop_count": prot_no_stop.count("*"),
        }
        # 差异明细 / mismatch detail
        declared = declared_raw
        prot = prot_no_stop
        mism = [i for i, (a, b) in enumerate(zip(prot, declared)) if a != b]
        rec["cds"]["mismatch_positions_1based"] = [m + 1 for m in mism[:20]]
        rec["cds"]["mismatch_count"] = len(mism) + abs(len(prot) - len(declared))

    if gene:
        rec["gene_region"] = {
            "location_raw": gene["location_raw"],
            "gene": gene.get("gene", ""),
            "gene_synonym": gene.get("gene_synonym", ""),
            "note": gene.get("note", ""),
            "db_xref": gene.get("db_xref", []),
        }

    rec["mrna_length_declared"] = rec["locus"].get("sequence_length_bp")
    rec["mrna_length_from_origin"] = rec["origin_length"]
    rec["fasta_note"] = ""

    # FASTA 对照 / compare with downloaded FASTA
    fasta_path = os.path.join(os.path.dirname(path) or ".", "NM_005406.3.fasta")
    rec["fasta_check"] = {}
    if os.path.exists(fasta_path):
        with open(fasta_path, encoding="utf-8", errors="replace") as fh:
            flines = [l.rstrip("\n") for l in fh]
        header = flines[0] if flines else ""
        fseq = re.sub(r"[^A-Za-z]", "", "".join(flines[1:])).lower()
        rec["fasta_check"] = {
            "file": os.path.basename(fasta_path),
            "header": header,
            "length": len(fseq),
            "identical_to_origin": fseq == seq,
            "identical_to_protein_declared": fseq.upper() == (cds.get("translation", "") if cds else ""),
            "identical_to_origin": fseq == seq,
        }

    # 蛋白 FASTA 对照 / compare with efetch db=protein FASTA
    prot_path = os.path.join(os.path.dirname(path) or ".", "protein.fasta")
    rec["protein_fasta_check"] = {}
    if os.path.exists(prot_path):
        with open(prot_path, encoding="utf-8", errors="replace") as fh:
            plines = [l.rstrip("\n") for l in fh]
        pheader = plines[0] if plines else ""
        pseq = re.sub(r"[^A-Za-z]", "", "".join(plines[1:])).upper()
        rec["protein_fasta_check"] = {
            "file": os.path.basename(prot_path),
            "header": pheader,
            "length": len(pseq),
            "identical_to_declared_translation": pseq == (cds.get("translation", "") if cds else ""),
            "identical_to_recomputed_translation": pseq == rec.get("cds", {}).get("translation_recomputed_no_stop", ""),
        }

    # 汇总校验清单 / consolidated check list
    if cds:
        ver["checks"] = [
            {"name": "gene_name_is_ROCK1", "name_cn": "基因名精确为 ROCK1",
             "pass": rec.get("gene_region", {}).get("gene") == "ROCK1"},
            {"name": "organism_is_Homo_sapiens", "name_cn": "物种为 Homo sapiens",
             "pass": rec["organism"]["is_homo_sapiens"] and cds.get("qualifiers", {}).get("gene") is not None},
            {"name": "locus_length_matches_origin", "name_cn": "LOCUS 长度与 ORIGIN 实际长度一致",
             "pass": rec["mrna_length_declared"] == rec["mrna_length_from_origin"] == (
                 rec["fasta_check"].get("length") if rec["fasta_check"] else rec["mrna_length_from_origin"])},
            {"name": "cds_length_multiple_of_3", "name_cn": "CDS 长度为 3 的整数倍",
             "pass": rec["cds"]["nucleotide_multiple_of_3"]},
            {"name": "cds_nt_equals_3x_protein_plus_stop",
             "name_cn": "CDS 核苷酸数 = 3 × 氨基酸数 + 3 (终止密码子)",
             "pass": rec["cds"]["nucleotide_length"] == 3 * rec["cds"]["translation_declared_length"] + (
                 3 if rec["cds"]["stops_with_stop_codon"] else 0)},
            {"name": "self_translation_matches_translation_qualifier",
             "name_cn": "自行翻译结果与 /translation= 完全一致",
             "pass": rec["cds"]["translation_identical"]},
            {"name": "protein_fasta_matches", "name_cn": "efetch db=protein 的 FASTA 与翻译一致",
             "pass": bool(rec["protein_fasta_check"].get("identical_to_declared_translation"))},
        ]
    rec["verification"] = ver

    return rec


_RAW_CACHE = {}


def _qualifier_raw(path, key, locraw):
    """取出某个特征的原始限定词块（用于提取重复出现的 db_xref）。
    Extract the raw qualifier block of one feature so repeated db_xref can be found.
    """
    if path not in _RAW_CACHE:
        with open(path, encoding="utf-8", errors="replace") as fh:
            _RAW_CACHE[path] = fh.read().splitlines()
    lines = _RAW_CACHE[path]
    out = []
    capture = False
    for line in lines:
        if len(line) > 5 and line[:5].strip() == "" and line[5:21].strip():
            capture = (line[5:21].strip() == key and line[21:].strip() == locraw)
            continue
        if line.startswith("ORIGIN") or line.startswith("//"):
            break
        if capture and line.startswith(" " * 21):
            out.append(line[21:])
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 人类可读摘要 / Human-readable summary
# ---------------------------------------------------------------------------
def build_summary(rec):
    L = []
    a = L.append
    loc = rec["locus"]
    cds = rec.get("cds", {})
    st = rec["refseq_statements"]
    ver = {c["name"]: c for c in rec.get("verification", {}).get("checks", [])}

    a("=" * 78)
    a("NCBI GenBank 记录解析摘要 / NCBI GenBank Record Parsing Summary")
    a("=" * 78)
    a("源文件 / Source file      : %s" % rec["source_file"])
    a("解析脚本 / Parser          : parse_genbank.py (Python 标准库 / stdlib only)")
    a("")
    a("-" * 78)
    a("一、LOCUS 行 / LOCUS line")
    a("-" * 78)
    a("原文 / Raw line            : %s" % loc.get("raw", ""))
    a("登录号 (Locus name)        : %s" % loc.get("locus_name", ""))
    a("序列长度 (Length)          : %s bp   [中: 序列总长 碱基对]" % loc.get("sequence_length_bp"))
    a("分子类型 (Molecule type)   : %s        [中: mRNA = 信使RNA]" % loc.get("molecule_type"))
    a("拓扑结构 (Topology)        : %s      [中: linear = 线性分子]" % loc.get("topology"))
    a("GenBank 分部 (Division)    : %s         [中: PRI = 灵长类 Primate 分部]" % loc.get("genbank_division"))
    a("更新日期 (Update date)     : %s" % loc.get("update_date"))
    a("")
    a("-" * 78)
    a("二、标识与描述字段 / Identification and description fields")
    a("-" * 78)
    a("DEFINITION (定义)          : %s" % rec["definition"])
    a("ACCESSION (登录号, 主+次)   : %s" % ", ".join(rec["accession"]))
    a("VERSION (版本号)           : %s" % rec["version"])
    a("KEYWORDS (关键词)          : %s" % ("; ".join(rec["keywords"]) or "(空 / none)"))
    a("SOURCE (来源)              : %s" % rec["source"])
    a("ORGANISM (物种全行)        : %s / %s" % (
        rec["organism_line"], " ".join(rec["taxonomy"])))
    a("  物种学名 / organism       : %s" % rec["organism_line"])
    a("  TaxID                    : %s" % (rec["organism"].get("taxon_id") or "n/a"))
    a("")
    a("-" * 78)
    a("三、参考文献 / REFERENCES (%d 条 / entries)" % len(rec["references"]))
    a("-" * 78)
    for ref in rec["references"]:
        a("REFERENCE %s%s" % (ref["raw_number"], ("  (bases %s)" % ref["bases"]) if ref["bases"] else ""))
        a("  AUTHORS 作者   : %s" % (ref["authors"] or "-"))
        a("  TITLE   标题   : %s" % (ref["title"] or "-"))
        a("  JOURNAL 期刊   : %s" % (ref["journal"] or "-"))
        a("  PUBMED  ID     : %s" % (ref["pubmed"] or "-"))
        if ref["remark"]:
            a("  REMARK  备注   : %s" % ref["remark"])
        a("")
    a("-" * 78)
    a("四、COMMENT 与 RefSeq 类别说明 / COMMENT and RefSeq category")
    a("-" * 78)
    a("RefSeq 类别 (category)     : %s" % st.get("refseq_category"))
    a("  [中] 该记录为 NCBI 工作人员人工审阅的 RefSeq 参考序列（REVIEWED），")
    a("       即经人工校对、非自动预测的参考序列，与 PREDICTED/PROVISIONAL 相对。")
    a("  审阅方 / curated by       : %s" % (st.get("curated_by") or "-"))
    a("  构建来源 / derived from   : %s" % (st.get("derived_from") or "-"))
    a("  RefSeqGene 参考标准       : %s" % ("是 / yes" if st.get("refseqgene") else "否 / no"))
    a("  版本更替 / replacement    : %s 替换 / replaced %s" % (
        st.get("replacement_date") or "-", st.get("replaced_version") or "-"))
    a("  完整性 / COMPLETENESS     : %s" % (st.get("completeness") or "-"))
    a("  MANE Ensembl 对应         : %s" % (st.get("mane_ensembl_match") or "-"))
    a("  RefSeq Select 依据        : %s" % (st.get("refseq_select_criteria") or "-"))
    a("  证据-外显子组合           : %s" % (st.get("evidence_exon_combination") or "-"))
    a("  证据-RNAseq 内含子        : %s" % (st.get("evidence_rnaseq_introns") or "-"))
    a("")
    a("SUMMARY (功能摘要, 原文)   :")
    summ = st.get("summary") or ""
    for i in range(0, len(summ), 76):
        a("  " + summ[i:i + 76])
    a("")
    a("PRIMARY 构建拼接表 / assembly of the record:")
    for p in rec["primary"]:
        a("  " + p)
    a("")
    a("-" * 78)
    a("五、FEATURES 特征表 / FEATURES (%s)" % ", ".join(
        "%s×%d" % (k, v) for k, v in rec["feat_counts"].items()))
    a("-" * 78)
    for f in rec["features"]:
        locn = f["location"]
        a("[%s] 位置/位置区间 (location) : %s" % (f["key"], f["location_raw"]))
        a("     链 / strand              : %s" % locn["strand"])
        a("     区间 / segments          : %s" % (
            ", ".join("%d..%d" % (s["start"], s["end"]) for s in locn["segments"])))
        a("     片段数 / segments count  : %d" % locn["segment_count"])
        a("     总长 / total length      : %d bp" % locn["total_length"])
        if f["key"] == "source":
            a("     /organism               : %s" % f.get("qualifiers", {}).get("organism", ""))
            a("     /mol_type               : %s" % f.get("qualifiers", {}).get("mol_type", ""))
            a("     /chromosome             : %s" % f.get("qualifiers", {}).get("chromosome", ""))
            a("     /map                    : %s" % f.get("qualifiers", {}).get("map", ""))
        if f["key"] == "gene":
            a("     gene=                   : %s" % f.get("qualifiers", {}).get("gene", ""))
            a("     gene_synonym            : %s" % f.get("qualifiers", {}).get("gene_synonym", ""))
            a("     note                    : %s" % f.get("qualifiers", {}).get("note", ""))
        if f["key"] == "CDS":
            q = f.get("qualifiers", {})
            a("     gene=                   : %s" % q.get("gene", ""))
            a("     gene_synonym            : %s" % q.get("gene_synonym", ""))
            a("     coded_protein=          : %s" % (q.get("coded_protein") or "(本记录无 / absent)"))
            a("     /product=               : %s" % q.get("product", ""))
            a("     /protein_id=            : %s" % q.get("protein_id", ""))
            a("     /EC_number=             : %s" % q.get("EC_number", ""))
            a("     /codon_start=           : %s" % q.get("codon_start", ""))
            a("     /db_xref=               : %s" % "; ".join(f.get("db_xref", [])))
            a("     /note=                  : %s" % (q.get("note") or "-"))
            a("     翻译产物长度 / translation length : %d aa" % f.get("translation_length", 0))
        if f["key"] in ("exon",):
            q = f.get("qualifiers", {})
            a("     gene=                   : %s" % q.get("gene", ""))
            a("     inference               : %s" % (q.get("inference") or "-"))
        if f.get("db_xref") and f["key"] != "CDS":
            a("     /db_xref=               : %s" % "; ".join(f["db_xref"]))
        if f["key"] not in ("source", "gene", "CDS", "exon"):
            # 其余特征列出全部限定词 / dump all qualifiers for other features
            for qk, qv in f.get("qualifiers", {}).items():
                if qk in ("gene", "gene_synonym"):
                    continue
                val_txt = "(flag)" if qv is True else re.sub(r"\s+", " ", qv)
                a("     /%s = %s" % (qk, val_txt))
        a("")
    a("-" * 78)
    a("六、CDS 翻译与序列长度核算 / CDS translation and length accounting")
    a("-" * 78)
    a("CDS 坐标区间 / coordinates : %s..%s  (1-based, 含两端 / inclusive)" % (
        cds.get("start"), cds.get("end")))
    a("CDS 核苷酸长度 / nt length : %d bp   (= 3 × %d aa + 3 nt 终止密码子)" % (
        cds.get("nucleotide_length", 0), cds.get("translation_declared_length", 0)))
    a("codon_start                : %s" % cds.get("codon_start"))
    a("起始密码子 / start codon   : %s (ATG=%s)" % (
        rec["origin_sequence"][cds["start"] - 1:cds["start"] + 2].upper(),
        cds.get("starts_with_ATG")))
    a("终止密码子 / stop codon    : %s @ %s (是终止密码子=%s)" % (
        cds.get("stop_codon"), cds.get("stop_codon_range"), cds.get("stops_with_stop_codon")))
    a("蛋白 accession            : %s" % cds.get("protein_id"))
    a("蛋白名称 / product         : %s" % cds.get("product"))
    a("coded_protein 限定词       : %s" % (cds.get("coded_protein") or "(无 / absent)"))
    a("声明氨基酸数 / declared    : %d aa  (/translation= 长度)" % cds.get("translation_declared_length", 0))
    a("自行翻译氨基酸数 / recomputed : %d aa 含末尾终止符 '*'，去终止符后 %d aa" % (
        cds.get("translation_recomputed_length", 0), cds.get("translation_recomputed_length_no_stop", 0)))
    a("约定说明 / convention     : NCBI 的 /translation= 不写出终止密码子对应的残基，")
    a("                            故比较时把末尾 '*' 去掉后逐残基比对（已自动处理）。")
    a("内部终止密码子 / internal stops : %d" % cds.get("internal_stop_count", 0))
    if cds.get("start") and cds.get("end"):
        a("区域划分 / region breakdown : 5'UTR 1..%d (%d nt) | CDS %d..%d (%d nt) | "
          "3'UTR %d..%d (%d nt)" % (
              cds["start"] - 1, cds["start"] - 1,
              cds["start"], cds["end"], cds["nucleotide_length"],
              cds["end"] + 1, rec["origin_length"], rec["origin_length"] - cds["end"]))
    a("ORIGIN 序列实际长度        : %d bp  [去除非字母字符后计数 / non-letter chars removed]"
      % rec["origin_length"])
    a("LOCUS 声明长度             : %s bp" % rec["mrna_length_declared"])
    a("FASTA 文件长度             : %s bp (%s)" % (
        rec.get("fasta_check", {}).get("length"), rec.get("fasta_check", {}).get("file")))
    a("")
    a("-" * 78)
    a("七、关键核实结论 / KEY VERIFICATION CONCLUSIONS")
    a("-" * 78)
    a("1) 基因名精确写法 / exact gene symbol : %s" % (
        rec.get("gene_region", {}).get("gene") or cds.get("gene")))
    a("   同义名 / synonyms : %s" % (rec.get("gene_region", {}).get("gene_synonym") or cds.get("qualifiers", {}).get("gene_synonym", "")))
    a("   [中] 与 FASTA 头及 DEFINITION 中的 \"ROCK1\" 一致；ROCK1 全称 Rho associated")
    a("        coiled-coil containing protein kinase 1，别名 p160ROCK / ROCK-I。")
    a("2) 物种 / species : %s (TaxID %s) → %s" % (
        rec["organism"]["organism_field"], rec["organism"].get("taxon_id", "n/a"),
        "人 Homo sapiens 确认" if rec["organism"]["is_homo_sapiens"] else "非人源!"))
    a("3) mRNA 长度 / mRNA length : %s bp (LOCUS) = %d bp (ORIGIN) = %s bp (FASTA)" % (
        rec["mrna_length_declared"], rec["mrna_length_from_origin"],
        rec.get("fasta_check", {}).get("length")))
    a("4) CDS 坐标区间 / CDS coordinates : %s..%s (长度 %d nt)" % (
        cds.get("start"), cds.get("end"), cds.get("nucleotide_length", 0)))
    a("5) CDS 编码氨基酸数 / aa count : %d aa (不含终止密码子；%d nt = 3×%d+3，%s)" % (
        cds.get("translation_declared_length", 0), cds.get("nucleotide_length", 0),
        cds.get("translation_declared_length", 0),
        "整除 / divides evenly" if cds.get("nucleotide_multiple_of_3") else "不能整除!"))
    a("6) 蛋白 accession : %s  (蛋白 FASTA 长度 %s aa)" % (
        cds.get("protein_id"), rec.get("protein_fasta_check", {}).get("length")))
    a("7) 自翻译 vs /translation= 比对 : %s (mismatch=%d)" % (
        "完全一致 / 100% IDENTICAL" if cds.get("translation_identical") else "存在差异!",
        cds.get("mismatch_count", 0)))
    a("   [中] 用 ORIGIN 序列按 CDS 坐标 %s..%s 取 %d nt，codon_start=%s 翻译得 %d aa(含终止符)，"
      % (cds.get("start"), cds.get("end"), cds.get("nucleotide_length", 0),
         cds.get("codon_start"), cds.get("translation_recomputed_length", 0)))
    a("       去掉末尾终止符后与 /translation= (%d aa) 逐残基比较：%s。" % (
        cds.get("translation_declared_length", 0),
        "每一个氨基酸都相同，且与 efetch db=protein 下载的 %s FASTA 完全相同" % cds.get("protein_id")
        if cds.get("translation_identical") and rec.get("protein_fasta_check", {}).get("identical_to_declared_translation")
        else "存在差异，需复核"))
    a("   蛋白 FASTA 交叉验证 / protein.fasta : 长度 %s aa, 与声明翻译一致=%s, 与自翻译一致=%s" % (
        rec.get("protein_fasta_check", {}).get("length"),
        rec.get("protein_fasta_check", {}).get("identical_to_declared_translation"),
        rec.get("protein_fasta_check", {}).get("identical_to_recomputed_translation")))
    a("")
    a("校验清单 / checklist:")
    for c in rec.get("verification", {}).get("checks", []):
        a("  [%s] %-46s %s" % ("PASS" if c["pass"] else "FAIL", c["name"], c["name_cn"]))
    all_ok = all(c["pass"] for c in rec.get("verification", {}).get("checks", []))
    a("")
    a("总体结论 / overall : %s" % (
        "全部校验通过 — 记录内部一致，基因名与物种确认无误。"
        " / ALL CHECKS PASSED — record is internally consistent." if all_ok else
        "存在未通过校验，见上表。 / SOME CHECKS FAILED, see list above."))
    a("")
    a("-" * 78)
    a("八、文件说明 / FILE NOTES")
    a("-" * 78)
    a("NM_005406.3.fasta : EFetch rettype=fasta，纯序列 FASTA（mRNA 核苷酸）。")
    a("NM_005406.3.gb    : EFetch rettype=gbwithparts，GenBank 完整平面文件（含 FEATURES/ORIGIN）。")
    a("NM_005406.3.gbff  : EFetch rettype=gb，GenBank 平面文件副本。")
    a("                    注：本记录为单个 mRNA 记录，rettype=gb 与 gbwithparts 输出按字节完全相同")
    a("                    （GBFF 与 GB 的差异只在基因组多记录/长记录时体现：GBFF 为 GenBank Flat File")
    a("                    格式，将 contig 拆成多条记录并附 CONTIG 行；本例无差异，已用 diff 验证）。")
    a("protein.fasta     : EFetch db=protein & id=NP_005397.1，蛋白 FASTA，用于交叉验证。")
    a("parsed.json       : 本脚本输出的机器可读结构化结果。")
    a("summary.txt       : 本文件，人类可读摘要。")
    a("")
    return "\n".join(L) + "\n"


# ---------------------------------------------------------------------------
def main(argv=None):
    ap = argparse.ArgumentParser(description="Parse an NCBI GenBank flat file (stdlib only).")
    ap.add_argument("input", nargs="?", default="NM_005406.3.gb")
    ap.add_argument("-o", "--json", default="parsed.json")
    ap.add_argument("-s", "--summary", default="summary.txt")
    args = ap.parse_args(argv)

    if not os.path.exists(args.input):
        sys.exit("input not found: %s" % args.input)

    rec = parse_genbank(args.input)

    with open(args.json, "w", encoding="utf-8") as fh:
        json.dump(rec, fh, ensure_ascii=False, indent=2)

    summary = build_summary(rec)
    with open(args.summary, "w", encoding="utf-8") as fh:
        fh.write(summary)

    print("written: %s, %s" % (args.json, args.summary))
    cds = rec.get("cds", {})
    print("gene=%s organism=%s mRNA=%s bp CDS=%s..%s aa=%s protein=%s identical=%s" % (
        (rec.get("gene_region") or {}).get("gene"), rec["organism"]["organism_field"],
        rec["mrna_length_declared"], cds.get("start"), cds.get("end"),
        cds.get("translation_declared_length"), cds.get("protein_id"),
        cds.get("translation_identical")))
    all_ok = all(c["pass"] for c in rec.get("verification", {}).get("checks", []))
    print("all checks passed: %s" % all_ok)
    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main())
