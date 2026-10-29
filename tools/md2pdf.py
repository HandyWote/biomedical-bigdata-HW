#!/usr/bin/env python3
"""把实验报告 Markdown 转成排版良好的 HTML，再用 headless Chrome 打印为 PDF。

用法：python3 tools/md2pdf.py 实验报告.md
输出：实验报告.html / 实验报告.pdf
仅依赖标准库 + 本机 google-chrome。
"""
import html
import html.parser
import os
import re
import shutil
import subprocess
import sys


# --------------------------------------------------------------------------
# 极简 Markdown -> HTML 转换器（够用即可：标题/段落/列表/表格/代码/引用/分隔线）
# --------------------------------------------------------------------------
def inline(text: str) -> str:
    text = html.escape(text, quote=False)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"<em>\1</em>", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', text)
    return text


def md_to_html_body(md: str) -> str:
    lines = md.split("\n")
    out, i = [], 0
    n = len(lines)

    def is_table_sep(s):
        return bool(re.fullmatch(r"\s*\|?[\s:\-|]+\|[\s:\-|]*\s*", s)) and "-" in s

    while i < n:
        line = lines[i]

        # 代码块
        if line.strip().startswith("```"):
            lang = line.strip()[3:].strip()
            i += 1
            buf = []
            while i < n and not lines[i].strip().startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            cls = f' class="lang-{html.escape(lang)}"' if lang else ""
            out.append(f"<pre><code{cls}>" + html.escape("\n".join(buf)) + "</code></pre>")
            continue

        # 表格
        if "|" in line and i + 1 < n and is_table_sep(lines[i + 1]):
            header = [c.strip() for c in line.strip().strip("|").split("|")]
            aligns = []
            for c in lines[i + 1].strip().strip("|").split("|"):
                c = c.strip()
                if c.startswith(":") and c.endswith(":"):
                    aligns.append("center")
                elif c.endswith(":"):
                    aligns.append("right")
                else:
                    aligns.append("left")
            i += 2
            body = []
            while i < n and "|" in lines[i] and lines[i].strip():
                body.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            t = ["<table><thead><tr>"]
            for j, h in enumerate(header):
                al = aligns[j] if j < len(aligns) else "left"
                t.append(f'<th style="text-align:{al}">{inline(h)}</th>')
            t.append("</tr></thead><tbody>")
            for row in body:
                t.append("<tr>")
                for j in range(len(header)):
                    cell = row[j] if j < len(row) else ""
                    al = aligns[j] if j < len(aligns) else "left"
                    t.append(f'<td style="text-align:{al}">{inline(cell)}</td>')
                t.append("</tr>")
            t.append("</tbody></table>")
            out.append("".join(t))
            continue

        # 标题
        m = re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            lvl = len(m.group(1))
            out.append(f"<h{lvl}>{inline(m.group(2))}</h{lvl}>")
            i += 1
            continue

        # 分隔线
        if re.fullmatch(r"\s*(-{3,}|\*{3,}|_{3,})\s*", line):
            out.append("<hr/>")
            i += 1
            continue

        # 引用块
        if line.strip().startswith(">"):
            buf = []
            while i < n and lines[i].strip().startswith(">"):
                buf.append(lines[i].strip().lstrip(">").strip())
                i += 1
            out.append("<blockquote>" + inline(" ".join(buf)) + "</blockquote>")
            continue

        # 列表（无序/有序，支持一级嵌套缩进）
        m_ul = re.match(r"^(\s*)[-*+]\s+(.*)$", line)
        m_ol = re.match(r"^(\s*)\d+[.)]\s+(.*)$", line)
        if m_ul or m_ol:
            ordered = bool(m_ol)
            tag = "ol" if ordered else "ul"
            items = []
            while i < n:
                mm = re.match(r"^(\s*)[-*+]\s+(.*)$", lines[i]) if not ordered \
                    else re.match(r"^(\s*)\d+[.)]\s+(.*)$", lines[i])
                if not mm:
                    break
                indent = len(mm.group(1))
                items.append((indent, mm.group(2)))
                i += 1
            base = min(ind for ind, _ in items)
            out.append(f"<{tag}>")
            for indent, txt in items:
                cls = ' class="sub"' if indent > base else ""
                out.append(f"<li{cls}>{inline(txt)}</li>")
            out.append(f"</{tag}>")
            continue

        # 空行
        if not line.strip():
            i += 1
            continue

        # 段落
        buf = []
        while i < n and lines[i].strip() and not re.match(
            r"^(#{1,6}\s|\s*[-*+]\s|\s*\d+[.)]\s|```|>)", lines[i]
        ) and not ("|" in lines[i] and i + 1 < n and is_table_sep(lines[i + 1])):
            buf.append(lines[i].strip())
            i += 1
        out.append("<p>" + inline(" ".join(buf)) + "</p>")

    return "\n".join(out)


CSS = """
@page { size: A4; margin: 18mm 16mm 16mm 16mm; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  font-family: "Noto Sans CJK SC","Noto Sans CJK","Source Han Sans SC",
               "WenQuanYi Zen Hei","Microsoft YaHei",sans-serif;
  font-size: 10.5pt; line-height: 1.62; color: #1a1d21; max-width: 100%;
}
h1 { font-size: 20pt; color:#0f3b63; border-bottom:3px solid #0f3b63;
     padding-bottom:6px; margin: 0 0 14px; letter-spacing:.5px; }
h2 { font-size: 14pt; color:#12507f; margin-top:26px; padding-left:9px;
     border-left:5px solid #2b7bbd; page-break-after: avoid; }
h3 { font-size: 11.8pt; color:#1c5f92; margin-top:18px; page-break-after: avoid; }
h4 { font-size: 10.8pt; color:#2b7bbd; margin-top:14px; page-break-after: avoid; }
p { margin: .55em 0; text-align: justify; }
code { font-family:"JetBrains Mono","DejaVu Sans Mono",Consolas,monospace;
       background:#f0f4f8; color:#b03060; padding:1px 4px; border-radius:3px;
       font-size: 9pt; }
pre { background:#f6f8fa; border:1px solid #dde3ea; border-left:4px solid #2b7bbd;
      border-radius:4px; padding:9px 12px; overflow-x:auto; page-break-inside:avoid;
      margin: 10px 0; }
pre code { background:none; color:#24292f; padding:0; font-size:8.6pt; line-height:1.45; }
table { border-collapse: collapse; width:100%; margin:11px 0; font-size:9.3pt;
        page-break-inside: avoid; }
th { background:#e8eff7; color:#0f3b63; font-weight:600; border:1px solid #c3d3e3;
     padding:6px 8px; }
td { border:1px solid #d6dfe8; padding:5px 8px; vertical-align: top; }
/* 防止含长 ASCII 字符串（如命令、登录号）的单元格把其它列挤成一条窄缝 */
td, th { overflow-wrap: break-word; }
td code, th code { overflow-wrap: anywhere; }
td:first-child { min-width: 5.8em; }
tr:nth-child(even) td { background:#fafcfe; }
blockquote { margin:10px 0; padding:8px 14px; background:#fff8e6;
             border-left:4px solid #e0a800; color:#5c4700; border-radius:0 4px 4px 0; }
hr { border:none; border-top:1px solid #dfe6ee; margin:22px 0; }
ul,ol { margin:.5em 0 .5em 1.4em; padding:0; }
li { margin:.22em 0; }
li.sub { list-style-type: circle; margin-left: 1.3em; }
a { color:#1a6fbf; text-decoration:none; word-break: break-all; }
strong { color:#0f3b63; }
"""

HTML_TPL = """<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<title>{title}</title>
<style>{css}</style></head>
<body>
{body}
</body></html>
"""


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    src = sys.argv[1]
    base = os.path.splitext(src)[0]
    md = open(src, encoding="utf-8").read()
    title = os.path.basename(base)

    body = md_to_html_body(md)
    out_html = base + ".html"
    with open(out_html, "w", encoding="utf-8") as f:
        f.write(HTML_TPL.format(title=html.escape(title), css=CSS, body=body))
    print("HTML ->", out_html)

    chrome = shutil.which("google-chrome") or shutil.which("chromium") \
        or shutil.which("google-chrome-stable")
    if not chrome:
        print("未找到 Chrome，跳过 PDF 生成。", file=sys.stderr)
        return 1

    out_pdf = base + ".pdf"
    cmd = [
        chrome, "--headless=new", "--disable-gpu", "--no-sandbox",
        "--no-pdf-header-footer", "--run-all-compositor-stages-before-draw",
        "--virtual-time-budget=6000",
        f"--print-to-pdf={out_pdf}",
        "file://" + os.path.abspath(out_html),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if os.path.exists(out_pdf) and os.path.getsize(out_pdf) > 1000:
        print(f"PDF  -> {out_pdf}  ({os.path.getsize(out_pdf)/1024:.1f} KB)")
        return 0
    print("PDF 生成失败：", r.stderr[-800:], file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())
