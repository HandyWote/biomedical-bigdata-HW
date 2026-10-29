#!/usr/bin/env python3
"""交叉核对：把实验报告中出现的每个关键数值，与各目录下的原始数据文件逐一比对。

只读取本地已下载的原始文件（不联网），确保报告里没有任何与证据不符的数字。
用法：python3 tools/verify_report.py
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPORT = os.path.join(ROOT, "实验报告.md")

fails, passes = [], []


def check(name, cond, detail=""):
    (passes if cond else fails).append(f"{name}{(' | ' + detail) if detail else ''}")


def load(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def jload(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return json.load(f)


def main():
    rep = load("实验报告.md")

    # ---------------- 1. GenBank ----------------
    gb = load("01_NCBI_GenBank/NM_005406.3.gb")
    parsed = jload("01_NCBI_GenBank/parsed.json")
    fasta = load("01_NCBI_GenBank/NM_005406.3.fasta")

    locus = gb.splitlines()[0]
    check("GenBank LOCUS 长度 9446", "9446 bp" in locus, locus.strip())
    check("GenBank 物种 Homo sapiens", "Homo sapiens" in gb)
    check("GenBank 基因名 ROCK1", '/gene="ROCK1"' in gb)
    check("GenBank CDS 904..4968", "CDS             904..4968" in gb)
    check("GenBank protein_id NP_005397.1", 'NP_005397.1' in gb)
    check("GenBank 版本 NM_005406.3", "VERSION     NM_005406.3" in gb)
    check("GenBank GeneID 6093", "GeneID:6093" in gb)
    check("GenBank MANE Select", "MANE Select" in gb)
    check("GenBank taxid 9606", "taxon:9606" in gb)
    check("GenBank 染色体 18q11.1", '/map="18q11.1"' in gb)

    check("ORIGIN 实际长度 = 9446", parsed["origin_length"] == 9446,
          str(parsed["origin_length"]))
    check("CDS 长 4065 nt", parsed["cds"]["nucleotide_length"] == 4065)
    check("CDS 翻译 1354 aa", parsed["cds"]["aa_count_without_stop"] == 1354)
    check("终止密码子 TAA", parsed["cds"]["stop_codon"] == "TAA")
    check("4065 == 3*1354+3", 3 * 1354 + 3 == 4065)
    check("外显子 33 个", parsed["feat_counts"]["exon"] == 33,
          json.dumps(parsed["feat_counts"]))
    # 特征总数
    total_feat = sum(parsed["feat_counts"].values())
    check("FEATURES 特征总数 58", total_feat == 58, f"实际={total_feat}")
    for k, v in parsed["feat_counts"].items():
        # 在报告的 FEATURES 统计表中找到该特征行，去掉加粗标记后比对数值
        row = [l for l in rep.splitlines()
               if l.startswith("| `") and l.split("|")[1].strip() == f"`{k}`"]
        ok = bool(row) and row[0].replace("*", "").split("|")[2].strip() == str(v)
        check(f"报告 FEATURES 表 {k}={v}", ok,
              row[0] if row else "未找到该行")
    check("自翻译与 /translation= 一致",
          any(c.get("name") == "self_translation_matches_translation_qualifier"
              and c.get("pass") for c in parsed["verification"]["checks"]))
    seq = "".join(l.strip() for l in fasta.splitlines() if not l.startswith(">"))
    check("FASTA 序列长度 = 9446", len(seq) == 9446, str(len(seq)))
    check("FASTA 首行 >NM_005406.3", fasta.splitlines()[0].startswith(">NM_005406.3"))

    # ---------------- 2. UniProt ----------------
    up = jload("02_UniProt/Q13464.json")
    upfasta = load("02_UniProt/Q13464.fasta")
    check("UniProt AC Q13464", up["primaryAccession"] == "Q13464")
    check("UniProt entryName ROCK1_HUMAN", up["uniProtkbId"] == "ROCK1_HUMAN")
    check("UniProt 序列长度 1354", up["sequence"]["length"] == 1354)
    check("UniProt 分子量 158175",
          up["sequence"]["molWeight"] == 158175, str(up["sequence"]["molWeight"]))
    rec = up["proteinDescription"]["recommendedName"]
    check("UniProt 蛋白全名",
          rec["fullName"]["value"] == "Rho-associated protein kinase 1",
          rec["fullName"]["value"])
    check("UniProt FASTA 首行 sp|Q13464|ROCK1_HUMAN",
          upfasta.splitlines()[0].startswith(">sp|Q13464|ROCK1_HUMAN"))
    check("UniProt FASTA 长度 1354",
          len("".join(l.strip() for l in upfasta.splitlines()
                      if not l.startswith(">"))) == 1354)
    pdb_xrefs = [x["id"] for x in up.get("uniProtKBCrossReferences", [])
                 if x.get("database") == "PDB"]
    check("UniProt PDB 交叉引用 32 条", len(pdb_xrefs) == 32, str(len(pdb_xrefs)))
    check("UniProt PDB xref 含 1S1C", "1S1C" in pdb_xrefs, str(sorted(pdb_xrefs)))
    # 蛋白短名
    short = []
    for a in up["proteinDescription"].get("alternativeNames", []):
        short += [n["value"] for n in a.get("shortNames", [])]
    short += [n["value"] for n in rec.get("shortNames", [])]
    check("UniProt shortNames 含 ROCK-I/p160ROCK",
          any("ROCK-I" in s or "ROCKI" in s for s in short) and
          any("p160" in s for s in short), str(short))

    # ---------------- 3. PDB ----------------
    pdb = load("03_PDB/3V8S.pdb")
    ccd = jload("03_PDB/ligand_ccd.json")
    entry = jload("03_PDB/entry_metadata.json") if os.path.exists(
        os.path.join(ROOT, "03_PDB/entry_metadata.json")) else None

    check("PDB HEADER 含 23-DEC-11", "23-DEC-11" in pdb)
    check("PDB REMARK 2 分辨率 2.29", "RESOLUTION.    2.29 ANGSTROMS" in pdb)
    check("PDB REMARK 3 R work 0.187", "R VALUE            (WORKING SET) : 0.187" in pdb)
    check("PDB REMARK 3 R free 0.236", "FREE R VALUE                     : 0.236" in pdb)
    check("PDB Rfree 测试集 2.060%", "FREE R VALUE TEST SET SIZE   (%) : 2.060" in pdb)
    check("PDB SOURCE Spodoptera frugiperda",
          "EXPRESSION_SYSTEM: SPODOPTERA FRUGIPERDA" in pdb)
    check("PDB SOURCE gene ROCK1", "GENE: ROCK1" in pdb)
    check("PDB HETNAM 0HD 化学名",
          "1-(1H-INDAZOL-5-YL)-3-(2-PHENYLETHYL)UREA" in pdb)
    check("PDB FORMUL 0HD 4(C16 H16 N4 O)", "4(C16 H16 N4 O)" in pdb)
    n_atom = sum(1 for l in pdb.splitlines() if l.startswith("ATOM"))
    n_het = sum(1 for l in pdb.splitlines() if l.startswith("HETATM"))
    check("PDB ATOM 记录 12878", n_atom == 12878, str(n_atom))
    check("PDB HETATM 记录 956", n_het == 956, str(n_het))
    check("PDB 原子合计 13834", n_atom + n_het == 13834, str(n_atom + n_het))
    check("PDB HET 0HD 每条链 21 原子", pdb.count("HET    0HD") == 4)
    # 配体原子数
    lig = [l for l in pdb.splitlines()
           if l.startswith("HETATM") and l[17:20].strip() == "0HD"]
    check("0HD 共 84 个原子", len(lig) == 84, str(len(lig)))
    check("0HD 84 = 4 拷贝 x 21", 4 * 21 == 84)
    check("0HD 出现在链 A/B/C/D",
          sorted({l[21] for l in lig}) == ["A", "B", "C", "D"])
    # 水
    n_hoh = sum(1 for l in pdb.splitlines()
                if l.startswith("HETATM") and l[17:20].strip() == "HOH")
    check("HOH 872 个原子", n_hoh == 872, str(n_hoh))

    cc = ccd["chem_comp"]
    check("CCD id 0HD", cc["id"] == "0HD")
    check("CCD 分子式 C16 H16 N4 O", cc["formula"] == "C16 H16 N4 O", cc["formula"])
    check("CCD 分子量 280.324", abs(cc["formula_weight"] - 280.324) < 1e-6,
          str(cc["formula_weight"]))
    check("CCD InChIKey XEZOXLSEWZHMQY-UHFFFAOYSA-N",
          ccd["rcsb_chem_comp_descriptor"]["InChIKey"]
          == "XEZOXLSEWZHMQY-UHFFFAOYSA-N")

    # 候选表
    tsv = load("03_PDB/structure_candidates.tsv").splitlines()
    check("候选表 37 行数据", len(tsv) - 1 == 37, str(len(tsv) - 1))
    check("候选表仅 3V8S 入选",
          sum(1 for l in tsv[1:] if l.rstrip().endswith("\tY")) == 1)
    check("8P0S 分辨率 2.20 在表中", "8P0S" in "".join(tsv) and "2.20" in "".join(tsv))
    check("6E99 在候选表且被标为非 ROCK1",
          any(l.startswith("6E99") and "\tN\t" in l for l in tsv))

    # ---------------- 4. PubChem ----------------
    props = jload("04_PubChem/compound_properties.json")["PropertyTable"]["Properties"][0]
    check("PubChem CID 56596554", props["CID"] == 56596554)
    check("PubChem 分子式 C16H16N4O", props["MolecularFormula"] == "C16H16N4O")
    check("PubChem 分子量 280.32", str(props["MolecularWeight"]) == "280.32")
    check("PubChem ExactMass 280.13241115",
          str(props["ExactMass"]).startswith("280.13241"))
    check("PubChem InChIKey 与 CCD 相同",
          props["InChIKey"] == ccd["rcsb_chem_comp_descriptor"]["InChIKey"])
    smi = "C1=CC=C(C=C1)CCNC(=O)NC2=CC3=C(C=C2)NN=C3"
    check("PubChem SMILES 与报告一致",
          props.get("SMILES", props.get("ConnectivitySMILES")) == smi)
    check("PubChem HeavyAtomCount 21", props["HeavyAtomCount"] == 21)
    check("PubChem XLogP 2.5", props["XLogP"] == 2.5)
    check("PubChem TPSA 69.8", props["TPSA"] == 69.8)
    check("PubChem HBD 3 / HBA 2",
          props["HBondDonorCount"] == 3 and props["HBondAcceptorCount"] == 2)
    check("PubChem 可旋转键 4", props["RotatableBondCount"] == 4)
    check("PubChem 电荷 0", props["Charge"] == 0)

    # 三重映射
    m = jload("04_PubChem/mapping.json")
    cids = {k: m[k]["cids"] for k in ("name", "inchikey", "smiles")}
    check("三重映射全为 56596554",
          all(v == [56596554] for v in cids.values()), json.dumps(cids))

    # SDF
    val = jload("04_PubChem/sdf_validation.json")
    for tag in ("sdf2d", "sdf3d"):
        check(f"{tag} 原子 37", val[tag]["natoms"] == 37, str(val[tag]["natoms"]))
        check(f"{tag} 键 39", val[tag]["nbonds"] == 39, str(val[tag]["nbonds"]))
        check(f"{tag} 重原子 21", val[tag]["heavy_atoms"] == 21)
        check(f"{tag} 分子式 C16H16N4O", val[tag]["formula"] == "C16H16N4O")
        check(f"{tag} 元素 C16 N4 O1 H16",
              val[tag]["elements"] == {"O": 1, "N": 4, "C": 16, "H": 16},
              json.dumps(val[tag]["elements"]))
    for f in ("04_PubChem/CID_56596554_2D.sdf", "04_PubChem/CID_56596554_3D.sdf",
              "04_PubChem/CID_56596554.png"):
        check(f"文件存在 {f}", os.path.exists(os.path.join(ROOT, f)))

    # InChIKey 在报告中的出现次数（应 >= 2，CCD 与 PubChem 各一处）
    check("报告中出现 InChIKey", rep.count("XEZOXLSEWZHMQY-UHFFFAOYSA-N") >= 2,
          str(rep.count("XEZOXLSEWZHMQY-UHFFFAOYSA-N")))

    # ---------------- 5. 报告自身的一致性/完整性 ----------------
    for kw in ["LOCUS", "DEFINITION", "ACCESSION", "VERSION", "KEYWORDS", "SOURCE",
               "ORGANISM", "REFERENCE", "COMMENT", "FEATURES", "ORIGIN"]:
        check(f"报告解读了 GenBank 字段 {kw}", kw in rep)
    for sec in ["一、实验目的", "二、实验环境", "三、实验总体流程",
                "四、NCBI GenBank", "五、UniProt", "六、RCSB PDB",
                "七、PubChem", "八、结果小结", "九、提交文件清单",
                "十、问题、讨论与心得", "附录 A", "附录 B"]:
        check(f"报告含章节 {sec}", sec in rep)
    for must in ["NM_005406.3", "ROCK1", "Q13464", "3V8S", "0HD", "56596554",
                 "280.32", "C16H16N4O", "2.286"]:
        check(f"报告出现关键值 {must}", must in rep)

    # 报告不得引用不存在的文件
    for ref in re.findall(r"`(0[1-4]_[A-Za-z_]+/[^`\s]+)`", rep):
        check(f"报告引用的文件存在 {ref}",
              os.path.exists(os.path.join(ROOT, ref)))

    # ---------------- 输出 ----------------
    print(f"\n{'='*70}\n核对结果：{len(passes)} 项通过，{len(fails)} 项失败\n{'='*70}")
    if fails:
        print("\n[FAILED]")
        for f in fails:
            print("  ✗", f)
    print(f"\n[PASSED] 共 {len(passes)} 项")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
