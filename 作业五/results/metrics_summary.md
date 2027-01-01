# MLP 5 折交叉验证结果

- 随机种子: 2024611031
- 设备: cuda
- 模型: 输入 2262 → 256 → 1，ReLU + Dropout(0.3)
- 训练: 20 epoch，batch 256，Adam lr=0.001

## 5 折均值 ± 标准差

| 指标 | 均值 | 标准差 |
|---|---:|---:|
| accuracy | 0.9880 | 0.0011 |
| recall_sensitivity | 0.9763 | 0.0032 |
| precision | 0.9608 | 0.0081 |
| specificity | 0.9907 | 0.0020 |
| f1 | 0.9685 | 0.0026 |
| fpr | 0.0093 | 0.0020 |
| roc_auc | 0.9983 | 0.0002 |
| mcc | 0.9611 | 0.0032 |

## 5 折合并预测整体指标

| 指标 | 数值 |
|---|---:|
| n_test | 44528 |
| n_pos_test | 8408 |
| n_neg_test | 36120 |
| tp | 8209 |
| fp | 336 |
| tn | 35784 |
| fn | 199 |
| accuracy | 0.9880 |
| recall_sensitivity | 0.9763 |
| precision | 0.9607 |
| specificity | 0.9907 |
| f1 | 0.9684 |
| fpr | 0.0093 |
| roc_auc | 0.9982 |
| mcc | 0.9611 |
