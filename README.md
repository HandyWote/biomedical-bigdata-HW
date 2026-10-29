# 生物医学大数据 · 跨库检索综合实验（NM_005406.3 → ROCK1 → 3V8S → 0HD → PubChem）

本仓库是「生物医学大数据」课程综合实验的完整作业交付物：从一条 mRNA 登录号出发，依次在
**NCBI GenBank → UniProt → RCSB PDB → PubChem** 四个数据库中检索、串联并下载数据，
最终把「核酸序列 → 基因 → 蛋白 → 三维晶体复合物 → 结合配体 → 化合物」连成一条
**每一环都有数据库原生交叉引用支撑**的可复核证据链。

> 仓库地址：<https://git.unself.cn/Handy_Wote/biomedical-bigdata>
> 克隆：`git clone https://git.unself.cn/Handy_Wote/biomedical-bigdata.git`
> 体量：68 个文件，约 6.4 MB（含 35 页 PDF 报告与 2.5 MB 原始结构文件）

---

## 一、结论速览

| 环节 | 数据库 | 结果 |
|---|---|---|
| ① 核酸序列 | **NCBI GenBank** | **NM_005406.3**，9446 bp，mRNA / linear / PRI，RefSeq **REVIEWED**，MANE Select，33 个外显子 |
| ② 基因 | GenBank `FEATURES` | **ROCK1**（Rho associated coiled-coil containing protein kinase 1），18q11.1，GeneID 6093，HGNC:10251；CDS 904–4968（4065 nt = 1354 aa × 3 + 3，终止 TAA），蛋白 **NP_005397.1** |
| ③ 蛋白 | **UniProtKB** | **Q13464 / ROCK1_HUMAN**，**Rho-associated protein kinase 1**（Rho 相关蛋白激酶 1）；短名 **ROCK-I / ROCK1 / p160ROCK**；1354 aa，158175 Da，EC 2.7.11.39 |
| ④ 结构 | **RCSB PDB** | **3V8S**，**2.286 Å**（X-ray，R-work 0.187 / R-free 0.236，空间群 C 2 2 21） |
| ⑤ 配体 | PDB CCD | **0HD** = 1-(1H-indazol-5-yl)-3-(2-phenylethyl)urea，C16 H16 N4 O，280.324 |
| ⑥ 化合物 | **PubChem** | **CID 56596554**，MW **280.32**，**C16H16N4O**，ExactMass 280.13241，InChIKey **XEZOXLSEWZHMQY-UHFFFAOYSA-N** |

**标识符链**（跨库整合的关键）：

```
NM_005406.3  →  GeneID:6093  →  UniProt Q13464  →  PDB 3V8S
             →  CCD 0HD  →  InChIKey XEZOXLSEWZHMQY-UHFFFAOYSA-N  →  PubChem CID 56596554
             →  ROCK1 IC50 = 0.65 µM（PubChem AID 977608 靶点标记即 3V8S_A）
```

---

## 二、目录结构

```
.
├── 实验报告.md / .html / .pdf      ← 主交付物：实验报告（Markdown / 自包含 HTML / A4 共 35 页 PDF）
├── 文件清单.md / .tsv              ← 全部文件的 SHA-256 校验清单
│
├── 01_NCBI_GenBank/                ← GenBank 环节
│   ├── NM_005406.3.fasta           ★ 核酸序列 FASTA（作业要求①）
│   ├── NM_005406.3.gb              ★ GenBank 完整平面文件（作业要求②）
│   ├── NM_005406.3.gbff            （与 .gb 逐字节相同的副本）
│   ├── protein.fasta               NP_005397.1，用于交叉验证
│   ├── parse_genbank.py            仅用标准库的 GenBank 解析器（可复现）
│   ├── parsed.json                 解析结果（机器可读）
│   └── summary.txt                 字段逐项中文解读 + 校验结论
│
├── 02_UniProt/                     ← UniProt 环节
│   ├── Q13464.fasta                ★ 蛋白序列 FASTA（作业要求③）
│   ├── Q13464.json / .txt / .xml   原始条目（三种格式）
│   ├── search_result.json          检索式原始返回
│   ├── pdb_xrefs.txt               32 条 PDB 交叉引用（含分辨率与链区段）
│   ├── protein_name.txt            蛋白全名 / 短名 / 中文译名
│   └── summary.txt                 注释摘要 + 与 GenBank 的序列一致性核验
│
├── 03_PDB/                         ← PDB 环节
│   ├── 3V8S.pdb / 3V8S.cif         ★ 入选复合物结构文件（作业要求④）
│   ├── ligand_ccd.json             配体 0HD 的化学组分字典
│   ├── ligand_info.txt             配体信息 + 4 Å 内接触残基表
│   ├── structure_candidates.tsv    37 行候选筛选表（按分辨率升序，标明排除原因）
│   ├── entry_metadata.json         入选结构 + 前 10 名候选的完整元数据
│   ├── search_rock1_fulltext.json  full_text 检索原始返回
│   ├── pdb_query.py                检索 / 筛选 / 下载 / 几何计算（可复现）
│   └── summary.txt                 检索式、筛选流程、分辨率对比、方法学说明
│
├── 04_PubChem/                     ← PubChem 环节
│   ├── CID_56596554_2D.sdf         ★ 化合物 2D SDF（作业要求⑤）
│   ├── CID_56596554_3D.sdf         3D 构象 SDF
│   ├── CID_56596554.png            2D 结构图
│   ├── compound_properties.json    性质接口原始返回
│   ├── mapping.json / map_by_*.json  名称 / InChIKey / SMILES 三重映射证据
│   ├── synonyms.json / xrefs_registryid.json   同义词与交叉引用（含 "0HD"、"3v8s"）
│   ├── sdf_validation.json         SDF 解析核对结果
│   ├── properties.tsv              关键字段两列制汇总
│   ├── assay_AID_*.{json,csv}      5 个生物测定（ROCK1/ROCK2 IC50 等）原始记录
│   ├── pubchem_fetch.py            抓取 + 校验脚本（可复现）
│   └── summary.txt                 中文汇总
│
├── scripts/download_all.sh         ★ 一键从四个数据库重新下载全部原始数据
└── tools/
    ├── md2pdf.py                   Markdown → HTML → PDF（标准库 + headless Chrome）
    ├── make_manifest.py            生成带 SHA-256 的文件清单
    └── verify_report.py            报告数值 ↔ 原始数据自动交叉核对（124 项检查）
```

★ = 作业明确要求提交的文件。

---

## 三、如何复现

### 3.1 只看结果

直接打开 `实验报告.pdf`（或 `.md`）。

### 3.2 重新下载全部原始数据

```bash
./scripts/download_all.sh --check   # 先看会发哪些请求（不联网）
./scripts/download_all.sh           # 真正下载
```

覆盖四个数据库的全部 20 个请求，含 NCBI E-utilities、UniProt REST、RCSB Search/Data/Files、
PubChem PUG REST。

> **注意**：重新下载后 `git status` 可能显示两类文件「有改动」，这属于正常现象、内容并未变化：
> - `04_PubChem/CID_56596554_*.sdf`：SDF 第 2 行带 OpenEye 生成时间戳（`-OEChem-...`），每次下载都会不同；
> - `03_PDB/ligand_ccd.json`：RCSB 返回压缩 JSON，本仓库中的版本经 `pdb_query.py` 格式化缩进。
>
> 想让工作区恢复干净：`git checkout -- 03_PDB/ligand_ccd.json 04_PubChem/CID_56596554_2D.sdf 04_PubChem/CID_56596554_3D.sdf`

### 3.3 重新生成派生文件

```bash
python3 01_NCBI_GenBank/parse_genbank.py    # → parsed.json, summary.txt
python3 03_PDB/pdb_query.py                 # → 候选表、元数据、配体接触分析、summary
python3 04_PubChem/pubchem_fetch.py         # → 性质、SDF、活性数据、summary
python3 tools/md2pdf.py 实验报告.md          # → 实验报告.html / .pdf
python3 tools/make_manifest.py              # → 文件清单.md / .tsv
python3 tools/verify_report.py              # 报告数值核对（应为 124/124 通过）
```

所有脚本**只依赖 Python 标准库**（`urllib` / `json` / `re` / `hashlib`）与 `curl`，
无需 `pip install`。

---

## 四、方法学要点（为什么这样选）

1. **「分辨率最佳」不等于「最合适」。** 按「X-ray + 有任意 HETATM」的朴素规则会选中
   **8P0S（2.20 Å）**，但它唯一的配体是 **DTT**（还原剂/结晶添加剂），且只覆盖 HR1 片段（残基 420–550）。
   本作业要求「三维晶体**复合物**结构」并有可解读的「结合配体」，故剔除仅含添加剂的假复合物，
   最终选 **3V8S（2.286 Å）**——完整的激酶催化域 + 吲唑脲类抑制剂，配体与铰链区
   Met156/Glu154 形成双氢键、与 DFG 的 Asp216 作用，是真正的 ATP 竞争性抑制剂。
   完整的 33 条人源 ROCK1 X-ray 排序见 `03_PDB/structure_candidates.tsv`。

2. **关键词检索会误检也会漏检。** `full_text="ROCK1"` 命中 36 条，其中混入了
   **PKA（6E99，1.88 Å）** 与 **ROCK2（6ED6/7JOV）**，还漏掉了 **1S1C**。
   因此改用结构化字段精确检索：

   ```json
   {"attribute": "rcsb_polymer_entity_container_identifiers.reference_sequence_identifiers.database_accession",
    "operator": "exact_match", "value": "Q13464"}
   ```

   配合 `database_name = "UniProt"` 一次精确返回 33 条。**关键词用于发现，权威标识符用于确认。**

3. **PDB 三字母代码不是通用化合物标识。** `0HD` 只在 PDB 生态内有效，
   必须经「名称 / InChIKey / SMILES」三重映射才能落到 PubChem CID 56596554。

4. **同一分子的 SMILES 字符串可能不同。** PDB CCD 用芳香式
   `O=C(NCCc1ccccc1)Nc2ccc3[nH]ncc3c2`，PubChem 用 Kekulé 式
   `C1=CC=C(C=C1)CCNC(=O)NC2=CC3=C(C=C2)NN=C3`。**字符串不等 ≠ 化合物不同**，
   判定同一性必须用 **InChIKey**。

5. **所有数字都经过自动核对。** `tools/verify_report.py` 把报告里出现的
   每个关键数值与本地原始数据文件逐一比对，当前 **124/124 通过**。

---

## 五、数据来源

| 数据库 / 资源 | 记录 | 访问方式 |
|---|---|---|
| NCBI GenBank (RefSeq) | NM_005406.3（LOCUS 更新 08-FEB-2026） | E-utilities `efetch` |
| UniProtKB / Swiss-Prot | Q13464（entry version 239） | REST API |
| RCSB PDB | 3V8S（2012-02-08 释放）；共 33 条人源 ROCK1 X-ray 条目 | Search API v2 + Data API + Files |
| PubChem | CID 56596554 | PUG REST |

**主要文献**

- Martin M.P., Zhu J.-Y., Schonbrunn E. *Fragment-based and structure-guided discovery and
  optimization of rho kinase inhibitors.* **J. Med. Chem.** 2012 — PMID **22272748**（3V8S 结构论文）
- Fujisawa K. *et al.* **J Biol Chem** 1996;271(38):23022-8 — PMID **8798490**（ROCK1 Rho 结合域）
- Ishizaki T. *et al.* **EMBO J** 1996;15(8):1885-93 — PMID **8617235**（p160ROCK 鉴定）

---

## 六、许可与用途

本仓库内容为课程作业，仅供学习与教学评审使用。
数据版权归各原始数据库所有（NCBI、UniProt Consortium、RCSB PDB、PubChem），
使用时请遵循各自的条款并引用原始文献。
