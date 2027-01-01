#!/usr/bin/env python3
"""下载 ChEMBL 中 EGFR (CHEMBL203) 的结合活性数据（IC50/Ki/Kd/EC50，assay_type=B）。

输出:
  ../data/raw/chembl_egfr_activities.jsonl.gz  原始活动记录（每行一条 JSON）
  ../data/raw/chembl_egfr_activities.tsv       精简后的关键字段表

分页结果会缓存到 ../data/raw/pages/，中断后重跑可续传。
"""
from __future__ import annotations

import gzip
import json
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

import requests

API = "https://www.ebi.ac.uk/chembl/api/data/activity"
TARGET = "CHEMBL203"
PAGE_SIZE = 500
WORKERS = 4
PARAMS = {
    "target_chembl_id": TARGET,
    "assay_type": "B",
    "standard_type__in": "IC50,Ki,Kd,EC50",
    "limit": PAGE_SIZE,
    "format": "json",
}
KEEP = [
    "activity_id",
    "molecule_chembl_id",
    "canonical_smiles",
    "standard_type",
    "standard_relation",
    "standard_value",
    "standard_units",
    "pchembl_value",
    "assay_chembl_id",
    "assay_type",
    "assay_description",
    "target_chembl_id",
    "target_pref_name",
    "target_organism",
    "document_chembl_id",
    "data_validity_comment",
    "potential_duplicate",
]


def fetch_page(offset: int, cache_dir: Path) -> dict:
    cache = cache_dir / f"offset_{offset:06d}.json"
    if cache.exists():
        return json.loads(cache.read_text(encoding="utf-8"))
    session = requests.Session()
    session.trust_env = False
    for attempt in range(6):
        try:
            r = session.get(API, params={**PARAMS, "offset": offset}, timeout=90)
            r.raise_for_status()
            data = r.json()
            cache.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
            return data
        except Exception as exc:  # noqa: BLE001
            print(f"offset {offset} 第 {attempt + 1} 次失败: {exc}", flush=True)
            time.sleep(3 * (attempt + 1))
    raise RuntimeError(f"下载失败: offset={offset}")


def main() -> None:
    out_dir = Path(__file__).resolve().parent.parent / "data" / "raw"
    cache_dir = out_dir / "pages"
    cache_dir.mkdir(parents=True, exist_ok=True)
    jsonl_path = out_dir / "chembl_egfr_activities.jsonl.gz"
    tsv_path = out_dir / "chembl_egfr_activities.tsv"

    first = fetch_page(0, cache_dir)
    total = first["page_meta"]["total_count"]
    print(f"总记录数: {total}", flush=True)
    offsets = list(range(0, total, PAGE_SIZE))

    pages: dict[int, dict] = {0: first}
    todo = offsets[1:]
    with ThreadPoolExecutor(max_workers=WORKERS) as pool:
        futures = {pool.submit(fetch_page, off, cache_dir): off for off in todo}
        done = 1
        for fut in as_completed(futures):
            off = futures[fut]
            pages[off] = fut.result()
            done += 1
            print(f"进度: {done}/{len(offsets)}", flush=True)

    rows = []
    with gzip.open(jsonl_path, "wt", encoding="utf-8") as gz:
        for off in offsets:
            for a in pages[off]["activities"]:
                gz.write(json.dumps(a, ensure_ascii=False) + "\n")
                rows.append([a.get(k) for k in KEEP])

    with open(tsv_path, "w", encoding="utf-8", newline="") as f:
        f.write("\t".join(KEEP) + "\n")
        for row in rows:
            f.write("\t".join("" if v is None else str(v).replace("\t", " ") for v in row) + "\n")
    print(f"写入: {jsonl_path}")
    print(f"写入: {tsv_path}  行数: {len(rows)}")


if __name__ == "__main__":
    main()
