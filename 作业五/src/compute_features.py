#!/usr/bin/env python3
"""根据清洗后的 dataset.csv 计算 ECFP4 指纹和 RDKit 2D 理化性质描述符。

输出到 data/processed/:
  X_fp.npy               uint8  (n, 2048)  Morgan/ECFP4 指纹
  X_desc_raw.npy         float64 (n, 217)  RDKit 2D 描述符原始值（缺失为 NaN）
  y.npy                  int8   (n,)       标签
  smiles.txt             每行一个 SMILES，顺序与矩阵行一致
  descriptor_names.json  217 个描述符名称，按列顺序
  feature_summary.md     特征计算统计摘要
"""
from __future__ import annotations

import json
import math
from pathlib import Path

import numpy as np
import pandas as pd
from rdkit import Chem, RDLogger
from rdkit.Chem import Descriptors, rdFingerprintGenerator

RDLogger.DisableLog("rdApp.*")

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "processed"
FP_SIZE = 2048
RADIUS = 2


def main() -> None:
    df = pd.read_csv(DATA / "dataset.csv")
    n = len(df)
    print(f"输入分子数: {n}")

    desc_names = [name for name, _ in Descriptors._descList]
    desc_funcs = [func for _, func in Descriptors._descList]
    n_desc = len(desc_names)
    print(f"描述符数量: {n_desc}")

    generator = rdFingerprintGenerator.GetMorganGenerator(radius=RADIUS, fpSize=FP_SIZE)

    X_fp = np.zeros((n, FP_SIZE), dtype=np.uint8)
    X_desc = np.full((n, n_desc), np.nan, dtype=np.float64)

    parse_failed = 0
    desc_failed_molecules = 0
    failed_smiles: list[str] = []

    for i, smi in enumerate(df["smiles"].astype(str)):
        mol = Chem.MolFromSmiles(smi)
        if mol is None:
            parse_failed += 1
            failed_smiles.append(smi)
            continue

        X_fp[i] = generator.GetFingerprintAsNumPy(mol)

        had_failure = False
        for j, func in enumerate(desc_funcs):
            try:
                val = func(mol)
                if val is None or not math.isfinite(float(val)):
                    had_failure = True
                    X_desc[i, j] = np.nan
                else:
                    X_desc[i, j] = float(val)
                    if not np.isfinite(X_desc[i, j]):
                        had_failure = True
                        X_desc[i, j] = np.nan
            except Exception:  # noqa: BLE001
                had_failure = True
                X_desc[i, j] = np.nan
        if had_failure:
            desc_failed_molecules += 1

        if (i + 1) % 5000 == 0:
            print(f"进度: {i + 1}/{n}")

    # 保存
    np.save(DATA / "X_fp.npy", X_fp)
    np.save(DATA / "X_desc_raw.npy", X_desc)
    np.save(DATA / "y.npy", df["label"].to_numpy(dtype=np.int8))
    (DATA / "smiles.txt").write_text("\n".join(df["smiles"].astype(str)) + "\n", encoding="utf-8")
    (DATA / "descriptor_names.json").write_text(json.dumps(desc_names, ensure_ascii=False, indent=2), encoding="utf-8")

    # 统计
    nan_mask = np.isnan(X_desc)
    all_nan_cols = [desc_names[j] for j in range(n_desc) if nan_mask[:, j].all()]
    const_cols = []
    for j in range(n_desc):
        col = X_desc[:, j]
        if np.isnan(col).all():
            continue
        if np.nanstd(col) == 0:
            const_cols.append(desc_names[j])
    nan_cols = [(desc_names[j], int(nan_mask[:, j].sum())) for j in range(n_desc) if nan_mask[:, j].any()]
    nan_cols.sort(key=lambda x: -x[1])

    fp_sparsity = 1.0 - float(X_fp.mean()) if n else 0.0
    summary = [
        "# 特征计算统计\n",
        f"- 输入分子数: {n}",
        f"- SMILES 解析失败: {parse_failed}",
        f"- 至少有一个描述符缺失/失败的分子数: {desc_failed_molecules}",
        f"- 指纹: ECFP4 (Morgan radius={RADIUS}, fpSize={FP_SIZE})，形状 {X_fp.shape}，0/1 稀疏度 {fp_sparsity:.3f}",
        f"- 描述符: RDKit 2D Descriptors，共 {n_desc} 个，形状 {X_desc.shape}",
        f"- 全为 NaN 的描述符列 ({len(all_nan_cols)}): {', '.join(all_nan_cols) if all_nan_cols else '无'}",
        f"- 常量描述符列 ({len(const_cols)}): {', '.join(const_cols) if const_cols else '无'}",
        f"- 存在缺失的描述符列数: {len(nan_cols)}",
        "\n## 缺失最多的描述符（前 15）\n",
    ]
    for name, cnt in nan_cols[:15]:
        summary.append(f"- `{name}`: {cnt}")
    if not nan_cols:
        summary.append("- 无缺失")
    summary.append("\n## 输出文件\n")
    for fname in [
        "X_fp.npy",
        "X_desc_raw.npy",
        "y.npy",
        "smiles.txt",
        "descriptor_names.json",
    ]:
        summary.append(f"- `{fname}`")
    (DATA / "feature_summary.md").write_text("\n".join(summary) + "\n", encoding="utf-8")
    print("\n".join(summary))


if __name__ == "__main__":
    main()
