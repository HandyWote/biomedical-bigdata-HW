#!/usr/bin/env python3
"""5 折交叉验证训练 MLP 二分类模型（EGFR 配体活性预测）。

模型: 两层线性变换 (输入 2265 维 -> 256 -> 1)，ReLU + Dropout(0.3)
损失: BCEWithLogitsLoss，正样本权重 = 训练折负样本数 / 正样本数
训练: 每折 20 epoch，batch size 256，Adam lr=1e-3
评价: 每折测试集指标 + 5 折均值/标准差 + 5 折合并预测指标

输出到 results/:
  fold_metrics.csv        每折评价指标
  fold_predictions.csv    每个样本的预测概率和预测标签
  metrics_summary.csv     5 折均值与标准差
  metrics_summary.md      指标汇总说明
  training_config.json    训练配置
  checkpoints/model_fold_k.pt
"""
from __future__ import annotations

import json
import os
import random
import time
from pathlib import Path

os.environ.setdefault("HSA_OVERRIDE_GFX_VERSION", "10.3.0")

import numpy as np
import pandas as pd
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "processed"
RESULTS = ROOT / "results"
SEED = 2024611031
N_FOLDS = 5
EPOCHS = 20
BATCH_SIZE = 256
LR = 1e-3
HIDDEN = 256
DROPOUT = 0.3
CLIP_Z = 10.0


def set_seed(seed: int) -> None:
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    if torch.cuda.is_available():
        torch.cuda.manual_seed_all(seed)


def safe_div(a: float, b: float) -> float:
    return float(a) / float(b) if b != 0 else 0.0


def roc_auc_score_np(y_true: np.ndarray, y_score: np.ndarray) -> float:
    """基于秩的 ROC-AUC，处理并列分数。"""
    y_true = np.asarray(y_true).ravel()
    y_score = np.asarray(y_score).ravel()
    n_pos = int((y_true == 1).sum())
    n_neg = int((y_true == 0).sum())
    if n_pos == 0 or n_neg == 0:
        return float("nan")
    order = np.argsort(y_score, kind="mergesort")
    sorted_scores = y_score[order]
    ranks = np.empty(len(y_score), dtype=np.float64)
    i = 0
    n = len(y_score)
    while i < n:
        j = i + 1
        while j < n and sorted_scores[j] == sorted_scores[i]:
            j += 1
        avg_rank = (i + 1 + j) / 2.0
        ranks[order[i:j]] = avg_rank
        i = j
    rank_sum_pos = ranks[y_true == 1].sum()
    return float((rank_sum_pos - n_pos * (n_pos + 1) / 2.0) / (n_pos * n_neg))


def compute_metrics(y_true: np.ndarray, y_prob: np.ndarray, threshold: float = 0.5) -> dict:
    y_true = np.asarray(y_true).astype(int).ravel()
    y_prob = np.asarray(y_prob).astype(float).ravel()
    y_pred = (y_prob >= threshold).astype(int)

    tp = int(((y_pred == 1) & (y_true == 1)).sum())
    fp = int(((y_pred == 1) & (y_true == 0)).sum())
    tn = int(((y_pred == 0) & (y_true == 0)).sum())
    fn = int(((y_pred == 0) & (y_true == 1)).sum())

    recall = safe_div(tp, tp + fn)
    precision = safe_div(tp, tp + fp)
    specificity = safe_div(tn, tn + fp)
    f1 = safe_div(2 * precision * recall, precision + recall)
    fpr = safe_div(fp, fp + tn)
    accuracy = safe_div(tp + tn, tp + tn + fp + fn)
    mcc_den = np.sqrt(
        float(tp + fp) * float(tp + fn) * float(tn + fp) * float(tn + fn)
    )
    mcc = safe_div(tp * tn - fp * fn, mcc_den) if mcc_den != 0 else 0.0
    auc = roc_auc_score_np(y_true, y_prob)

    return {
        "n_test": int(len(y_true)),
        "n_pos_test": int((y_true == 1).sum()),
        "n_neg_test": int((y_true == 0).sum()),
        "tp": tp,
        "fp": fp,
        "tn": tn,
        "fn": fn,
        "accuracy": accuracy,
        "recall_sensitivity": recall,
        "precision": precision,
        "specificity": specificity,
        "f1": f1,
        "fpr": fpr,
        "roc_auc": auc,
        "mcc": mcc,
    }


def build_model(input_dim: int) -> nn.Module:
    return nn.Sequential(
        nn.Linear(input_dim, HIDDEN),
        nn.ReLU(),
        nn.Dropout(DROPOUT),
        nn.Linear(HIDDEN, 1),
    )


def preprocess_fold(
    X_fp: np.ndarray,
    X_desc: np.ndarray,
    train_idx: np.ndarray,
    test_idx: np.ndarray,
    desc_names: list[str],
) -> tuple[np.ndarray, np.ndarray, dict]:
    """仅用训练折拟合缺失填充和标准化参数，再应用于测试折。"""
    tr_desc = np.asarray(X_desc[train_idx], dtype=np.float64)
    te_desc = np.asarray(X_desc[test_idx], dtype=np.float64)

    # 删除训练折全为 NaN 的列
    valid_cols = ~np.all(np.isnan(tr_desc), axis=0)
    tr_desc = tr_desc[:, valid_cols]
    te_desc = te_desc[:, valid_cols]
    names_valid = [desc_names[i] for i in range(len(desc_names)) if valid_cols[i]]

    # 训练折中位数填充
    medians = np.nanmedian(tr_desc, axis=0)
    tr_desc = np.where(np.isnan(tr_desc), medians, tr_desc)
    te_desc = np.where(np.isnan(te_desc), medians, te_desc)

    # 删除训练折中的常量列
    mean = tr_desc.mean(axis=0)
    std = tr_desc.std(axis=0)
    nonconst = std > 0
    n_dropped_constant = int((~nonconst).sum())
    tr_desc = tr_desc[:, nonconst]
    te_desc = te_desc[:, nonconst]
    mean = mean[nonconst]
    std = std[nonconst]
    names_kept = [names_valid[i] for i in range(len(names_valid)) if nonconst[i]]

    # 标准化并截断极端值
    tr_scaled = (tr_desc - mean) / std
    te_scaled = (te_desc - mean) / std
    tr_scaled = np.clip(tr_scaled, -CLIP_Z, CLIP_Z)
    te_scaled = np.clip(te_scaled, -CLIP_Z, CLIP_Z)

    X_train = np.concatenate(
        [np.asarray(X_fp[train_idx], dtype=np.float32), tr_scaled.astype(np.float32)],
        axis=1,
    )
    X_test = np.concatenate(
        [np.asarray(X_fp[test_idx], dtype=np.float32), te_scaled.astype(np.float32)],
        axis=1,
    )
    info = {
        "n_desc_cols_total": len(desc_names),
        "n_desc_cols_kept": len(names_kept),
        "n_desc_cols_dropped_constant": n_dropped_constant,
        "n_desc_cols_dropped_total": len(desc_names) - len(names_kept),
        "input_dim": int(X_train.shape[1]),
    }
    return X_train, X_test, info


def main() -> None:
    RESULTS.mkdir(parents=True, exist_ok=True)
    ckpt_dir = RESULTS / "checkpoints"
    ckpt_dir.mkdir(exist_ok=True)

    set_seed(SEED)
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"设备: {device}")
    if device.type == "cuda":
        print(f"GPU: {torch.cuda.get_device_name(0)}")

    X_fp = np.load(DATA / "X_fp.npy", mmap_mode="r")
    X_desc = np.load(DATA / "X_desc_raw.npy", mmap_mode="r")
    y = np.load(DATA / "y.npy").astype(np.int64)
    fold_data = np.load(DATA / "fold_indices.npz")
    desc_names = json.loads((DATA / "descriptor_names.json").read_text(encoding="utf-8"))

    print(f"样本总数: {len(y)}，指纹: {X_fp.shape}，描述符: {X_desc.shape}")

    fold_metrics = []
    pred_frames = []
    t0 = time.time()

    for fold in range(N_FOLDS):
        set_seed(SEED + fold)
        train_idx = fold_data[f"train_idx_{fold}"]
        test_idx = fold_data[f"test_idx_{fold}"]

        X_train, X_test, prep_info = preprocess_fold(
            X_fp, X_desc, train_idx, test_idx, desc_names
        )
        y_train = y[train_idx]
        y_test = y[test_idx]

        pos_weight_value = float((y_train == 0).sum()) / float((y_train == 1).sum())
        print(
            f"\n===== Fold {fold} | 训练 {len(train_idx)} 测试 {len(test_idx)} "
            f"| 输入维度 {prep_info['input_dim']} | pos_weight {pos_weight_value:.4f} ====="
        )

        model = build_model(prep_info["input_dim"]).to(device)
        criterion = nn.BCEWithLogitsLoss(
            pos_weight=torch.tensor([pos_weight_value], dtype=torch.float32, device=device)
        )
        optimizer = torch.optim.Adam(model.parameters(), lr=LR)

        X_train_t = torch.from_numpy(X_train)
        y_train_t = torch.from_numpy(y_train.astype(np.float32))
        X_test_t = torch.from_numpy(X_test).to(device)

        dataset = TensorDataset(X_train_t, y_train_t)
        gen = torch.Generator()
        gen.manual_seed(SEED + fold)
        loader = DataLoader(dataset, batch_size=BATCH_SIZE, shuffle=True, generator=gen)

        fold_start = time.time()
        for epoch in range(1, EPOCHS + 1):
            model.train()
            running_loss = 0.0
            n_seen = 0
            for xb, yb in loader:
                xb = xb.to(device)
                yb = yb.to(device)
                optimizer.zero_grad()
                logits = model(xb).squeeze(1)
                loss = criterion(logits, yb)
                loss.backward()
                optimizer.step()
                running_loss += float(loss.item()) * len(xb)
                n_seen += len(xb)
            epoch_loss = running_loss / n_seen
            if epoch == 1 or epoch % 5 == 0 or epoch == EPOCHS:
                print(f"  epoch {epoch:02d}/{EPOCHS}  loss={epoch_loss:.4f}")

        model.eval()
        with torch.no_grad():
            logits = model(X_test_t).squeeze(1)
            probs = torch.sigmoid(logits).cpu().numpy()

        metrics = compute_metrics(y_test, probs)
        metrics.update(
            {
                "fold": fold,
                "train_loss_final": epoch_loss,
                "pos_weight": pos_weight_value,
                "n_desc_cols_kept": prep_info["n_desc_cols_kept"],
                "input_dim": prep_info["input_dim"],
                "fold_seconds": time.time() - fold_start,
            }
        )
        fold_metrics.append(metrics)
        print(
            f"  fold {fold} 结果: recall={metrics['recall_sensitivity']:.4f} "
            f"precision={metrics['precision']:.4f} specificity={metrics['specificity']:.4f} "
            f"f1={metrics['f1']:.4f} fpr={metrics['fpr']:.4f} auc={metrics['roc_auc']:.4f}"
        )

        torch.save(model.state_dict(), ckpt_dir / f"model_fold_{fold}.pt")
        pred_frames.append(
            pd.DataFrame(
                {
                    "row_index": test_idx,
                    "fold": fold,
                    "y_true": y_test,
                    "y_prob": probs,
                    "y_pred": (probs >= 0.5).astype(int),
                }
            )
        )

    df_fold = pd.DataFrame(fold_metrics)
    metric_cols = [
        "accuracy",
        "recall_sensitivity",
        "precision",
        "specificity",
        "f1",
        "fpr",
        "roc_auc",
        "mcc",
    ]
    df_fold.to_csv(RESULTS / "fold_metrics.csv", index=False)

    df_pred = pd.concat(pred_frames, ignore_index=True).sort_values("row_index")
    df_pred.to_csv(RESULTS / "fold_predictions.csv", index=False)

    # 5 折均值和标准差
    summary_rows = []
    for col in metric_cols:
        vals = df_fold[col].to_numpy(dtype=float)
        summary_rows.append(
            {
                "metric": col,
                "mean": float(np.nanmean(vals)),
                "std": float(np.nanstd(vals, ddof=1)),
                "fold_0": float(vals[0]),
                "fold_1": float(vals[1]),
                "fold_2": float(vals[2]),
                "fold_3": float(vals[3]),
                "fold_4": float(vals[4]),
            }
        )
    df_summary = pd.DataFrame(summary_rows)
    df_summary.to_csv(RESULTS / "metrics_summary.csv", index=False)

    # 合并 5 折预测计算整体指标
    pooled = compute_metrics(
        df_pred["y_true"].to_numpy(), df_pred["y_prob"].to_numpy()
    )
    pooled_rows = [{"metric": k, "value": v} for k, v in pooled.items()]
    pd.DataFrame(pooled_rows).to_csv(RESULTS / "pooled_metrics.csv", index=False)

    config = {
        "seed": SEED,
        "n_folds": N_FOLDS,
        "epochs": EPOCHS,
        "batch_size": BATCH_SIZE,
        "learning_rate": LR,
        "hidden_units": HIDDEN,
        "dropout": DROPOUT,
        "loss": "BCEWithLogitsLoss(pos_weight=neg/pos)",
        "optimizer": "Adam",
        "threshold": 0.5,
        "device": str(device),
    }
    (RESULTS / "training_config.json").write_text(
        json.dumps(config, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    lines = [
        "# MLP 5 折交叉验证结果\n",
        f"- 随机种子: {SEED}",
        f"- 设备: {device}",
        f"- 模型: 输入 {int(df_fold['input_dim'].iloc[0])} → {HIDDEN} → 1，ReLU + Dropout({DROPOUT})",
        f"- 训练: {EPOCHS} epoch，batch {BATCH_SIZE}，Adam lr={LR}",
        "",
        "## 5 折均值 ± 标准差",
        "",
        "| 指标 | 均值 | 标准差 |",
        "|---|---:|---:|",
    ]
    for _, row in df_summary.iterrows():
        lines.append(f"| {row['metric']} | {row['mean']:.4f} | {row['std']:.4f} |")
    lines.extend(
        [
            "",
            "## 5 折合并预测整体指标",
            "",
            "| 指标 | 数值 |",
            "|---|---:|",
        ]
    )
    for k, v in pooled.items():
        lines.append(f"| {k} | {v:.4f} |" if isinstance(v, float) else f"| {k} | {v} |")
    (RESULTS / "metrics_summary.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    print("\n=== 5 折均值 ± 标准差 ===")
    for _, row in df_summary.iterrows():
        print(f"{row['metric']}: {row['mean']:.4f} ± {row['std']:.4f}")
    print(f"\n总耗时: {time.time() - t0:.1f}s")
    print(f"结果目录: {RESULTS}")


if __name__ == "__main__":
    main()
