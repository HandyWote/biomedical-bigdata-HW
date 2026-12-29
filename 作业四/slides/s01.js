/* ============================================================
   Slide 01 · 封面：论文作者与系列位置
   ============================================================ */
DECK.define({
  id: 1,
  section: 'COVER',
  title: 'Evo 1.5：三篇系列论文的中间一篇',
  steps: 0,
  dark: true,
  css: `
    [data-slide="1"] {
      background: #081027;
      color: #fff;
    }
    [data-slide="1"] .cover-bg {
      position: absolute;
      inset: 0;
      background-image: url('assets/images/cover-dna.jpg');
      background-size: cover;
      background-position: center right;
      opacity: .30;
      filter: grayscale(.35) saturate(.9) contrast(1.05);
      background-color: #0A1128;
    }
    [data-slide="1"] .cover-tint {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, #081027 0%, rgba(8, 16, 39, .97) 42%, rgba(8, 16, 39, .62) 100%),
        radial-gradient(920px 540px at 86% 18%, rgba(11, 106, 233, .34), transparent 68%),
        linear-gradient(180deg, rgba(11, 106, 233, .16), transparent 44%);
    }
    [data-slide="1"] .cover-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, .045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, .045) 1px, transparent 1px);
      background-size: 120px 120px;
      mask-image: linear-gradient(180deg, rgba(0, 0, 0, .7), transparent 72%);
    }
    [data-slide="1"] .cover-inner {
      position: absolute;
      inset: 0;
      padding: 58px 110px 182px;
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
      font-size: 15px;
      line-height: 1.55;
      color: rgba(255, 255, 255, .68);
      font-weight: 400;
    }
    [data-slide="1"] .cover-meta b {
      color: #fff;
      font-weight: 600;
      font-size: 17px;
      letter-spacing: .04em;
    }
    [data-slide="1"] .cover-title {
      margin-top: 26px;
      font-family: var(--sans);
      font-weight: 700;
      font-size: 74px;
      line-height: 1.16;
      letter-spacing: -.012em;
      color: #fff;
    }
    [data-slide="1"] .cover-title .l2 {
      display: block;
      margin-top: 4px;
      background: linear-gradient(90deg, #6EA8FF 0%, #B9D4FF 58%, #ffffff 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    [data-slide="1"] .paper-card {
      margin-top: 26px;
      max-width: 1420px;
      padding: 22px 28px;
      border-radius: 16px;
      border: 1px solid rgba(141, 183, 255, .32);
      background: linear-gradient(120deg, rgba(11, 106, 233, .18), rgba(255, 255, 255, .045));
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    [data-slide="1"] .paper-title {
      font-family: var(--sans);
      font-size: 28px;
      line-height: 1.3;
      font-weight: 700;
      color: #F2F6FF;
    }
    [data-slide="1"] .paper-authors {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 10px 22px;
      font-size: 20px;
      line-height: 1.35;
      color: #C9D5EE;
    }
    [data-slide="1"] .paper-authors b {
      color: #fff;
      font-weight: 600;
      letter-spacing: .01em;
    }
    [data-slide="1"] .paper-authors .affil { color: #8DB7FF; font-weight: 600; }
    [data-slide="1"] .paper-pill {
      margin-top: 18px;
      display: inline-flex;
      align-items: center;
      gap: 12px;
      align-self: flex-start;
      max-width: 1620px;
      padding: 12px 22px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, .28);
      background: rgba(255, 255, 255, .085);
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
      background: #2E8BFF;
      box-shadow: 0 0 0 4px rgba(11, 106, 233, .28);
      flex: 0 0 auto;
    }
    [data-slide="1"] .paper-pill em {
      font-family: var(--sans);
      font-style: normal;
      color: #fff;
      font-weight: 500;
      letter-spacing: .01em;
    }
    [data-slide="1"] .paper-pill .sep { color: rgba(255, 255, 255, .4); }
    [data-slide="1"] .paper-pill .venue { color: #8DB7FF; font-weight: 600; white-space: nowrap; }
    [data-slide="1"] .paper-pill .who { color: #C9D5EE; white-space: nowrap; }

    [data-slide="1"] .series-row {
      margin-top: auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      width: 100%;
    }
    [data-slide="1"] .series-card {
      position: relative;
      padding: 14px 18px 14px 20px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, .16);
      background: rgba(255, 255, 255, .045);
      display: flex;
      flex-direction: column;
      gap: 4px;
      overflow: hidden;
    }
    [data-slide="1"] .series-card::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: rgba(141, 183, 255, .38);
    }
    [data-slide="1"] .series-card.active {
      border-color: rgba(110, 168, 255, .62);
      background: linear-gradient(100deg, rgba(11, 106, 233, .26), rgba(11, 106, 233, .08));
      box-shadow: 0 8px 28px rgba(11, 106, 233, .18);
    }
    [data-slide="1"] .series-card.active::before { background: #6EA8FF; }
    [data-slide="1"] .series-card .sc-top {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 15px;
      font-weight: 600;
      color: #DCE8FF;
      letter-spacing: .02em;
    }
    [data-slide="1"] .series-card .sc-top .yr {
      font-family: var(--sans);
      font-size: 22px;
      font-weight: 700;
      color: #fff;
      line-height: 1;
    }
    [data-slide="1"] .series-card .sc-venue {
      font-size: 12.5px;
      color: #8DB7FF;
      font-weight: 600;
      letter-spacing: .04em;
      white-space: nowrap;
    }
    [data-slide="1"] .series-card .sc-desc {
      font-size: 13.5px;
      line-height: 1.35;
      color: rgba(220, 232, 255, .76);
    }
    [data-slide="1"] .series-card .here {
      position: absolute;
      right: 12px;
      top: 11px;
      padding: 3px 9px;
      border-radius: 999px;
      background: #2E8BFF;
      color: #fff;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: .08em;
    }

    /* DNA sequence ribbon — shared element */
    [data-slide="1"] .dna-ribbon {
      position: absolute;
      left: 110px;
      right: 110px;
      bottom: 72px;
      height: 88px;
      border-radius: 14px;
      border: 1px solid rgba(141, 183, 255, .30);
      background: linear-gradient(90deg, rgba(11, 106, 233, .20), rgba(11, 106, 233, .06) 60%, rgba(255, 255, 255, .025));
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
    [data-slide="1"] .dna-ribbon::before { left: 0; background: linear-gradient(90deg, #081027, transparent); }
    [data-slide="1"] .dna-ribbon::after { right: 0; background: linear-gradient(270deg, #081027, transparent); }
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
      font-size: 24px;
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
  `,
  html: `
    <div class="cover-bg" data-decor></div>
    <div class="cover-tint" data-decor></div>
    <div class="cover-grid" data-decor></div>

    <div class="cover-inner">
      <div class="cover-top">
        <div class="cover-kicker">JOURNAL CLUB · 论文信息</div>
        <div class="cover-meta">
          <b>2024611031 · 黄应辉</b><br>
          2026.12 · 生物医学大数据
        </div>
      </div>

      <h1 class="cover-title">
        Evo 1.5
        <span class="l2">三篇系列论文的中间一篇</span>
      </h1>

      <div class="paper-card" data-anim="rise" style="--d:.08s">
        <div class="paper-title">Semantic design of functional de novo genes from a genomic language model</div>
        <div class="paper-authors">
          <b>Merchant, King, Nguyen &amp; Hie</b>
          <span class="affil">Stanford University &amp; Arc Institute</span>
          <span>Nature 649, 749–758 (2026) · 2025-11-19 在线</span>
        </div>
      </div>

      <div class="paper-pill" data-shared-id="shared-paper-pill">
        <span class="dot"></span>
        <span><em>Semantic design of functional de novo genes from a genomic language model</em></span>
        <span class="sep">·</span>
        <span class="venue">Nature 649, 749–758 (2026)</span>
        <span class="sep">·</span>
        <span class="who">Merchant, King, Nguyen &amp; Hie · Stanford &amp; Arc Institute</span>
      </div>

      <div class="series-row">
        <div class="series-card" data-anim="rise" style="--d:.16s">
          <div class="sc-top"><span class="yr">2024</span><span>系列第一篇 · Evo 1.0</span></div>
          <div class="sc-venue">Science · 2024-11</div>
          <div class="sc-desc">Evo 1.5 的上一代底座</div>
        </div>
        <div class="series-card active" data-anim="rise" style="--d:.24s">
          <span class="here">本篇</span>
          <div class="sc-top"><span class="yr">2025</span><span>系列第二篇 · Evo 1.5</span></div>
          <div class="sc-venue">Nature · 2025-11 在线 / 2026-01 刊出</div>
          <div class="sc-desc">论文拆解的主角，位于三篇系列的中间</div>
        </div>
        <div class="series-card" data-anim="rise" style="--d:.32s">
          <div class="sc-top"><span class="yr">2026</span><span>系列第三篇 · Evo 2.0</span></div>
          <div class="sc-venue">Nature · 2026-03 在线 / 2026-04 刊出</div>
          <div class="sc-desc">Evo 1.5 之后的后续版本</div>
        </div>
      </div>
    </div>

    <div class="dna-ribbon" data-shared-id="shared-dna-ribbon" aria-label="DNA 碱基序列光带">
      <div class="dna-track">
        <span class="dna-seq"><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="g">G</i><i class="a">A</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="a">A</i><i class="g">G</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i></span>
        <span class="dna-seq"><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="g">G</i><i class="a">A</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i><i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="a">A</i><i class="g">G</i><i class="t">T</i><i class="a">A</i><i class="c">C</i><i class="t">T</i><i class="g">G</i><i class="a">A</i><i class="c">C</i><i class="g">G</i><i class="t">T</i><i class="c">C</i></span>
      </div>
    </div>
  `
});
