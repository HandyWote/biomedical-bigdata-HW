#!/usr/bin/env python3
"""PubChem PUG REST 抓取脚本（仅用标准库，无第三方依赖）。

用途：把 PDB 配体 0HD（1-(1H-indazol-5-yl)-3-(2-phenylethyl)urea）
      映射到 PubChem 化合物，抓取性质/同义词/描述/SDF/PNG，并校验 SDF。

用法：python3 04_PubChem/pubchem_fetch.py
"""
import json
import os
import ssl
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = "https://pubchem.ncbi.nlm.nih.gov/rest/pug"

# —— 来自 T3（RCSB CCD）的配体标识 ——
LIG_NAME = "1-(1H-indazol-5-yl)-3-(2-phenylethyl)urea"
LIG_INCHIKEY = "XEZOXLSEWZHMQY-UHFFFAOYSA-N"
LIG_SMILES = "O=C(NCCc1ccccc1)Nc2ccc3[nH]ncc3c2"
LIG_FORMULA_CCD = "C16H16N4O"
LIG_MW_CCD = 280.324
LIG_ID = "0HD"
PDB_ID = "3V8S"

CTX = ssl.create_default_context()
UA = {"User-Agent": "biomed-bigdata-coursework/1.0 (educational use)"}


def fetch(url, binary=False, retries=5, timeout=90, backoff=3.0):
    """带指数退避重试的 GET。返回 (bytes|str, http_status)。"""
    last = None
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout, context=CTX) as r:
                data = r.read()
                status = r.status
            return (data if binary else data.decode("utf-8", "replace")), status
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")
            last = "HTTP %s: %s" % (e.code, body[:400])
            # PubChem 503 = server busy, 重试有意义；404 无意义，直接抛出
            if e.code == 404:
                raise RuntimeError("404 for %s :: %s" % (url, body[:400]))
        except Exception as e:  # 网络层错误
            last = "%s: %s" % (type(e).__name__, e)
        print("    [retry %d/%d] %s" % (attempt, retries, last), file=sys.stderr)
        time.sleep(backoff * attempt)
    raise RuntimeError("failed after %d tries: %s (%s)" % (retries, url, last))


def save_text(name, text):
    p = os.path.join(HERE, name)
    with open(p, "w", encoding="utf-8") as f:
        f.write(text)
    return p, len(text.encode())


def save_bytes(name, data):
    p = os.path.join(HERE, name)
    with open(p, "wb") as f:
        f.write(data)
    return p, len(data)


def pug_cids(path):
    url = "%s/%s/cids/JSON" % (BASE, path)
    txt, st = fetch(url)
    d = json.loads(txt)
    return d["IdentifierList"]["CID"], url, st, txt


def parse_v2000(sdf_text):
    """解析 SDF 第一个记录的 V2000 molblock，返回原子/键信息（惰性但足够核对）。"""
    lines = sdf_text.splitlines()
    # 前 3 行为标题/程序/注释，第 4 行为 counts
    counts = lines[3]
    natoms = int(counts[0:3])
    nbonds = int(counts[3:6])
    atom_lines = lines[4:4 + natoms]
    bond_lines = lines[4 + natoms:4 + natoms + nbonds]
    elements = []
    for ln in atom_lines:
        sym = ln[31:34].strip()
        elements.append(sym)
    # 电荷行（M  CHG）
    charges = {}
    for ln in lines[4 + natoms + nbonds:]:
        if ln.startswith("M  CHG"):
            parts = ln.split()
            n = int(parts[2])
            for i in range(n):
                idx = int(parts[3 + 2 * i])
                chg = int(parts[4 + 2 * i])
                charges[idx] = chg
        if ln.startswith("M  END"):
            break
    # data tag：位于 "M  END" 之后，形如  >  <TAG>\nVALUE\n
    props = {}
    try:
        mend = [i for i, ln in enumerate(lines) if ln.strip() == "M  END"][0]
    except IndexError:
        mend = len(lines)
    i = mend + 1
    while i < len(lines):
        ln = lines[i]
        if ln.startswith(">") and "<" in ln:
            tag = ln[ln.index("<") + 1: ln.rindex(">")].strip()
            val = []
            j = i + 1
            while j < len(lines) and lines[j].strip() != "":
                val.append(lines[j])
                j += 1
            props[tag] = " ".join(val).strip()
            i = j + 1
        elif ln.strip() == "$$$$":
            break
        else:
            i += 1
    from collections import Counter
    cnt = Counter(elements)
    # 分子式（Hill 顺序：C, H, 其余按字母）
    def hill(c):
        out = ""
        if "C" in c:
            out += "C" + (str(c["C"]) if c["C"] > 1 else "")
            if "H" in c:
                out += "H" + (str(c["H"]) if c["H"] > 1 else "")
        for el in sorted(k for k in c if k not in ("C", "H")):
            out += el + (str(c[el]) if c[el] > 1 else "")
        return out
    heavy = sum(v for k, v in cnt.items() if k != "H")
    return dict(natoms=natoms, nbonds=nbonds, elements=dict(cnt),
                formula=hill(cnt), heavy_atoms=heavy, charges=charges,
                props=props, atom_lines=atom_lines, bond_lines=bond_lines)


def main():
    log = []

    def say(s=""):
        print(s)
        log.append(s)

    say("=" * 78)
    say("PubChem PUG REST 抓取：PDB 3V8S 配体 %s → PubChem CID" % LIG_ID)
    say("=" * 78)

    # ---------- 1. 三重映射 ----------
    say("\n[1] 三重映射验证（name / InChIKey / SMILES）")
    mapping = {}
    try:
        cids, url, st, txt = pug_cids("compound/name/" + urllib.parse.quote(LIG_NAME, safe=""))
        mapping["name"] = dict(query=LIG_NAME, url=url, http=st, cids=cids, raw=txt)
        save_text("map_by_name.json", txt)
        say("  (a) name    -> CID %s  [HTTP %s]" % (cids, st))
    except Exception as e:
        mapping["name"] = dict(query=LIG_NAME, error=str(e))
        say("  (a) name    -> ERROR %s" % e)

    try:
        cids, url, st, txt = pug_cids("compound/inchikey/" + LIG_INCHIKEY)
        mapping["inchikey"] = dict(query=LIG_INCHIKEY, url=url, http=st, cids=cids, raw=txt)
        save_text("map_by_inchikey.json", txt)
        say("  (b) inchikey-> CID %s  [HTTP %s]" % (cids, st))
    except Exception as e:
        mapping["inchikey"] = dict(query=LIG_INCHIKEY, error=str(e))
        say("  (b) inchikey-> ERROR %s" % e)

    try:
        smi_enc = urllib.parse.quote(LIG_SMILES, safe="")
        cids, url, st, txt = pug_cids("compound/smiles/" + smi_enc)
        mapping["smiles"] = dict(query=LIG_SMILES, url=url, http=st, cids=cids, raw=txt)
        save_text("map_by_smiles.json", txt)
        say("  (c) smiles  -> CID %s  [HTTP %s]" % (cids, st))
    except Exception as e:
        mapping["smiles"] = dict(query=LIG_SMILES, error=str(e))
        say("  (c) smiles  -> ERROR %s" % e)

    with open(os.path.join(HERE, "mapping.json"), "w", encoding="utf-8") as f:
        json.dump(mapping, f, indent=2, ensure_ascii=False)

    cand = [m.get("cids") for m in mapping.values() if m.get("cids")]
    flat = sorted({c for lst in cand for c in lst})
    say("  三条路径给出的 CID 集合: %s" % flat)
    if len(flat) != 1:
        say("  !! CID 不一致，需要人工分析（见 summary.txt）")
        CID = flat[0]
    else:
        CID = flat[0]
        say("  结论：三重映射一致 -> CID = %s" % CID)

    # ---------- 2. 性质 ----------
    props = ["MolecularFormula", "MolecularWeight", "ExactMass", "MonoisotopicMass",
             "CanonicalSMILES", "IsomericSMILES", "ConnectivitySMILES", "SMILES",
             "InChI", "InChIKey", "IUPACName", "XLogP", "HBondDonorCount",
             "HBondAcceptorCount", "RotatableBondCount", "HeavyAtomCount",
             "Complexity", "Charge", "TPSA"]
    url = "%s/compound/cid/%d/property/%s/JSON" % (BASE, CID, ",".join(props))
    say("\n[2] 性质 (property JSON) GET %s" % url)
    txt, st = fetch(url)
    save_text("compound_properties.json", txt)
    say("    HTTP %s, %d bytes -> compound_properties.json" % (st, len(txt.encode())))
    P = json.loads(txt)["PropertyTable"]["Properties"][0]

    # 缺字段的补充单独查询
    missing = [k for k in ("IsomericSMILES", "CanonicalSMILES") if k not in P]
    extra_queries = {}
    for m in missing:
        u = "%s/compound/cid/%d/property/%s/JSON" % (BASE, CID, m)
        try:
            t2, s2 = fetch(u)
            extra_queries[m] = json.loads(t2)["PropertyTable"]["Properties"][0]
            say("    补充查询 %-16s -> %s" % (m, json.dumps(extra_queries[m], ensure_ascii=False)))
        except Exception as e:
            extra_queries[m] = {"error": str(e)}
            say("    补充查询 %-16s -> ERROR %s" % (m, e))
    if extra_queries:
        save_text("compound_properties_extra.json",
                  json.dumps({"note": "对未在合并查询中返回的旧字段名做单独查询",
                              "cid": CID, "results": extra_queries},
                             indent=2, ensure_ascii=False))

    for k, v in P.items():
        say("    %-22s = %s" % (k, v))

    # ---------- 3. 同义词 / 描述 ----------
    say("\n[3] 同义词与描述")
    syn = None
    url_syn = "%s/compound/cid/%d/synonyms/JSON" % (BASE, CID)
    try:
        txt, st = fetch(url_syn)
        save_text("synonyms.json", txt)
        syn = json.loads(txt)["InformationList"]["Information"][0].get("Synonym", [])
        say("    synonyms: HTTP %s, %d 个同义词 -> synonyms.json" % (st, len(syn)))
        for s in syn[:15]:
            say("      - %s" % s)
    except Exception as e:
        say("    synonyms -> ERROR %s" % e)

    desc = None
    url_desc = "%s/compound/cid/%d/description/JSON" % (BASE, CID)
    try:
        txt, st = fetch(url_desc)
        save_text("description.json", txt)
        desc = json.loads(txt)["InformationList"]["Information"]
        say("    description: HTTP %s, %d 条 -> description.json" % (st, len(desc)))
        for d in desc:
            say("      - Title   : %s" % d.get("Title", "N/A"))
            say("        Source  : %s" % d.get("Description", "N/A (该 CID 无正式文字描述条目)"))
    except Exception as e:
        say("    description -> ERROR %s" % e)

    # ---------- 3b. 交叉引用（RegistryID）----------
    say("\n[3b] 交叉引用 xrefs/RegistryID")
    try:
        txt, st = fetch("%s/compound/cid/%d/xrefs/RegistryID/JSON" % (BASE, CID))
        save_text("xrefs_registryid.json", txt)
        ids = json.loads(txt)["InformationList"]["Information"][0]["RegistryID"]
        say("    HTTP %s, %d 个 RegistryID -> xrefs_registryid.json" % (st, len(ids)))
        say("    %s" % ids)
        say("    其中是否含 PDB 配体代码 %s: %s" % (LIG_ID, LIG_ID in ids))
        say("    其中是否含小写 PDB ID 3v8s: %s" % ("3v8s" in [x.lower() for x in ids]))
        legacy = ("0HD" in ids) and ("3v8s" in [x.lower() for x in ids])
        say("    => PubChem 自身记录 %s / 3V8S 作为该 CID 的交叉引用: %s" % (LIG_ID, legacy))
    except Exception as e:
        say("    xrefs -> ERROR %s" % e)

    # ---------- 4. SDF / PNG ----------
    say("\n[4] 结构文件下载")
    sdf2d_name = "CID_%d_2D.sdf" % CID
    sdf3d_name = "CID_%d_3D.sdf" % CID
    png_name = "CID_%d.png" % CID

    url2d = "%s/compound/cid/%d/SDF?record_type=2d" % (BASE, CID)
    data, st = fetch(url2d, binary=True)
    save_bytes(sdf2d_name, data)
    say("    2D SDF: HTTP %s, %d bytes -> %s" % (st, len(data), sdf2d_name))

    url3d = ("%s/compound/cid/%d/record/SDF/?record_type=3d&response_type=display"
             % (BASE, CID))
    sdf3d_ok = True
    try:
        data3, st3 = fetch(url3d, binary=True)
        save_bytes(sdf3d_name, data3)
        say("    3D SDF: HTTP %s, %d bytes -> %s" % (st3, len(data3), sdf3d_name))
    except Exception as e:
        sdf3d_ok = False
        say("    3D SDF: 失败 -> %s" % e)

    urlpng = ("%s/compound/cid/%d/PNG?record_type=2d&image_size=300x300"
              % (BASE, CID))
    datap, stp = fetch(urlpng, binary=True)
    save_bytes(png_name, datap)
    say("    PNG  : HTTP %s, %d bytes -> %s" % (stp, len(datap), png_name))

    # ---------- 5. SDF 校验 ----------
    say("\n[5] SDF V2000 molblock 校验")
    sdf2d_text = open(os.path.join(HERE, sdf2d_name), encoding="utf-8",
                      errors="replace").read()
    m2 = parse_v2000(sdf2d_text)
    say("    2D: natoms=%d nbonds=%d 元素统计=%s 重原子=%d 式=%s"
        % (m2["natoms"], m2["nbonds"], m2["elements"], m2["heavy_atoms"], m2["formula"]))
    say("        记录标签: %s" % ", ".join(k for k in m2["props"] if k))
    for k in ("PUBCHEM_COMPOUND_CID", "PUBCHEM_MOLECULAR_FORMULA",
              "PUBCHEM_MOLECULAR_WEIGHT", "PUBCHEM_IUPAC_NAME",
              "PUBCHEM_IUPAC_INCHIKEY", "PUBCHEM_EXACT_MASS"):
        if k in m2["props"]:
            say("        %-28s = %s" % (k, m2["props"][k]))

    m3 = None
    if sdf3d_ok:
        sdf3d_text = open(os.path.join(HERE, sdf3d_name), encoding="utf-8",
                         errors="replace").read()
        m3 = parse_v2000(sdf3d_text)
        say("    3D: natoms=%d nbonds=%d 元素统计=%s 重原子=%d 式=%s"
            % (m3["natoms"], m3["nbonds"], m3["elements"], m3["heavy_atoms"],
               m3["formula"]))

    validation = {
        "cid": CID,
        "pubchem_formula": P.get("MolecularFormula"),
        "pubchem_heavy_atoms": P.get("HeavyAtomCount"),
        "sdf2d": {k: m2[k] for k in ("natoms", "nbonds", "elements", "formula",
                                     "heavy_atoms", "charges")},
        "sdf2d_selected_props": {k: v for k, v in m2["props"].items() if k},
        "sdf3d": None if m3 is None else {k: m3[k] for k in
                                          ("natoms", "nbonds", "elements", "formula",
                                           "heavy_atoms", "charges")},
    }
    if m3 is not None:
        validation["sdf3d_selected_props"] = {k: v for k, v in m3["props"].items() if k}
    save_text("sdf_validation.json", json.dumps(validation, indent=2, ensure_ascii=False))
    say("    校验结果 -> sdf_validation.json")

    # 一致性判定
    say("\n[6] 一致性判定")
    ok_formula_ccd = (P.get("MolecularFormula") == LIG_FORMULA_CCD)
    say("    PubChem 分子式 == CCD 分子式 (%s): %s" % (LIG_FORMULA_CCD, ok_formula_ccd))
    say("    PubChem HeavyAtomCount == 21 (期望 C16+N4+O1): %s"
        % (P.get("HeavyAtomCount") == 21))
    say("    PubChem InChIKey == CCD InChIKey: %s" % (P.get("InChIKey") == LIG_INCHIKEY))
    say("    2D SDF 重原子数 == 21: %s" % (m2["heavy_atoms"] == 21))
    if m2["heavy_atoms"] != 21:
        say("    !! 2D SDF 含显式氢？元素统计应含 16 H → 总原子 37；实际 natoms=%d" % m2["natoms"])

    # ---------- 7. 生物活性（PubChem BioAssay）----------
    say("\n[7] 生物活性数据（PubChem BioAssay，全部为 API 原始返回）")
    activity = {}
    try:
        txt, st = fetch("%s/compound/cid/%d/aids/JSON" % (BASE, CID))
        save_text("activity_aids.json", txt)
        aids = json.loads(txt)["InformationList"]["Information"][0]["AID"]
        say("    关联 AID: %s -> activity_aids.json" % aids)
        for aid in aids:
            try:
                t2, s2 = fetch("%s/assay/aid/%d/summary/JSON" % (BASE, aid))
                sm = json.loads(t2)["AssaySummaries"]["AssaySummary"][0]
                tg = sm.get("Target", [])
                if isinstance(tg, dict):
                    tg = [tg]
                # 该 CID 在本 assay 中的实测记录
                t3, s3 = fetch("%s/assay/aid/%d/concise/JSON" % (BASE, aid))
                rows = json.loads(t3)["Table"]["Row"]
                hit = [r["Cell"] for r in rows if str(CID) in r["Cell"][2]]
                csv_txt = ""
                if hit:
                    t4, s4 = fetch("%s/assay/aid/%d/CSV?sid=%s" % (BASE, aid, hit[0][1]))
                    save_text("assay_AID_%d_data.csv" % aid, t4)
                    csv_txt = [l for l in t4.splitlines() if l.startswith(str(hit[0][0])) or "," + str(CID) + "," in l]
                activity[aid] = dict(
                    source=sm.get("SourceName"), source_id=sm.get("SourceID"),
                    name=sm.get("Name"), method=sm.get("Method"),
                    targets=[{"accession": x.get("Accession"), "name": x.get("Name")} for x in tg[:5]],
                    hit=hit, result_rows=csv_txt,
                    description=(sm.get("Description") or [""])[0][:600])
                save_text("assay_AID_%d_summary.json" % aid, t2)
                say("    AID %-8d [%s] %s" % (aid, sm.get("SourceName"), (sm.get("Name") or "")[:80]))
                for x in tg[:5]:
                    say("        靶点: %s %s" % (x.get("Accession"), x.get("Name")))
                if hit:
                    c = hit[0]
                    say("        本 CID 记录: SID=%s outcome=%s target=%s type=%s value=%s (标准值 µM)"
                        % (c[1], c[3], c[4], c[7], c[6]))
                    for l in csv_txt:
                        say("        CSV: %s" % l[:200])
                else:
                    say("        本 CID 在该 assay 中无记录")
            except Exception as e:
                say("    AID %s -> ERROR %s" % (aid, e))
                activity[aid] = {"error": str(e)}
        save_text("activity_summary.json",
                  json.dumps({"cid": CID, "assays": activity}, indent=2, ensure_ascii=False))
    except Exception as e:
        say("    活性数据抓取失败: %s" % e)

    with open(os.path.join(HERE, "fetch_log.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(log) + "\n")
    print("\n完成。日志已写入 04_PubChem/fetch_log.txt")
    return 0


if __name__ == "__main__":
    sys.exit(main())
