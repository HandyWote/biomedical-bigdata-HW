#!/usr/bin/env python3
"""按标签分层做 5 折交叉验证划分，随机种子固定为学号 2024611031。

输出到 data/processed/:
  folds.npy           int8, 每个样本所属折 (0-4)，顺序与 dataset.csv 一致
  fold_indices.npz    每折的 train_idx_k / test_idx_k
  folds.csv           带折号的完整数据表
  split_summary.md    每折样本统计
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "processed"
SEED = 2024611031
N_FOLDS = 5


def main() -> None:
    df = pd.read_csv(DATA / "dataset.csv")
    y = df["label"].to_numpy()
    folds = np.full(len(df), -1, dtype=np.int8)
    rng = np.random.RandomState(SEED)

    for label in (0, 1):
        idx = np.where(y == label)[0]
        rng.shuffle(idx)
        for k, chunk in enumerate(np.array_split(idx, N_FOLDS)):
            folds[chunk] = k

    assert (folds >= 0).all()
    np.save(DATA / "folds.npy", folds)

    arrays = {}
    for k in range(N_FOLDS):
        test_idx = np.where(folds == k)[0]
        train_idx = np.where(folds != k)[0]
        arrays[f"train_idx_{k}"] = train_idx
        arrays[f"test_idx_{k}"] = test_idx
    np.savez_compressed(DATA / "fold_indices.npz", **arrays)

    out = df.copy()
    out.insert(0, "row_index", np.arange(len(df)))
    out["fold"] = folds
    out.to_csv(DATA / "folds.csv", index=False)

    lines = [
        "# 5 折交叉验证划分统计\n",
        f"- 随机种子: {SEED}",
        f"- 划分方式: 按标签分层随机划分，共 {N_FOLDS} 折",
        f"- 总样本数: {len(df)}",
        f"- 总正样本: {int((y == 1).sum())}，总负样本: {int((y == 0).sum())}",
        "",
        "| 折号 | 样本数 | 正样本 | 负样本 | 正样本比例 |",
        "|---|---:|---:|---:|---:|",
    ]
    for k in range(N_FOLDS):
        m = folds == k
        n = int(m.sum())
        pos = int((y[m] == 1).sum())
        neg = int((y[m] == 0).sum())
        lines.append(f"| {k} | {n} | {pos} | {neg} | {pos / n:.4f} |")
    lines.append("")
    lines.append("每折作为测试集时，其余 4 折作为训练集；每个样本恰好被测试一次。")
    (DATA / "split_summary.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
