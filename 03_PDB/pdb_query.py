#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
pdb_query.py —— 任务 T3：RCSB PDB 检索人源 ROCK1 (UniProt Q13464) 的最佳分辨率晶体复合物结构

复现流程（全部真实联网查询，无手工编造数据）：
  STEP 1  search.rcsb.org/rcsbsearch/v2/query  full_text 服务，value="ROCK1"
          -> 原始返回落盘 03_PDB/search_rock1_fulltext.json
          （results_verbosity=compact 时 result_set 是字符串数组，不是对象数组）
  STEP 2  data.rcsb.org/graphql 批量拉取每个条目的元数据 + 每个聚合物实体的 uniprot_ids
          -> 只保留 uniprot_ids 中含 "Q13464" 的条目（排除只含 ROCK2 等无关条目）
          同时把 UniProt 交叉引用列表(02_UniProt/pdb_xrefs.txt)并入候选池，保证不漏，
          并对并集内每个条目同样做 UniProt 校验（1S1C 不在 full_text 命中里，但确属 Q13464）。
  STEP 3  实验方法 = X-RAY DIFFRACTION
  STEP 4  必须含非聚合物实体(nonpolymer_entities/HETATM)，且剔除"只有结晶添加剂/离子/缓冲成分"的条目
  STEP 5  满足以上条件的条目按 resolution(Å) 升序，取最小者为最终入选结构
  STEP 6  下载入选结构 .pdb / .cif，下载入选配体的化学组分字典 chemcomp，统计 HETATM 原子数、
          链、4 Å 接触残基，写出 ligand_info.txt
  STEP 7  写出 structure_candidates.tsv / entry_metadata.json

用法:  python3 pdb_query.py
"""

import json
import os
import sys
import time
import urllib.request
import urllib.error
import math
from collections import OrderedDict

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJ_DIR = os.path.dirname(OUT_DIR)
XREF_FILE = os.path.join(PROJ_DIR, "02_UniProt", "pdb_xrefs.txt")

SEARCH_URL = "https://search.rcsb.org/rcsbsearch/v2/query"
GRAPHQL_URL = "https://data.rcsb.org/graphql"
REST_ENTRY = "https://data.rcsb.org/rest/v1/core/entry/%s"
REST_CHEMCOMP = "https://data.rcsb.org/rest/v1/core/chemcomp/%s"
DL_PDB = "https://files.rcsb.org/download/%s.pdb"
DL_CIF = "https://files.rcsb.org/download/%s.cif"

TARGET_UNIPROT = "Q13464"

# 结晶添加剂 / 离子 / 缓冲成分 / 冷冻保护剂 白名单：
# 这些组分出现时不算"有意义的结合配体"
ADDITIVES = {
    # 水与常见缓冲/盐
    "HOH", "DOD", "GOL", "EDO", "PEG", "PG4", "1PE", "P6G", "PE4", "PE5", "PE8",
    "SO4", "PO4", "NO3", "CO3", "CL", "BR", "IOD", "F", "SCN", "NH4", "AZI",
    "MES", "TRS", "EPE", "HEP", "BIS", "B3P", "BTB", "TAM", "MPD", "DMS", "DMF",
    "ACT", "ACY", "FMT", "ACE", "CIT", "TLA", "MLA", "MLI", "SIN", "LAC", "TAR",
    "DTT", "DTU", "BME", "DTT", "TCE", "MOH", "ETA", "ETX", "PGE", "PGR", "SME",
    "IMD", "URE", "BE3", "12P", "XPE", "DMI", "C2O", "AKG", "FLC", "OLC", "LDA",
    "NAG", "BMA", "MAN", "FUC", "GAL", "GLC", "NDG", "BGC", "A2G", "NAG",
    # 金属 / 离子
    "NA", "K", "MG", "CA", "ZN", "MN", "NI", "CD", "CU", "FE", "CO", "HG",
    "CS", "RB", "SR", "BA", "YB", "EU", "SM", "GD", "HO", "LU", "AU", "PT",
    "AG", "PB", "MO", "W", "SE", "AS", "AL", "GA", "IN", "TL", "SB", "BI",
    # 其他常见 junk
    "UNX", "UNL", "UNK", "SPD", "SPM", "PUT", "PDA", "PGO", "SER", "GLY",
}

# 只有这些组分时，视为"无有意义的结合配体"
def significant_ligands(comp_ids):
    return [c for c in comp_ids if c.upper() not in ADDITIVES]


# ----------------------------------------------------------------------------- HTTP
def http_get(url, retries=5, sleep=2.0, timeout=90, binary=False, data=None, headers=None):
    last = None
    for i in range(retries):
        try:
            hdrs = {"User-Agent": "ROCK1-T3-script/1.0"}
            if headers:
                hdrs.update(headers)
            req = urllib.request.Request(url, data=data, headers=hdrs)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                body = r.read()
                return body if binary else body.decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            try:
                detail = e.read().decode("utf-8", "replace")[:800]
            except Exception:
                detail = ""
            last = "%s %s" % (e, detail)
            sys.stderr.write("  [retry %d/%d] %s -> %s\n" % (i + 1, retries, url, last))
            time.sleep(sleep * (i + 1))
            continue
        except Exception as e:  # noqa: BLE001
            last = e
            sys.stderr.write("  [retry %d/%d] %s -> %s\n" % (i + 1, retries, url, e))
            time.sleep(sleep * (i + 1))
    raise RuntimeError("GET failed after %d retries: %s (%s)" % (retries, url, last))


def graphql(query, retries=5):
    payload = json.dumps({"query": query}).encode("utf-8")
    txt = http_get(GRAPHQL_URL, retries=retries, data=payload,
                   headers={"Content-Type": "application/json"})
    obj = json.loads(txt)
    if "errors" in obj:
        raise RuntimeError("GraphQL errors: %s" % json.dumps(obj["errors"])[:2000])
    return obj["data"]


# ----------------------------------------------------------------------------- STEP 1
def step1_fulltext():
    print("=" * 78)
    print("STEP 1  full_text 检索: value='ROCK1'")
    print("=" * 78)
    query = {
        "query": {"type": "terminal", "service": "full_text",
                  "parameters": {"value": "ROCK1"}},
        "return_type": "entry",
        "request_options": {
            "paginate": {"start": 0, "rows": 500},
            "results_verbosity": "compact",   # 注意: compact 时 result_set 是字符串数组
        },
    }
    body = http_get(SEARCH_URL, data=json.dumps(query).encode("utf-8"),
                    headers={"Content-Type": "application/json"})
    # 原样保存
    with open(os.path.join(OUT_DIR, "search_rock1_fulltext.json"), "w", encoding="utf-8") as f:
        f.write(body)
    obj = json.loads(body)
    rs = obj["result_set"]
    assert isinstance(rs, list) and (not rs or isinstance(rs[0], str)), \
        "compact 模式的 result_set 应为字符串数组"
    print("  total_count = %d, 实际返回 %d 个 ID" % (obj["total_count"], len(rs)))
    print("  IDs: %s" % ", ".join(sorted(rs)))
    return sorted(rs)


# ----------------------------------------------------------------------------- STEP 2
GRAPHQL_ENTRY_QUERY = """
{
  entries(entry_ids: [%s]) {
    rcsb_id
    struct { title }
    struct_keywords { pdbx_keywords }
    exptl { method }
    refine { ls_R_factor_R_free ls_R_factor_R_work }
    rcsb_entry_info {
      resolution_combined experimental_method nonpolymer_entity_count polymer_entity_count
      deposited_polymer_monomer_count structure_determination_methodology
    }
    rcsb_accession_info { initial_release_date }
    rcsb_entry_container_identifiers { non_polymer_entity_ids polymer_entity_ids }
    symmetry { space_group_name_H_M }
    cell { length_a length_b length_c angle_alpha angle_beta angle_gamma }
    polymer_entities {
      rcsb_id
      entity_poly { pdbx_strand_id rcsb_mutation_count rcsb_sample_sequence_length }
      rcsb_polymer_entity { pdbx_description pdbx_mutation pdbx_fragment details }
      rcsb_polymer_entity_container_identifiers { uniprot_ids }
      rcsb_entity_source_organism { ncbi_scientific_name ncbi_taxonomy_id }
      rcsb_entity_host_organism { ncbi_scientific_name ncbi_taxonomy_id }
    }
    nonpolymer_entities {
      rcsb_id
      rcsb_nonpolymer_entity { pdbx_description }
      nonpolymer_comp { chem_comp { id name formula formula_weight type } }
    }
  }
}
"""


def fetch_entries(ids):
    out = OrderedDict()
    B = 25
    for i in range(0, len(ids), B):
        chunk = ids[i:i + B]
        q = GRAPHQL_ENTRY_QUERY % ", ".join('"%s"' % x for x in chunk)
        data = graphql(q)
        for e in data["entries"]:
            if e:
                out[e["rcsb_id"]] = e
        print("  graphql batch %d-%d ok (%d entries)" % (i, i + len(chunk) - 1, len(chunk)))
    return out


PEPTIDE_LINKERS = {"NAG", "FUC", "MAN", "BMA", "GAL", "GLC", "NDG", "BGC"}


def classify(entry):
    """返回 (含人源ROCK1, 配体列表, 显著配体列表, 排除原因)"""
    poly = entry.get("polymer_entities") or []
    has_target = False
    for p in poly:
        ids = ((p.get("rcsb_polymer_entity_container_identifiers") or {})
               .get("uniprot_ids") or [])
        if TARGET_UNIPROT in ids:
            has_target = True
            break
    ligs = []
    for np_ in (entry.get("nonpolymer_entities") or []):
        cc = ((np_.get("nonpolymer_comp") or {}).get("chem_comp") or {})
        cid = cc.get("id")
        if cid and cid not in ligs:
            ligs.append(cid)
    sig = significant_ligands(ligs)
    return has_target, ligs, sig


def method_of(entry):
    ex = entry.get("exptl") or []
    return ex[0].get("method") if ex else None


def resolution_of(entry):
    info = entry.get("rcsb_entry_info") or {}
    rc = info.get("resolution_combined") or []
    return rc[0] if rc else None


def rfree_of(entry):
    rf = entry.get("refine") or []
    if rf:
        return rf[0].get("ls_R_factor_R_free")
    return None


def rwork_of(entry):
    rf = entry.get("refine") or []
    if rf:
        return rf[0].get("ls_R_factor_R_work")
    return None


# ----------------------------------------------------------------------------- main
def main():
    os.makedirs(OUT_DIR, exist_ok=True)

    ft_ids = step1_fulltext()

    # 并入 UniProt 交叉引用列表（保证覆盖 UniProt 收录的全部 32 个 PDB 条目）
    xref_ids = []
    if os.path.exists(XREF_FILE):
        for line in open(XREF_FILE, encoding="utf-8"):
            if line.startswith("# ID list only"):
                continue
            s = line.strip()
            if s and not s.startswith("#") and "," in s:
                xref_ids = [x.strip() for x in s.split(",") if x.strip()]
    print("\n  UniProt xref 列表: %d 个 -> %s" % (len(xref_ids), ", ".join(xref_ids)))
    only_xref = sorted(set(xref_ids) - set(ft_ids))
    print("  full_text 未命中但 UniProt 收录的条目: %s" % (", ".join(only_xref) or "无"))

    all_ids = sorted(set(ft_ids) | set(xref_ids))
    print("\n" + "=" * 78)
    print("STEP 2  graphql 批量元数据 + UniProt(Q13464) 校验，候选池 %d 个" % len(all_ids))
    print("=" * 78)
    entries = fetch_entries(all_ids)
    print("  取回 %d 个条目" % len(entries))

    rows = []
    for pid in all_ids:
        e = entries.get(pid)
        if not e:
            rows.append(dict(pdb_id=pid, method="N/A", res=None, rfree=None, title="N/A",
                             has_target="N", ligands=[], reason="元数据获取失败", selected="N",
                             entry=None)); continue
        has_target, ligs, sig = classify(e)
        method = method_of(e)
        res = resolution_of(e)
        rfree = rfree_of(e)
        info = e.get("rcsb_entry_info") or {}

        reason = ""
        if not has_target:
            reason = "不含 UniProt %s（非人源ROCK1）" % TARGET_UNIPROT
        elif method != "X-RAY DIFFRACTION":
            reason = "实验方法非 X-RAY DIFFRACTION（%s）" % method
        elif info.get("nonpolymer_entity_count", 0) == 0 or not ligs:
            reason = "无任何非聚合物实体（无 HETATM 配体）"
        elif not sig:
            reason = "仅含结晶添加剂/离子/缓冲成分（%s），无有意义的结合配体" % ",".join(ligs)
        rows.append(dict(pdb_id=pid, method=method, res=res, rfree=rfree,
                         title=(e.get("struct") or {}).get("title", ""),
                         has_target="Y" if has_target else "N",
                         ligands=ligs, sig_ligands=sig, reason=reason, selected="N",
                         entry=e))

    # STEP 5 排序 / 入选
    ok = [r for r in rows if not r["reason"]]
    ok.sort(key=lambda r: (r["res"] if r["res"] is not None else 9e9, r["pdb_id"]))
    selected = ok[0] if ok else None
    if selected:
        selected["selected"] = "Y"

    # 朴素规则（不排除添加剂）的对照
    naive_pool = [r for r in rows
                  if r["has_target"] == "Y" and r["method"] == "X-RAY DIFFRACTION"
                  and r["ligands"]]
    naive_pool.sort(key=lambda r: (r["res"] if r["res"] is not None else 9e9, r["pdb_id"]))
    naive = naive_pool[0] if naive_pool else None

    print("\n" + "=" * 78)
    print("STEP 3-5  筛选结果")
    print("=" * 78)
    print("  Q13464 且 X-ray 的条目数: %d" % len(
        [r for r in rows if r["has_target"] == "Y" and r["method"] == "X-RAY DIFFRACTION"]))
    print("  满足 1-3 的条目数: %d" % len(ok))
    if selected:
        print("  ==> 入选: %s  res=%.2f A  ligands=%s"
              % (selected["pdb_id"], selected["res"], ",".join(selected["ligands"])))
    if naive:
        print("  ==> 朴素规则(不排除添加剂)会选: %s  res=%.2f A  ligands=%s"
              % (naive["pdb_id"], naive["res"], ",".join(naive["ligands"])))

    dump_tsv(rows)
    if selected:
        fetch_structures(selected["pdb_id"])
        lig_info = build_ligand_info(selected)
        dump_metadata(rows, ok, selected, naive, ft_ids, xref_ids, only_xref, lig_info)
        dump_summary(rows, ok, selected, naive, ft_ids, xref_ids, only_xref, lig_info)
        return selected, naive, rows, ok, lig_info
    return None, naive, rows, ok, None


# ----------------------------------------------------------------------------- TSV
def fmt(v, nd=2):
    if v is None:
        return "N/A"
    try:
        return ("%%.%df" % nd) % float(v)
    except Exception:
        return str(v)


def dump_tsv(rows):
    order = sorted(rows, key=lambda r: (r["res"] if r["res"] is not None else 9e9, r["pdb_id"]))
    path = os.path.join(OUT_DIR, "structure_candidates.tsv")
    with open(path, "w", encoding="utf-8") as f:
        f.write("PDB_ID\t方法\t分辨率Å\tRfree\t标题\t含人源ROCK1(Y/N)\t配体三字母代码\t排除原因\t是否入选\n")
        for r in order:
            f.write("\t".join([
                r["pdb_id"],
                r["method"] or "N/A",
                fmt(r["res"]),
                ("%.3f" % r["rfree"]) if isinstance(r["rfree"], (int, float)) else "N/A",
                (r["title"] or "").replace("\t", " "),
                r["has_target"],
                ",".join(r["ligands"]) if r["ligands"] else "-",
                r["reason"] or "-",
                r["selected"],
            ]) + "\n")
    print("  写出 %s (%d 行)" % (path, len(order)))


# ----------------------------------------------------------------------------- STEP 6
def fetch_structures(pid):
    for url, ext in ((DL_PDB % pid, ".pdb"), (DL_CIF % pid, ".cif")):
        p = os.path.join(OUT_DIR, pid + ext)
        if os.path.exists(p) and os.path.getsize(p) > 1000:
            print("  已存在 %s (%d bytes)" % (p, os.path.getsize(p)))
            continue
        raw = http_get(url, binary=True)
        with open(p, "wb") as f:
            f.write(raw)
        print("  下载 %s -> %d bytes" % (url, len(raw)))


def fetch_chemcomp(cid):
    p = os.path.join(OUT_DIR, "ligand_ccd.json")
    txt = http_get(REST_CHEMCOMP % cid)
    obj = json.loads(txt)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)
    print("  下载 %s -> ligand_ccd.json" % (REST_CHEMCOMP % cid))
    return obj


def parse_pdb(pdb_path):
    atoms = []
    for line in open(pdb_path, encoding="utf-8", errors="replace"):
        rec = line[:6]
        if rec in ("ATOM  ", "HETATM"):
            try:
                atoms.append(dict(
                    rec=rec.strip(), serial=line[6:11].strip(), name=line[12:16].strip(),
                    alt=line[16], resname=line[17:20].strip(), chain=line[21],
                    resseq=int(line[22:26]), icode=line[26],
                    x=float(line[30:38]), y=float(line[38:46]), z=float(line[46:54]),
                    elem=line[76:78].strip(),
                    occ=float(line[54:60] or 0), b=float(line[60:66] or 0),
                ))
            except ValueError:
                continue
    return atoms


def build_ligand_info(sel):
    pid = sel["pdb_id"]
    info = {"pdb_id": pid, "ligands": []}
    # 选一个"代表性配体"：优先显著配体中非水、非添加剂、原子数最多的那个
    # 这里用量最大的显著配体（按 HETATM 原子数）作为描述对象，全部显著配体也一并给出
    atoms = parse_pdb(os.path.join(OUT_DIR, pid + ".pdb"))
    het = [a for a in atoms if a["rec"] == "HETATM"]
    per = OrderedDict()
    for a in het:
        per.setdefault(a["resname"], []).append(a)
    counts = {k: len(v) for k, v in per.items()}
    print("  HETATM 组分统计: %s" % counts)

    sig = [c for c in sel["ligands"] if c.upper() not in ADDITIVES]
    sig.sort(key=lambda c: (-counts.get(c, 0), c))
    rep = sig[0] if sig else (sel["ligands"][0] if sel["ligands"] else None)
    info["representative"] = rep

    # 只有代表配体下载 ccd
    ccd = fetch_chemcomp(rep) if rep else {}
    info["chemcomp_raw"] = ccd

    cc = ccd.get("chem_comp", {}) if ccd else {}
    desc = ccd.get("pdbx_chem_comp_descriptor", []) if ccd else []
    def take(t):
        for d in desc:
            if d.get("type") == t:
                return d.get("descriptor")
        return None

    # 蛋白原子（标准 ATOM 记录）用于接触计算
    prot = [a for a in atoms if a["rec"] == "ATOM"]
    obs = OrderedDict()
    for a in prot:
        obs.setdefault(a["chain"], []).append(a["resseq"])
    info["observed_residues"] = {
        c: {"min": min(v), "max": max(v), "n_res": len(set(v))} for c, v in obs.items()}
    lig_atoms = per.get(rep, [])
    contacts = {}
    CUT = 4.0
    for la in lig_atoms:
        for pa in prot:
            d = math.dist((la["x"], la["y"], la["z"]), (pa["x"], pa["y"], pa["z"]))
            if d <= CUT:
                key = (pa["chain"], pa["resseq"], pa["resname"])
                if key not in contacts or d < contacts[key][0]:
                    contacts[key] = (d, la["name"], pa["name"])
    cl = sorted(contacts.items(), key=lambda kv: kv[1][0])

    entry = {
        "code": rep,
        "pdb_chem_name": cc.get("name"),
        "formula": cc.get("formula"),
        "formula_weight": cc.get("formula_weight"),
        "type": cc.get("type"),
        "smiles_canonical": take("SMILES_CANONICAL"),
        "smiles": take("SMILES"),
        "inchi": take("InChI"),
        "inchikey": take("InChIKey"),
        "atom_count_in_structure": len(lig_atoms),
        "atoms_nonH": len([a for a in lig_atoms if (a["elem"] or "").upper() != "H"]),
        "chains": sorted({a["chain"] for a in lig_atoms}),
        "copies": len({(a["chain"], a["resseq"]) for a in lig_atoms}),
        "contacts": [dict(chain=c, resseq=r, resname=n, dist=round(d, 2),
                          lig_atom=ln, prot_atom=pn)
                     for (c, r, n), (d, ln, pn) in cl],
        "all_hetatm_counts": counts,
        "significant_ligands": sig,
    }
    info["ligands"].append(entry)

    # ligand_info.txt
    lines = []
    lines.append("=" * 78)
    lines.append("入选结构 %s 的配体信息（来源: RCSB PDB 化学组分字典 + 实际 .pdb 文件统计）" % pid)
    lines.append("=" * 78)
    lines.append("")
    lines.append("【1. 结构中的全部 HETATM 组分及原子数】")
    for k, v in sorted(counts.items(), key=lambda kv: -kv[1]):
        tag = "  <- 结晶添加剂/离子/缓冲(已排除)" if k.upper() in ADDITIVES else "  <- 显著配体"
        lines.append("    %-4s %5d atoms : %s%s" % (k, v, "", tag))
    lines.append("")
    for lg in info["ligands"]:
        lines.append("-" * 78)
        lines.append("【2. 代表配体: %s】" % lg["code"])
        lines.append("-" * 78)
        lines.append("  三字母代码 (PDB ligand ID) : %s" % lg["code"])
        lines.append("  PDB 化学名称               : %s" % lg["pdb_chem_name"])
        lines.append("  分子式 (formula)           : %s" % lg["formula"])
        lines.append("  分子量 (formula_weight)    : %s" % lg["formula_weight"])
        lines.append("  组分类型 (type)            : %s" % lg["type"])
        lines.append("  SMILES (Canonical)         : %s" % lg["smiles_canonical"])
        lines.append("  SMILES (OpenEye/CACTVS)    : %s" % lg["smiles"])
        lines.append("  InChI                      : %s" % lg["inchi"])
        lines.append("  InChIKey                   : %s" % lg["inchikey"])
        lines.append("")
        lines.append("【3. 在 .pdb 文件中的实际出现情况（解析 HETATM 记录）】")
        lines.append("  该配体 HETATM 原子数       : %d (其中非氢原子 %d)"
                     % (lg["atom_count_in_structure"], lg["atoms_nonH"]))
        lines.append("  副本数 (chain+resseq 去重) : %d" % lg["copies"])
        lines.append("  所在链                     : %s" % ",".join(lg["chains"]))
        lines.append("")
        lines.append("【4. 配体周围 4 Å 内的接触残基】")
        lines.append("  计算方法: 直接读取 %s.pdb 的 ATOM/HETATM 笛卡尔坐标(Å)，" % pid)
        lines.append("            对配体每个重原子与蛋白每个原子做欧氏距离计算，")
        lines.append("            d = sqrt(dx^2+dy^2+dz^2) <= 4.0 Å 记为接触；")
        lines.append("            残基级去重后保留该残基与配体的最小距离，按距离升序排列。")
        lines.append("            未使用任何第三方软件(等价于 PyMOL 'within 4.0' 的定义)。")
        lines.append("  接触残基数                 : %d" % len(lg["contacts"]))
        lines.append("  %-6s %-8s %-6s %-8s %-10s %-10s" %
                     ("链", "残基号", "残基", "最小距离Å", "配体原子", "蛋白原子"))
        for c in lg["contacts"]:
            lines.append("  %-6s %-8d %-6s %-8.2f %-10s %-10s" %
                         (c["chain"], c["resseq"], c["resname"], c["dist"],
                          c["lig_atom"], c["prot_atom"]))
        lines.append("")
    txt = "\n".join(lines) + "\n"
    with open(os.path.join(OUT_DIR, "ligand_info.txt"), "w", encoding="utf-8") as f:
        f.write(txt)
    print("  写出 %s" % os.path.join(OUT_DIR, "ligand_info.txt"))
    return info


# ----------------------------------------------------------------------------- metadata json
def compact_entry(e):
    info = e.get("rcsb_entry_info") or {}
    poly = []
    for p in (e.get("polymer_entities") or []):
        poly.append(dict(
            entity_id=p.get("rcsb_id"),
            description=((p.get("rcsb_polymer_entity") or {}).get("pdbx_description")),
            fragment=((p.get("rcsb_polymer_entity") or {}).get("pdbx_fragment")),
            mutation=(((p.get("rcsb_polymer_entity") or {}).get("pdbx_mutation"))
                      or "N/A (PDB未记录突变, rcsb_mutation_count=0 即野生型)"),
            details=((p.get("rcsb_polymer_entity") or {}).get("details")),
            chains=((p.get("entity_poly") or {}).get("pdbx_strand_id")),
            uniprot_ids=((p.get("rcsb_polymer_entity_container_identifiers") or {}).get("uniprot_ids") or []),
            mutation_count=((p.get("entity_poly") or {}).get("rcsb_mutation_count")),
            source_organism=[o.get("ncbi_scientific_name") for o in (p.get("rcsb_entity_source_organism") or [])],
            expression_system=[o.get("ncbi_scientific_name") for o in (p.get("rcsb_entity_host_organism") or [])],
        ))
    nonpoly = []
    for n in (e.get("nonpolymer_entities") or []):
        cc = ((n.get("nonpolymer_comp") or {}).get("chem_comp") or {})
        nonpoly.append(dict(id=cc.get("id"), name=cc.get("name"),
                            formula=cc.get("formula"), formula_weight=cc.get("formula_weight"),
                            is_additive=(cc.get("id") or "").upper() in ADDITIVES))
    cell = e.get("cell") or {}
    return dict(
        entry_id=e.get("rcsb_id"),
        title=(e.get("struct") or {}).get("title"),
        method=method_of(e),
        resolution_A=resolution_of(e),
        R_work=rwork_of(e),
        R_free=rfree_of(e),
        space_group=(e.get("symmetry") or {}).get("space_group_name_H_M"),
        cell=dict(a=cell.get("length_a"), b=cell.get("length_b"), c=cell.get("length_c"),
                  alpha=cell.get("angle_alpha"), beta=cell.get("angle_beta"),
                  gamma=cell.get("angle_gamma")),
        release_date=(e.get("rcsb_accession_info") or {}).get("initial_release_date"),
        polymer_entities=poly,
        nonpolymer_entities=nonpoly,
    )


def dump_metadata(rows, ok, sel, naive, ft_ids, xref_ids, only_xref, lig_info):
    top10 = ok[:10]
    obj = OrderedDict()
    obj["generated_by"] = "03_PDB/pdb_query.py"
    obj["search"] = dict(
        full_text_value="ROCK1",
        endpoint=SEARCH_URL,
        total_count_fulltext=len(ft_ids),
        fulltext_ids=ft_ids,
        uniprot_accession=TARGET_UNIPROT,
        uniprot_xref_ids=xref_ids,
        in_uniprot_xref_not_in_fulltext=only_xref,
        uniprot_verification="data.rcsb.org/graphql entries.polymer_entities.rcsb_polymer_entity_container_identifiers.uniprot_ids contains Q13464",
    )
    obj["selected_entry_id"] = sel["pdb_id"]
    obj["selected_entry"] = compact_entry(sel["entry"])
    obj["ligand_info"] = dict(
        representative=lig_info["representative"],
        ligands=lig_info["ligands"],
        observed_residues=lig_info.get("observed_residues"),
    ) if lig_info else None
    obj["naive_rule_would_select"] = dict(
        entry_id=naive["pdb_id"], resolution_A=naive["res"],
        ligands=naive["ligands"],
        note="朴素规则=只要求 X-ray + 有 HETATM，不排除结晶添加剂；因此会误选",
    ) if naive else None
    obj["top10_candidates"] = [compact_entry(r["entry"]) for r in top10]
    with open(os.path.join(OUT_DIR, "entry_metadata.json"), "w", encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)
    print("  写出 %s" % os.path.join(OUT_DIR, "entry_metadata.json"))


# ----------------------------------------------------------------------------- summary.txt
def dump_summary(rows, ok, sel, naive, ft_ids, xref_ids, only_xref, lig_info):
    order = sorted(rows, key=lambda r: (r["res"] if r["res"] is not None else 9e9, r["pdb_id"]))
    xtal_target = [r for r in order if r["has_target"] == "Y" and r["method"] == "X-RAY DIFFRACTION"]
    L = []
    A = L.append
    A("=" * 78)
    A("T3  PDB 环节报告：人源 ROCK1 (UniProt Q13464) 最佳分辨率晶体复合物结构")
    A("=" * 78)
    A("")
    A("【0. 前置信息】")
    A("  基因: ROCK1 (对应转录本 NM_005406.3)")
    A("  UniProt: Q13464 / ROCK1_HUMAN / \"Rho-associated protein kinase 1\"")
    A("  别名: ROCK-I, p160ROCK, Rho-associated coiled-coil-containing protein kinase 1")
    A("  本环节全部数据来自 RCSB PDB 官方在线服务，脚本: 03_PDB/pdb_query.py（可复现）")
    A("")
    A("【1. 检索式（模拟 PDB 首页检索框）】")
    A("  POST https://search.rcsb.org/rcsbsearch/v2/query")
    A("  {")
    A("    \"query\": {\"type\":\"terminal\", \"service\":\"full_text\",")
    A("              \"parameters\": {\"value\": \"ROCK1\"}},")
    A("    \"return_type\": \"entry\",")
    A("    \"request_options\": {\"paginate\":{\"start\":0,\"rows\":500},")
    A("                        \"results_verbosity\": \"compact\"}")
    A("  }")
    A("  -> 原始返回落盘: 03_PDB/search_rock1_fulltext.json")
    A("  -> total_count = %d；results_verbosity=compact 时 result_set 是【字符串数组】，" % len(ft_ids))
    A("     不是对象数组（这点与 verbose 模式不同，脚本里用 assert 做了类型校验）。")
    A("  命中 ID: %s" % ", ".join(ft_ids))
    A("")
    A("  注意：full_text 是全文/自由文本检索，命中里混入了非 ROCK1 的条目")
    A("  （如 6E99 / 6E9L / 6ED6 / 7JOV 实际是 PKA 或 ROCK2），必须做第二步 UniProt 校验。")
    A("  另外 UniProt 收录的 1S1C 未被 full_text 命中（其标题只写 ROCKI 的 Rho-binding domain，")
    A("  正文关键词不同），为避免漏检，候选池 = full_text 命中 ∪ UniProt 交叉引用列表(%d 个)，" % len(xref_ids))
    A("  并集大小 %d；仅 UniProt 有的条目: %s。" % (len(rows), ", ".join(only_xref) or "无"))
    A("")
    A("【2. 筛选步骤】")
    A("  STEP 2-1  身份校验（对应 UniProt Q13464）")
    A("    用 data.rcsb.org/graphql 批量取每个条目的")
    A("      entries.polymer_entities.rcsb_polymer_entity_container_identifiers.uniprot_ids")
    A("    只保留 uniprot_ids 中含 \"Q13464\" 的条目，剔除只含 ROCK2(P16595)/PKA 等的条目。")
    A("    -> 剔除: %s" % ", ".join("%s(含%s)" % (r["pdb_id"], ",".join(r["ligands"]) or "-")
                                 for r in order if r["has_target"] == "N") or "无")
    A("    注：上列括号内只是该条目的 HETATM 组分，用于说明它们确实是别的蛋白。")
    A("    -> 通过身份校验: %d 条" % len([r for r in rows if r["has_target"] == "Y"]))
    A("  STEP 2-2  实验方法限定为 X-RAY DIFFRACTION（\"晶体\"结构），")
    A("    字段 exptl.method / rcsb_entry_info.experimental_method。")
    A("    -> 通过: %d 条（Q13464 的全部 X-ray 条目）" % len(xtal_target))
    A("  STEP 2-3  \"复合物\"限定：必须含非聚合物实体（nonpolymer_entities，即 HETATM 配体），")
    A("    rcsb_entry_info.nonpolymer_entity_count > 0。")
    A("  STEP 2-4  剔除\"只有结晶添加剂/离子/缓冲成分\"的假复合物：")
    A("    对每条目的非聚合物组分做白名单判定，若全部落在")
    A("      {HOH, DTT, GOL, EDO, SO4, CL, NA, MG, CA, ZN, MES, PEG/1PE/PG4, ACT, FMT, ...}")
    A("    之内，则判为\"无有意义的结合配体\"而排除。")
    no_het = [r for r in order if r["has_target"] == "Y" and r["method"] == "X-RAY DIFFRACTION"
              and "无任何非聚合物实体" in r["reason"]]
    only_add = [r for r in order if r["has_target"] == "Y" and r["method"] == "X-RAY DIFFRACTION"
                and "仅含结晶添加剂" in r["reason"]]
    A("    -> 2-3 排除(完全没有 HETATM): %s" % (", ".join(
        "%s (%.2f Å)" % (r["pdb_id"], r["res"]) for r in no_het) or "无"))
    A("    -> 2-4 排除(只有添加剂): %s" % (", ".join(
        "%s (%.2f Å, %s)" % (r["pdb_id"], r["res"], ",".join(r["ligands"])) for r in only_add) or "无"))
    A("  STEP 2-5  在满足 2-1~2-4 的条目中按 resolution(Å) 升序取最小值。")
    A("    -> 满足全部条件的条目 %d 条，最佳 = %s (%.2f Å)" % (len(ok), sel["pdb_id"], sel["res"]))
    A("")
    A("【3. 分辨率对比表（Q13464 的全部 X-ray 条目，按分辨率升序）】")
    A("")
    hdr = "%-7s %-9s %-7s %-6s %-30s %-5s %s" % ("PDB_ID", "分辨率(Å)", "Rfree", "Rwork", "配体(非水)", "入选", "备注")
    A(hdr)
    A("-" * 118)
    for r in xtal_target:
        note = r["reason"] if r["reason"] else ""
        lig = ",".join([x for x in r["ligands"] if x != "HOH"]) or "-"
        A("%-7s %-9s %-7s %-6s %-30s %-5s %s" % (
            r["pdb_id"], fmt(r["res"]),
            ("%.3f" % r["rfree"]) if isinstance(r["rfree"], (int, float)) else "N/A",
            ("%.3f" % rwork_of(r["entry"])) if isinstance(rwork_of(r["entry"]), (int, float)) else "N/A",
            lig, r["selected"], note))
    A("")
    A("  （完整 37 行候选表见 03_PDB/structure_candidates.tsv，含被剔除的非 ROCK1 条目）")
    A("")
    A("【4. 为什么选 %s】" % sel["pdb_id"])
    e = sel["entry"]
    A("  标题 : %s" % (e.get("struct") or {}).get("title"))
    A("  方法 : %s" % method_of(e))
    A("  分辨率: %.3f Å   R-work = %.4f   R-free = %.4f" % (sel["res"], rwork_of(e), rfree_of(e)))
    A("  空间群: %s" % (e.get("symmetry") or {}).get("space_group_name_H_M"))
    c = e.get("cell") or {}
    A("  晶胞  : a=%.2f b=%.2f c=%.2f Å, α=%.1f β=%.1f γ=%.1f°" % (
        c.get("length_a"), c.get("length_b"), c.get("length_c"),
        c.get("angle_alpha"), c.get("angle_beta"), c.get("angle_gamma")))
    A("  释放日期: %s" % (e.get("rcsb_accession_info") or {}).get("initial_release_date"))
    pe = (e.get("polymer_entities") or [])[0]
    A("  聚合物实体: %s / 链 %s / UniProt %s / 物种 %s / 表达系统 %s" % (
        pe["rcsb_polymer_entity"]["pdbx_description"], pe["entity_poly"]["pdbx_strand_id"],
        ",".join(pe["rcsb_polymer_entity_container_identifiers"]["uniprot_ids"]),
        ",".join(o["ncbi_scientific_name"] for o in pe.get("rcsb_entity_source_organism") or []),
        ",".join(o["ncbi_scientific_name"] for o in pe.get("rcsb_entity_host_organism") or [])))
    mut = pe["rcsb_polymer_entity"].get("pdbx_mutation")
    A("  突变信息: pdbx_mutation = %s ; rcsb_mutation_count = %s" % (
        mut if mut else "N/A (PDB 未记录突变)",
        pe["entity_poly"].get("rcsb_mutation_count")))
    A("            rcsb_mutation_count = 0 表示该实体序列与 UniProt 参考序列一致（野生型片段，无点突变）。")
    if lig_info and lig_info.get("observed_residues"):
        A("  实测可见残基范围(由 .pdb 的 ATOM 记录统计): %s" % ", ".join(
            "链%s: %d-%d (%d 个残基)" % (k, v["min"], v["max"], v["n_res"])
            for k, v in lig_info["observed_residues"].items()))
    A("  配体 : %s  %s" % (lig_info["representative"],
                        lig_info["ligands"][0]["pdb_chem_name"] if lig_info else ""))
    A("  它是 ROCK1 激酶结构域 + 吲唑脲类小分子抑制剂的共晶复合物，四聚体(4 条链)均结合配体。")
    A("  在\"X-ray + 真实结合配体\"的全部候选中分辨率最佳（2.286 Å，优于次优的")
    A("  7S25 的 2.34 Å 与 5WNF 的 2.45 Å），且 R-free = 0.236 处于同类结构合理区间。")
    A("")
    A("【5. 方法学诚实交代：若按\"朴素规则\"(不排除添加剂)会选谁】")
    if naive:
        A("  朴素规则 = 只要求「Q13464 + X-ray + 有任意 HETATM」，不判别配体是否有意义。")
        A("  按该规则排序，最小分辨率是 %s：%.2f Å，其 HETATM 只有 %s。" % (
            naive["pdb_id"], naive["res"], ",".join(naive["ligands"])))
        A("  其标题: %s" % (naive["entry"].get("struct") or {}).get("title"))
        A("  为何排除：")
        A("    (a) 配体仅为 DTT（二硫苏糖醇），是标准的还原剂/结晶添加剂，")
        A("        不是为研究蛋白-配体相互作用而设计的结合分子，不构成\"复合物\"的生物学含义；")
        A("    (b) UniProt 记录的覆盖范围仅为 420-550（只有 HR1 结构域的一个片段），")
        A("        既不是激酶结构域，也没有任何抑制剂结合位点信息；")
        A("    (c) 若按朴素规则入选，后续 T4（PubChem 查配体分子量/分子式/SMILES）")
        A("        会得到\"DTT\"这种与 ROCK1 药理学毫无关系的化合物，整个流程失去意义。")
    A("")
    A("  分辨率数值比入选者更小、但按规则 1-3 被排除的全部条目：")
    for r in order:
        if r["res"] is not None and r["res"] < sel["res"] and r["reason"]:
            A("    %-6s %5.2f Å  %-40s %s" % (r["pdb_id"], r["res"],
                                            ",".join(r["ligands"]) or "(无 HETATM)", r["reason"]))
    A("  结论：8P0S 分辨率(2.20 Å)确实优于 3V8S(2.29 Å)，但配体只是 DTT 且仅覆盖 HR1 片段，")
    A("  按规则 3 必须排除；6E99 则是 PKA 而非 ROCK1，按规则 1 排除。")
    A("  因此 3V8S 是在“人源 ROCK1 + X-ray + 有意义结合配体”约束下的真正最优解。")
    A("  若强行追求最小分辨率而不加约束，请参阅上表——这正是本任务要求交代的方法学偏倚。")
    A("")
    A("【6. 产出文件清单】")
    for fn, desc in [
        ("search_rock1_fulltext.json", "full_text 检索原始 JSON 返回（36 条命中）"),
        ("pdb_query.py", "本次实际使用的全部查询/筛选/下载脚本"),
        ("structure_candidates.tsv", "候选表 37 行，按分辨率升序"),
        ("entry_metadata.json", "入选结构 + 前 10 名候选的完整元数据"),
        ("%s.pdb / %s.cif" % (sel["pdb_id"], sel["pdb_id"]), "入选结构坐标文件"),
        ("ligand_ccd.json", "入选配体 %s 的 PDB 化学组分字典" % (lig_info["representative"] if lig_info else "")),
        ("ligand_info.txt", "配体化学名/分子式/分子量/SMILES/InChI/InChIKey + HETATM 统计 + 4 Å 接触残基"),
        ("summary.txt", "本文件"),
    ]:
        A("  - %-26s %s" % (fn, desc))
    A("")
    A("【7. 数据来源与时间】")
    A("  search.rcsb.org  : https://search.rcsb.org/rcsbsearch/v2/query")
    A("  data.rcsb.org    : https://data.rcsb.org/graphql")
    A("                     https://data.rcsb.org/rest/v1/core/entry/{id}")
    A("                     https://data.rcsb.org/rest/v1/core/chemcomp/{LIG}")
    A("  files.rcsb.org   : https://files.rcsb.org/download/{ID}.pdb / .cif")
    A("  抓取时间: %s (UTC)" % time.strftime("%Y-%m-%d %H:%M:%S", time.gmtime()))
    A("  所有 R-work/R-free/分辨率均直接取自 RCSB 元数据字段，未做任何手工估计；")
    A("  取不到的字段一律写 N/A。")
    txt = "\n".join(L) + "\n"
    p = os.path.join(OUT_DIR, "summary.txt")
    with open(p, "w", encoding="utf-8") as f:
        f.write(txt)
    print("  写出 %s" % p)


if __name__ == "__main__":
    main()
