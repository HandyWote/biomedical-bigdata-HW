#!/usr/bin/env python3
"""清洗 EGFR 正负样本数据集，输出可直接用于后续特征计算的分子表。

输入:
  data/raw/chembl_egfr_activities.tsv
  data/raw/dude_egfr/actives_final.ism
  data/raw/dude_egfr/inactives_nM_chembl.ism
  data/raw/dude_egfr/decoys_final.ism

输出:
  data/processed/chembl_molecules_labeled.csv   ChEMBL 按标准 SMILES 合并后的分子及标签
  data/processed/dude_molecules_labeled.csv     DUD-E 三个列表标准化后的分子及来源
  data/processed/dataset.csv                    合并去重后的最终清洗数据集（三列：smiles,label,sources）
  data/processed/cleaning_summary.md            清洗过程统计
"""
from __future__ import annotations

import csv
from collections import Counter, defaultdict
from pathlib import Path

import pandas as pd
from rdkit import Chem, RDLogger
from rdkit.Chem.MolStandardize import rdMolStandardize

RDLogger.DisableLog("rdApp.*")

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "data" / "processed"

_lfc = rdMolStandardize.LargestFragmentChooser()


def standardize_smiles(smiles: str) -> str | None:
    """解析 SMILES，保留最大片段，输出 RDKit 规范化 SMILES；无法解析返回 None。"""
    if not isinstance(smiles, str) or not smiles.strip():
        return None
    mol = Chem.MolFromSmiles(smiles.strip())
    if mol is None:
        return None
    try:
        mol = _lfc.choose(mol)
    except Exception:  # noqa: BLE001
        pass
    return Chem.MolToSmiles(mol, canonical=True, isomericSmiles=True)


def clean_chembl() -> tuple[list[dict], dict]:
    path = RAW / "chembl_egfr_activities.tsv"
    rows = list(csv.DictReader(path.open(encoding="utf-8"), delimiter="\t"))
    stats = {"raw_rows": len(rows)}
    kept = []
    reasons = Counter()
    for r in rows:
        if r["target_pref_name"] != "Epidermal growth factor receptor" or r["target_organism"] != "Homo sapiens":
            reasons["non_target_or_species"] += 1
            continue
        if not r["canonical_smiles"]:
            reasons["missing_smiles"] += 1
            continue
        if not r["pchembl_value"]:
            reasons["missing_pchembl"] += 1
            continue
        if r["standard_relation"] != "=":
            reasons["relation_not_equal"] += 1
            continue
        if r["data_validity_comment"]:
            reasons["validity_comment"] += 1
            continue
        if r["potential_duplicate"] == "1":
            reasons["potential_duplicate"] += 1
            continue
        kept.append(r)
    stats["rows_after_basic_filter"] = len(kept)
    stats["drop_reasons"] = dict(reasons)

    # 标准化 SMILES 并按标准 SMILES 合并（同一结构取最强 pChEMBL）
    by_smiles: dict[str, dict] = {}
    parse_failed = 0
    for r in kept:
        smi = standardize_smiles(r["canonical_smiles"])
        if smi is None:
            parse_failed += 1
            continue
        val = float(r["pchembl_value"])
        d = by_smiles.get(smi)
        if d is None:
            by_smiles[smi] = {
                "smiles": smi,
                "pchembl_max": val,
                "n_records": 1,
                "chembl_id": r["molecule_chembl_id"],
                "standard_type": r["standard_type"],
            }
        else:
            d["n_records"] += 1
            if val > d["pchembl_max"]:
                d["pchembl_max"] = val
                d["chembl_id"] = r["molecule_chembl_id"]
                d["standard_type"] = r["standard_type"]

    stats["parse_failed_rows"] = parse_failed
    stats["unique_standard_smiles"] = len(by_smiles)

    out = []
    label_counts = Counter()
    for smi, d in by_smiles.items():
        p = d["pchembl_max"]
        if p >= 6.0:
            label = 1
            category = "active"
        elif p < 5.0:
            label = 0
            category = "inactive"
        else:
            label = -1
            category = "ambiguous_5_to_6"
        label_counts[category] += 1
        out.append({**d, "label": label, "category": category, "source": f"chembl_{category}"})
    stats["labels"] = dict(label_counts)
    return out, stats


def clean_dude() -> tuple[list[dict], dict]:
    specs = [
        ("actives_final.ism", "dude_active", 1),
        ("inactives_nM_chembl.ism", "dude_inactive", 0),
        ("decoys_final.ism", "dude_decoy", 0),
    ]
    out = []
    stats = {}
    for filename, source, label in specs:
        path = RAW / "dude_egfr" / filename
        total = 0
        ok = 0
        fail = 0
        ids = []
        for line in path.open(encoding="utf-8", errors="replace"):
            line = line.strip()
            if not line:
                continue
            total += 1
            parts = line.split()
            smi = standardize_smiles(parts[0])
            if smi is None:
                fail += 1
                continue
            ok += 1
            dude_id = parts[1] if len(parts) > 1 else ""
            ids.append((smi, dude_id))
        stats[filename] = {"lines": total, "valid": ok, "parse_failed": fail}
        for smi, dude_id in ids:
            out.append({"smiles": smi, "label": label, "source": source, "dude_id": dude_id})
    return out, stats


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    chembl, chembl_stats = clean_chembl()
    dude, dude_stats = clean_dude()

    df_chembl = pd.DataFrame(chembl)[
        ["smiles", "chembl_id", "pchembl_max", "n_records", "standard_type", "label", "category", "source"]
    ]
    df_chembl.to_csv(OUT / "chembl_molecules_labeled.csv", index=False)

    df_dude = pd.DataFrame(dude)[["smiles", "dude_id", "label", "source"]]
    df_dude.to_csv(OUT / "dude_molecules_labeled.csv", index=False)

    # 正样本 = ChEMBL 活性 + DUD-E 活性；负样本 = ChEMBL 无活性 + DUD-E 无活性/诱饵
    # 同一 SMILES 出现在多处时，来源合并；冲突时按正样本优先（有实验活性记录优先保留为活性）。
    source_map: dict[str, dict] = {}

    def add_record(smi: str, label: int, source: str, **extra) -> None:
        rec = source_map.get(smi)
        if rec is None:
            source_map[smi] = {"smiles": smi, "label": label, "sources": {source}, **extra}
        else:
            rec["sources"].add(source)
            if label == 1:
                rec["label"] = 1
            for k, v in extra.items():
                if v not in (None, "") and (k not in rec or rec[k] in (None, "")):
                    rec[k] = v

    for row in chembl:
        if row["label"] == -1:
            continue  # 5~6 中间区间丢弃
        add_record(
            row["smiles"],
            row["label"],
            row["source"],
            chembl_id=row["chembl_id"],
            pchembl_max=row["pchembl_max"],
        )

    # DUD-E 活性分子是正样本；无活性/诱饵是负样本
    for row in dude:
        add_record(row["smiles"], row["label"], row["source"])

    final_rows = []
    for rec in source_map.values():
        rec["sources"] = "|".join(sorted(rec["sources"]))
        final_rows.append(rec)
    df = pd.DataFrame(final_rows)
    df["sources"] = df["sources"].astype(str)
    df = df[["smiles", "label", "sources"]].sort_values(
        ["label", "sources", "smiles"], ascending=[False, True, True]
    )
    df.to_csv(OUT / "dataset.csv", index=False)

    # 统计摘要
    pos = df[df["label"] == 1]
    neg = df[df["label"] == 0]
    lines = []
    lines.append("# 数据清洗统计\n")
    lines.append("## ChEMBL 原始活性表\n")
    lines.append(f"- 原始记录行数: {chembl_stats['raw_rows']}")
    for k, v in chembl_stats["drop_reasons"].items():
        lines.append(f"- 丢弃 `{k}`: {v}")
    lines.append(f"- 基础过滤后行数: {chembl_stats['rows_after_basic_filter']}")
    lines.append(f"- SMILES 解析失败行数: {chembl_stats['parse_failed_rows']}")
    lines.append(f"- 标准化并按结构合并后唯一分子数: {chembl_stats['unique_standard_smiles']}")
    for k, v in chembl_stats["labels"].items():
        lines.append(f"- 分子类别 `{k}`: {v}")
    lines.append("\n## DUD-E 文件\n")
    for fname, s in dude_stats.items():
        lines.append(f"- `{fname}`: 行数 {s['lines']}，有效 {s['valid']}，解析失败 {s['parse_failed']}")
    lines.append("\n## 最终合并数据集（dataset.csv 三列：smiles, label, sources）\n")
    lines.append(f"- 总分子数: {len(df)}")
    lines.append(f"- 正样本 (label=1): {len(pos)}")
    lines.append(f"- 负样本 (label=0): {len(neg)}")
    lines.append("\n### 正样本来源组合\n")
    for k, v in pos["sources"].value_counts().items():
        lines.append(f"- `{k}`: {v}")
    lines.append("\n### 负样本来源组合（前 10）\n")
    for k, v in neg["sources"].value_counts().head(10).items():
        lines.append(f"- `{k}`: {v}")
    lines.append(f"\n- 中间区间 5<=pChEMBL<6 已丢弃，不进入 dataset.csv")
    (OUT / "cleaning_summary.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    print("\n".join(lines))


if __name__ == "__main__":
    main()
