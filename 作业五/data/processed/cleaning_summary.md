# 数据清洗统计

## ChEMBL 原始活性表

- 原始记录行数: 28735
- 丢弃 `missing_pchembl`: 8804
- 丢弃 `potential_duplicate`: 2257
- 丢弃 `missing_smiles`: 84
- 基础过滤后行数: 17590
- SMILES 解析失败行数: 0
- 标准化并按结构合并后唯一分子数: 10677
- 分子类别 `active`: 8323
- 分子类别 `ambiguous_5_to_6`: 1665
- 分子类别 `inactive`: 689

## DUD-E 文件

- `actives_final.ism`: 行数 542，有效 542，解析失败 0
- `inactives_nM_chembl.ism`: 行数 407，有效 407，解析失败 0
- `decoys_final.ism`: 行数 35050，有效 35050，解析失败 0

## 最终合并数据集（dataset.csv 三列：smiles, label, sources）

- 总分子数: 44528
- 正样本 (label=1): 8408
- 负样本 (label=0): 36120

### 正样本来源组合

- `chembl_active`: 7857
- `chembl_active|dude_active`: 455
- `dude_active`: 83
- `chembl_active|dude_inactive`: 9
- `chembl_active|dude_active|dude_inactive`: 2
- `chembl_inactive|dude_active`: 2

### 负样本来源组合（前 10）

- `dude_decoy`: 35047
- `chembl_inactive`: 677
- `dude_inactive`: 386
- `chembl_inactive|dude_inactive`: 10

- 中间区间 5<=pChEMBL<6 已丢弃，不进入 dataset.csv
