/* ============================================================
   Slide 01 · 封面
   ============================================================ */
DECK.define({
  id: 1,
  section: 'COVER',
  title: '从“DNA 文字接龙”到“造出全新基因”',
  steps: 0,
  dark: true,
  css: `
    [data-slide="1"] {
      background: #0A1128;
      color: #fff;
    }
    [data-slide="1"] .cover-bg {
      position: absolute;
      inset: 0;
      background-image: url('assets/images/cover-dna.jpg');
      background-size: cover;
      background-position: center right;
      opacity: .30;
      filter: grayscale(.35) saturate(.85) contrast(1.05);
    }
    [data-slide="1"] .cover-tint {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, #0A1128 0%, rgba(10, 17, 40, .96) 40%, rgba(10, 17, 40, .62) 100%),
        radial-gradient(900px 520px at 86% 18%, rgba(11, 106, 233, .34), transparent 68%),
        linear-gradient(180deg, rgba(11, 106, 233, .16), transparent 42%);
    }
    [data-slide="1"] .cover-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, .045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, .045) 1px, transparent 1px);
      background-size: 120px 120px;
      mask-image: linear-gradient(180deg, rgba(0,0,0,.7), transparent 70%);
    }
    [data-slide="1"] .cover-inner {
      position: absolute;
      inset: 0;
      padding: 72px 110px 82px;
      display: flex;
      flex-direction: column;
    }
    [data-slide="1"] .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    [data-slide="1"] .cover-kicker {
      display: flex;
      align-items: center;
      gap: 14px;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: .18em;
      text-transform: uppercase;
      color: #8DB7FF;
    }
    [data-slide="1"] .cover-kicker::before {
      content: '';
      width: 42px;
      height: 3px;
      background: #0B6AE9;
    }
    [data-slide="1"] .cover-meta {
      text-align: right;
      font-size: 16px;
      line-height: 1.55;
      color: rgba(255, 255, 255, .72);
      font-weight: 400;
    }
    [data-slide="1"] .cover-meta b {
      color: #fff;
      font-weight: 600;
      font-size: 18px;
      letter-spacing: .04em;
    }
    [data-slide="1"] .cover-title {
      margin-top: 30px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 86px;
      line-height: 1.2;
      letter-spacing: -.012em;
      color: #fff;
    }
    [data-slide="1"] .cover-title .l2 {
      display: block;
      margin-top: 6px;
      background: linear-gradient(90deg, #6EA8FF 0%, #B9D4FF 58%, #ffffff 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    [data-slide="1"] .cover-sub {
      margin-top: 20px;
      font-size: 30px;
      line-height: 1.4;
      font-weight: 300;
      letter-spacing: .06em;
      color: #C9D5EE;
    }
    [data-slide="1"] .cover-rule {
      margin-top: 24px;
      width: 132px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #0B6AE9, #6EA8FF);
    }
    [data-slide="1"] .paper-pill {
      margin-top: 22px;
      display: inline-flex;
      align-items: center;
      gap: 12px;
      align-self: flex-start;
      max-width: 1250px;
      padding: 11px 20px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, .26);
      background: rgba(255, 255, 255, .075);
      backdrop-filter: blur(6px);
      font-size: 17px;
      line-height: 1.25;
      color: #E5ECFB;
      font-weight: 400;
    }
    [data-slide="1"] .paper-pill .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #0B6AE9;
      box-shadow: 0 0 0 4px rgba(11, 106, 233, .25);
      flex: 0 0 auto;
    }
    [data-slide="1"] .paper-pill em {
      font-family: var(--sans);
      font-style: normal;
      color: #fff;
      font-weight: 500;
      letter-spacing: .01em;
    }
    [data-slide="1"] .paper-pill .sep { color: rgba(255,255,255,.4); }
    [data-slide="1"] .paper-pill .venue { color: #8DB7FF; font-weight: 600; }
    [data-slide="1"] a.paper-pill { text-decoration: none; cursor: pointer; transition: border-color .25s ease, background .25s ease; }
    [data-slide="1"] a.paper-pill:hover { border-color: rgba(141, 183, 255, .8); background: rgba(11, 106, 233, .18); }
    [data-slide="1"] .paper-pill .ext { color: #8DB7FF; font-size: 16px; margin-left: 2px; }
    /* 首页第二行：原始链接 + 发布团队 + 年度（用户 2026-12-22 要求补全） */
    [data-slide="1"] .paper-id {
      margin-top: 14px;
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 10px 34px;
      font-size: 17px;
      line-height: 1.5;
      color: rgba(255, 255, 255, .74);
    }
    [data-slide="1"] .paper-id .k { font-size: 13px; letter-spacing: .16em; text-transform: uppercase; color: #8DB7FF; margin-right: 10px; font-weight: 600; }
    [data-slide="1"] .paper-id .v { color: #fff; font-weight: 600; }
    [data-slide="1"] a.paper-link {
      color: #C9D5EE;
      font-family: 'Inter', monospace;
      font-size: 16px;
      font-weight: 500;
      text-decoration: underline dotted;
      text-underline-offset: 4px;
      text-decoration-color: rgba(141, 183, 255, .6);
      transition: color .25s ease;
    }
    [data-slide="1"] a.paper-link:hover { color: #fff; }

    /* 首页第三行：业内评价（来源见 assets/图片来源.md） */
    [data-slide="1"] .cover-voices {
      margin-top: 22px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
      width: 100%;
    }
    [data-slide="1"] .cover-voices .voice {
      position: relative;
      padding: 18px 22px 16px 24px;
      border-left: 3px solid #0B6AE9;
      background: linear-gradient(90deg, rgba(11,106,233,.14), rgba(11,106,233,.03) 70%, transparent);
      border-radius: 0 10px 10px 0;
    }
    [data-slide="1"] .cover-voices .voice > .q {
      font-family: var(--sans);
      font-style: normal;
      font-size: 19px;
      line-height: 1.5;
      color: #F2F6FF;
      font-weight: 400;
    }
    [data-slide="1"] .voice .who {
      margin-top: 10px;
      font-size: 14px;
      letter-spacing: .02em;
      color: rgba(201, 213, 238, .78);
    }
    [data-slide="1"] .voice .who b { color: #8DB7FF; font-weight: 600; }
    [data-slide="1"] .voice .src {
      margin-top: 4px;
      font-size: 12.5px;
      color: rgba(201, 213, 238, .5);
    }
    [data-slide="1"] .cover-voices .voice:nth-child(2) { border-left-color: #6EA8FF; }
    [data-slide="1"] .cover-voices .voice:nth-child(3) { border-left-color: #8BE3C2; }

    /* DNA sequence ribbon — shared element */
    [data-slide="1"] .dna-ribbon {
      position: absolute;
      left: 110px;
      right: 110px;
      bottom: 122px;
      height: 96px;
      border-radius: 14px;
      border: 1px solid rgba(141, 183, 255, .28);
      background: linear-gradient(90deg, rgba(11,106,233,.18), rgba(11,106,233,.05) 60%, rgba(255,255,255,.02));
      overflow: hidden;
    }
    [data-slide="1"] .dna-ribbon::before,
    [data-slide="1"] .dna-ribbon::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 120px;
      z-index: 2;
      pointer-events: none;
    }
    [data-slide="1"] .dna-ribbon::before { left: 0; background: linear-gradient(90deg, #0A1128, transparent); }
    [data-slide="1"] .dna-ribbon::after { right: 0; background: linear-gradient(270deg, #0A1128, transparent); }
    [data-slide="1"] .dna-track {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      display: flex;
      align-items: center;
      gap: 0;
      padding-left: 18px;
      white-space: nowrap;
      animation: s1-flow 34s linear infinite;
    }
    @keyframes s1-flow {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    [data-slide="1"] .dna-seq {
      display: inline-flex;
      align-items: center;
      gap: 15px;
      padding-right: 15px;
    }
    [data-slide="1"] .dna-seq i {
      font-style: normal;
      font-family: 'Inter', monospace;
      font-weight: 600;
      font-size: 26px;
      width: 24px;
      text-align: center;
      color: #DCE8FF;
    }
    [data-slide="1"] .dna-seq i.a { color: #6EA8FF; }
    [data-slide="1"] .dna-seq i.t { color: #8BE3C2; }
    [data-slide="1"] .dna-seq i.g { color: #F5C56B; }
    [data-slide="1"] .dna-seq i.c { color: #F38B7E; }
    [data-slide="1"] .dna-seq i::after {
      content: '';
      display: inline-block;
      width: 5px;
      height: 5px;
      margin-left: 9px;
      border-radius: 50%;
      background: rgba(141, 183, 255, .45);
      vertical-align: middle;
    }
    [data-slide="1"] .cover-corner {
      position: absolute;
      right: 110px;
      bottom: 250px;
      display: none;
      text-align: right;
      font-size: 13px;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, .38);
      line-height: 1.9;
    }
  `,
  html: `
    <div class="cover-bg" data-decor></div>
    <div class="cover-tint" data-decor></div>
    <div class="cover-grid" data-decor></div>
    <div class="cover-inner">
      <div class="cover-top">
        <div class="cover-kicker">JOURNAL CLUB · 论文拆解</div>
        <div class="cover-meta">
          <b>2024611031 · 黄应辉</b><br>
          2026.12 · 生物医学大数据
        </div>
      </div>

      <h1 class="cover-title">
        从“DNA 文字接龙”
        <span class="l2">到“造出全新基因”</span>
      </h1>
      <div class="cover-sub">AI 工程视角下的原理还原与冷静审视</div>
      <div class="cover-rule"></div>

      <a class="paper-pill" data-shared-id="shared-subtitle-pill"
         href="https://www.nature.com/articles/s41586-025-09749-7" target="_blank" rel="noopener"
         title="打开 Nature 原文">
        <span class="dot"></span>
        <span><em>Semantic design of functional de novo genes from a genomic language model</em></span>
        <span class="sep">·</span>
        <span class="venue">Nature · 2025 在线 / 2026 刊出</span>
        <span class="sep">·</span>
        <span>Stanford &amp; Arc Institute</span>
        <span class="ext" aria-hidden="true">↗</span>
      </a>

      <div class="paper-id">
        <span><span class="k">DOI</span><a class="paper-link" href="https://doi.org/10.1038/s41586-025-09749-7" target="_blank" rel="noopener">10.1038/s41586-025-09749-7</a></span>
        <span><span class="k">原文</span><a class="paper-link" href="https://www.nature.com/articles/s41586-025-09749-7" target="_blank" rel="noopener">nature.com/articles/s41586-025-09749-7</a></span>
        <span><span class="k">团队</span><span class="v">Merchant · King · Nguyen · Hie</span>　斯坦福大学 &amp; Arc 研究所</span>
        <span><span class="k">发表</span><span class="v">2025-11-19 在线 · 2026-01-15 刊出</span>　Nature 649, 749–758</span></div>

      <div class="cover-voices">
        <div class="voice">
          <div class="q">“pioneer a groundbreaking approach”</div>
          <div class="who"><b>同行评论</b>《Semantic design: Programming functional genes from genomic context》</div>
          <div class="src">Huang &amp; Lin · Cell Genomics 2026-01 · doi:10.1016/j.xgen.2025.101132</div>
        </div>
        <div class="voice">
          <div class="q">“a transformative paradigm that paves the way for new advancements in synthetic biology”</div>
          <div class="who"><b>同行评论</b>· 同上文结语（另指出：自回归生成可能产生重复或“看似真实但无功能”的序列）</div>
          <div class="src">Cell Genomics 2026-01 · 结语段 / 保留意见段</div>
        </div>
        <div class="voice">
          <div class="q">“an ‘existence proof’ that sequence models can meaningfully generalize beyond natural sequences”</div>
          <div class="who"><b>论文自述</b>· 原文 Discussion（作者自评，非第三方评价）</div>
          <div class="src">Nature 649, 749–758 · 2025-11-19 在线</div>
        </div>
      </div>
    </div>

    <div class="cover-corner">
      ONE-DIMENSIONAL SEQUENCE<br>
      TO FUNCTIONAL GENE
    </div>

    <div class="dna-ribbon" data-shared-id="shared-dna-ribbon" aria-label="DNA 碱基序列光带">
      <div class="dna-track">
        <span class="dna-seq"><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="g">G</i><i class="a">A</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="a">A</i><i class="g">G</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i></span>
        <span class="dna-seq"><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="g">G</i><i class="a">A</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="a">A</i><i class="g">G</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i></span>
      </div>
    </div>
  `
});
