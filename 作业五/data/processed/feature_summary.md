# 特征计算统计

- 输入分子数: 44528
- SMILES 解析失败: 0
- 至少有一个描述符缺失/失败的分子数: 6
- 指纹: ECFP4 (Morgan radius=2, fpSize=2048)，形状 (44528, 2048)，0/1 稀疏度 0.972
- 描述符: RDKit 2D Descriptors，共 217 个，形状 (44528, 217)
- 全为 NaN 的描述符列 (0): 无
- 常量描述符列 (3): SMR_VSA8, SlogP_VSA9, fr_diazo
- 存在缺失的描述符列数: 12

## 缺失最多的描述符（前 15）

- `MaxPartialCharge`: 6
- `MinPartialCharge`: 6
- `MaxAbsPartialCharge`: 6
- `MinAbsPartialCharge`: 6
- `BCUT2D_MWHI`: 6
- `BCUT2D_MWLOW`: 6
- `BCUT2D_CHGHI`: 6
- `BCUT2D_CHGLO`: 6
- `BCUT2D_LOGPHI`: 6
- `BCUT2D_LOGPLOW`: 6
- `BCUT2D_MRHI`: 6
- `BCUT2D_MRLOW`: 6

## 输出文件

- `X_fp.npy`
- `X_desc_raw.npy`
- `y.npy`
- `smiles.txt`
- `descriptor_names.json`
