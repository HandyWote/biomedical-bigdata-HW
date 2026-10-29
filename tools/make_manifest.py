#!/usr/bin/env python3
"""生成作业交付文件清单（含大小、SHA-256、行数），输出 Markdown 与 TSV。

用法：python3 tools/make_manifest.py
"""
import hashlib
import os
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {".git", "__pycache__"}
SKIP_EXT = {".pdf", ".html"}
SKIP_PREFIX = (".~lock.", ".~", "~$")   # 办公软件产生的临时锁文件


def sha256(path: str, chunk: int = 1 << 20) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while True:
            b = f.read(chunk)
            if not b:
                break
            h.update(b)
    return h.hexdigest()


def count_lines(path: str) -> int:
    try:
        with open(path, "rb") as f:
            return sum(1 for _ in f)
    except Exception:
        return 0


def human(n: int) -> str:
    for u in ("B", "KB", "MB", "GB"):
        if n < 1024 or u == "GB":
            return f"{n:.0f} {u}" if u == "B" else f"{n:.1f} {u}"
        n /= 1024.0
    return f"{n} B"


def main() -> None:
    records = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS)
        for fn in sorted(filenames):
            full = os.path.join(dirpath, fn)
            if fn.startswith(SKIP_PREFIX):
                continue
            rel = os.path.relpath(full, ROOT)
            ext = os.path.splitext(fn)[1].lower()
            records.append({
                "path": rel,
                "bytes": os.path.getsize(full),
                "size": human(os.path.getsize(full)),
                "lines": count_lines(full),
                "sha256": sha256(full),
                "is_bin": ext in SKIP_EXT,
            })

    total = sum(r["bytes"] for r in records)
    lines = [
        f"# 交付文件清单 / Deliverable manifest",
        "",
        f"生成时间：{datetime.now():%Y-%m-%d %H:%M:%S}  ·  文件数：{len(records)}  ·  合计：{human(total)}",
        "",
        "| # | 文件 | 大小 | 行数 | SHA-256（前 16 位） |",
        "|---:|---|---:|---:|---|",
    ]
    for i, r in enumerate(records, 1):
        ln = "—" if r["is_bin"] else str(r["lines"])
        lines.append(
            f"| {i} | `{r['path']}` | {r['size']} | {ln} | `{r['sha256'][:16]}` |"
        )
    lines.append("")
    out_md = os.path.join(ROOT, "文件清单.md")
    with open(out_md, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))

    out_tsv = os.path.join(ROOT, "文件清单.tsv")
    with open(out_tsv, "w", encoding="utf-8") as f:
        f.write("path\tbytes\tlines\tsha256\n")
        for r in records:
            f.write(f"{r['path']}\t{r['bytes']}\t{r['lines']}\t{r['sha256']}\n")

    print(f"{len(records)} files, {human(total)}")
    print("->", out_md)
    print("->", out_tsv)


if __name__ == "__main__":
    main()
