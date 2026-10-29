#!/usr/bin/env bash
# =============================================================================
# 一键重新下载本作业用到的全部原始数据
#
# 用途：仓库中若某个文件缺失（或你只想保留精简版仓库），运行本脚本即可
#       从各数据库官方接口把原始数据重新抓回原位，结果与本仓库中的一致。
#
# 用法：
#   ./scripts/download_all.sh            # 真正下载
#   ./scripts/download_all.sh --check    # 只列出将要执行的请求（不发网络请求）
#
# 依赖：curl
# =============================================================================
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

CHECK=0
[[ "${1:-}" == "--check" ]] && CHECK=1

FAILED=0
OK=0

# get <输出文件> <URL>
get() {
  local out="$1" url="$2"
  mkdir -p "$(dirname "$out")"
  if (( CHECK )); then
    printf '  [dry-run] %-52s <- %s\n' "$out" "$url"
    return 0
  fi
  printf '  ↓ %-50s' "$out"
  if curl -fsSL --retry 3 --retry-delay 2 \
       -H 'User-Agent: biomedical-bigdata-hw/1.0 (educational)' \
       -o "$out" "$url"; then
    printf '  %8s bytes\n' "$(wc -c <"$out")"
    OK=$((OK + 1))
  else
    printf '  FAILED\n'
    FAILED=$((FAILED + 1))
  fi
}

hdr() { printf '\n\033[1m== %s ==\033[0m\n' "$1"; }

# -----------------------------------------------------------------------------
hdr "① NCBI GenBank (E-utilities efetch)"
EF="https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi"
get "01_NCBI_GenBank/NM_005406.3.fasta" \
    "$EF?db=nuccore&id=NM_005406.3&rettype=fasta&retmode=text"
get "01_NCBI_GenBank/NM_005406.3.gb" \
    "$EF?db=nuccore&id=NM_005406.3&rettype=gbwithparts&retmode=text"
get "01_NCBI_GenBank/protein.fasta" \
    "$EF?db=protein&id=NP_005397.1&rettype=fasta&retmode=text"

# .gbff 与 .gb 内容逐字节相同（已用 diff 验证），只是扩展名不同
if (( ! CHECK )) && [[ -f 01_NCBI_GenBank/NM_005406.3.gb ]]; then
  cp -f 01_NCBI_GenBank/NM_005406.3.gb 01_NCBI_GenBank/NM_005406.3.gbff
  echo "  = 01_NCBI_GenBank/NM_005406.3.gbff  (复制自 .gb)"
else
  echo "  [dry-run] 01_NCBI_GenBank/NM_005406.3.gbff  <- 复制自 .gb"
fi

# -----------------------------------------------------------------------------
hdr "② UniProtKB (REST)"
UP="https://rest.uniprot.org/uniprotkb"
get "02_UniProt/search_result.json" \
    "$UP/search?query=gene:ROCK1+AND+organism_id:9606+AND+reviewed:true&format=json&size=5"
get "02_UniProt/Q13464.json"  "$UP/Q13464.json"
get "02_UniProt/Q13464.fasta" "$UP/Q13464.fasta"
get "02_UniProt/Q13464.txt"   "$UP/Q13464.txt"
get "02_UniProt/Q13464.xml"   "$UP/Q13464.xml"

# -----------------------------------------------------------------------------
hdr "③ RCSB PDB"
# 入选结构 3V8S（人源 ROCK1，2.286 Å，配体 0HD）—— 作业要求的「下载 pdb 文件」
get "03_PDB/3V8S.pdb" "https://files.rcsb.org/download/3V8S.pdb"
get "03_PDB/3V8S.cif" "https://files.rcsb.org/download/3V8S.cif"
get "03_PDB/ligand_ccd.json" "https://data.rcsb.org/rest/v1/core/chemcomp/0HD"

# -----------------------------------------------------------------------------
hdr "④ PubChem (PUG REST)"
CID=56596554
PU="https://pubchem.ncbi.nlm.nih.gov/rest/pug"
get "04_PubChem/compound_properties.json" \
    "$PU/compound/cid/$CID/property/MolecularFormula,MolecularWeight,ExactMass,MonoisotopicMass,CanonicalSMILES,IsomericSMILES,ConnectivitySMILES,InChI,InChIKey,IUPACName,XLogP,HBondDonorCount,HBondAcceptorCount,RotatableBondCount,HeavyAtomCount,Complexity,Charge,TPSA/JSON"
get "04_PubChem/synonyms.json"  "$PU/compound/cid/$CID/synonyms/JSON"
get "04_PubChem/description.json" "$PU/compound/cid/$CID/description/JSON"
get "04_PubChem/map_by_name.json" \
    "$PU/compound/name/1-(1H-indazol-5-yl)-3-(2-phenylethyl)urea/cids/JSON"
get "04_PubChem/map_by_inchikey.json" \
    "$PU/compound/inchikey/XEZOXLSEWZHMQY-UHFFFAOYSA-N/cids/JSON"
get "04_PubChem/map_by_smiles.json" \
    "$PU/compound/smiles/O%3DC(NCCc1ccccc1)Nc2ccc3%5BnH%5Dncc3c2/cids/JSON"
get "04_PubChem/CID_${CID}_2D.sdf" "$PU/compound/cid/$CID/SDF?record_type=2d"
get "04_PubChem/CID_${CID}_3D.sdf" \
    "$PU/compound/cid/$CID/record/SDF/?record_type=3d&response_type=display"
get "04_PubChem/CID_${CID}.png" \
    "$PU/compound/cid/$CID/PNG?record_type=2d&image_size=300x300"

# -----------------------------------------------------------------------------
# 派生文件：用本地脚本从原始数据重新生成（不联网）
if (( ! CHECK )); then
  hdr "⑤ 由原始数据重新生成（本地脚本）"
  echo "  · 01_NCBI_GenBank/{parsed.json,summary.txt}  <- parse_genbank.py"
  python3 01_NCBI_GenBank/parse_genbank.py >/dev/null 2>&1 \
    && echo "    OK" || echo "    (跳过：需要查看脚本用法)"

  echo "  · 03_PDB/{structure_candidates.tsv,entry_metadata.json,ligand_info.txt,summary.txt}"
  echo "    <- pdb_query.py（会重新查询 RCSB 并重算 4 Å 接触残基）"
  python3 03_PDB/pdb_query.py >/dev/null 2>&1 \
    && echo "    OK" || echo "    (跳过：需要联网查询 RCSB)"

  echo "  · 04_PubChem/{mapping.json,sdf_validation.json,properties.tsv,summary.txt}"
  echo "    <- pubchem_fetch.py"
  python3 04_PubChem/pubchem_fetch.py >/dev/null 2>&1 \
    && echo "    OK" || echo "    (跳过：需要联网查询 PubChem)"
fi

# -----------------------------------------------------------------------------
hdr "汇总"
if (( CHECK )); then
  echo "dry-run 结束：未发出任何网络请求。"
else
  echo "成功 $OK 个，失败 $FAILED 个。"
  (( FAILED > 0 )) && exit 1
  echo
  echo "下一步（可选）："
  echo "  python3 tools/md2pdf.py 实验报告.md   # 重新渲染 HTML/PDF"
  echo "  python3 tools/make_manifest.py        # 重新生成文件清单"
  echo "  python3 tools/verify_report.py        # 核对报告数值与原始数据（124 项）"
fi
exit 0
