#!/usr/bin/env python3
"""读取 STRING 导出的 TSV，计算节点度数与聚集系数并降序输出。"""
import sys
from collections import defaultdict
from pathlib import Path


def read_graph(path):
    adj = defaultdict(set)
    with open(path, encoding="utf-8") as f:
        header = f.readline()
        assert header.startswith("#node1"), "第一列应为 #node1"
        for line in f:
            if not line.strip():
                continue
            fields = line.rstrip("\n").split("\t")
            a, b = fields[0], fields[1]
            if a == b:
                continue
            adj[a].add(b)
            adj[b].add(a)
    return adj


def clustering(adj, node):
    neighbors = adj[node]
    k = len(neighbors)
    if k < 2:
        return 0.0
    e = 0
    nbrs = list(neighbors)
    for i in range(len(nbrs)):
        for j in range(i + 1, len(nbrs)):
            if nbrs[j] in adj[nbrs[i]]:
                e += 1
    return 2 * e / (k * (k - 1))


def main():
    if len(sys.argv) < 2:
        print("用法: python3 ppi_analysis.py <string_tsv> [输出目录]")
        sys.exit(1)
    src = Path(sys.argv[1])
    outdir = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).parent
    adj = read_graph(src)
    nodes = sorted(adj)
    degrees = sorted(((n, len(adj[n])) for n in nodes), key=lambda x: (-x[1], x[0]))
    clusters = sorted(
        ((n, clustering(adj, n)) for n in nodes), key=lambda x: (-x[1], -len(adj[x[0]]), x[0])
    )

    with open(outdir / "degree_sorted.tsv", "w", encoding="utf-8") as f:
        f.write("Node\tDegree\n")
        for n, d in degrees:
            f.write(f"{n}\t{d}\n")
    with open(outdir / "clustering_sorted.tsv", "w", encoding="utf-8") as f:
        f.write("Node\tClusteringCoefficient\n")
        for n, c in clusters:
            f.write(f"{n}\t{c:.4f}\n")

    edges = sum(len(v) for v in adj.values()) // 2
    print(f"节点数: {len(nodes)}  边数: {edges}")
    print("\n节点度数（降序）:")
    print("Node\tDegree")
    for n, d in degrees:
        print(f"{n}\t{d}")
    print("\n节点聚集系数（降序）:")
    print("Node\tClusteringCoefficient")
    for n, c in clusters:
        print(f"{n}\t{c:.4f}")


if __name__ == "__main__":
    main()
