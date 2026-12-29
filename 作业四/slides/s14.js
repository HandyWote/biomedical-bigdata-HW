/* ============================================================
   Slide 14 · 支线 · 我们的判断：片段比对与照抄质疑
   能排除整段照抄，不足以排除所有照抄
   ============================================================ */
(() => {
  const SEGMENTS = [
    { aa: 'MKAV', c: 1 }, { aa: 'LQST', c: 2 }, { aa: 'VGEK', c: 3 }, { aa: 'PTHR', c: 4 },
    { aa: 'DNFL', c: 5 }, { aa: 'SYIM', c: 6 }, { aa: 'WQCG', c: 7 }, { aa: 'EDKR', c: 8 },
    { aa: 'TVAL', c: 9 }, { aa: 'HNPY', c: 10 }, { aa: 'FISW', c: 11 }, { aa: 'CGTM', c: 12 }
  ];
  const chainHtml = SEGMENTS.map((s, i) =>
    `<div class="chain-seg c${s.c}" style="--i:${i}">` +
      `<span class="seg-no">片段 ${String(i + 1).padStart(2, '0')}</span>` +
      `<span class="seg-aa">${s.aa}</span>` +
    `</div>`
  ).join('');

  DECK.define({
    id: 14,
    section: '支线 · 我们的判断 · 片段比对与照抄质疑',
    title: '片段比对能提供新颖性证据，但不足以排除所有照抄',
    steps: 0,
    css: `
      [data-slide="14"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F7F9FE 100%);
      }
      [data-slide="14"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="14"] .top-row {
        flex: 0 0 auto;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      [data-slide="14"] .topic-chip {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        height: 46px;
        padding: 0 18px 0 9px;
        border-radius: 12px;
        border: 1.5px solid #C9DBFC;
        background: linear-gradient(90deg, #EAF1FE, #F7FAFF);
        color: var(--ink);
        box-shadow: var(--shadow-sm);
        white-space: nowrap;
      }
      [data-slide="14"] .topic-kicker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 10px;
        border-radius: 8px;
        background: var(--blue);
        color: #fff;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1;
      }
      [data-slide="14"] .topic-name {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        letter-spacing: .01em;
      }
      [data-slide="14"] .topic-sub {
        padding-left: 12px;
        border-left: 1px solid #BCD4FB;
        font-size: 14px;
        font-weight: 600;
        color: var(--blue);
        line-height: 1;
      }
      [data-slide="14"] .top-note {
        font-size: 14px;
        line-height: 1.35;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="14"] .top-note b {
        color: var(--ink);
        font-weight: 600;
      }
      [data-slide="14"] .main-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, 1.28fr) minmax(0, .82fr);
        gap: 20px;
      }
      [data-slide="14"] .left-stack {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="14"] .chain-card {
        position: relative;
        flex: 1 1 auto;
        min-height: 0;
        padding: 16px 20px 15px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow: hidden;
      }
      [data-slide="14"] .card-head {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      [data-slide="14"] .layer-tag {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        padding: 5px 10px;
        border-radius: 7px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .05em;
        line-height: 1;
        background: var(--blue-soft);
        color: var(--blue);
        border: 1px solid var(--blue-line);
      }
      [data-slide="14"] .card-title {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 22px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="14"] .layer-hint {
        margin-left: auto;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="14"] .layer-hint b { color: var(--blue); font-weight: 600; }
      [data-slide="14"] .chimera-chain {
        position: relative;
        flex: 0 0 164px;
        padding: 12px;
        display: flex;
        align-items: stretch;
        gap: 4px;
        border-radius: 14px;
        border: 1.5px solid var(--blue-line);
        background: linear-gradient(180deg, #F7FAFF, #EDF3FE);
        box-shadow: inset 0 1px 0 #fff;
      }
      [data-slide="14"] .chain-seg {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        border-radius: 9px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        color: #fff;
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .14), 0 3px 8px rgba(15, 26, 56, .12);
        overflow: hidden;
      }
      [data-slide="14"] .chain-seg::after {
        content: '';
        position: absolute;
        right: -1px;
        top: 50%;
        width: 7px;
        height: 14px;
        margin-top: -7px;
        border-radius: 7px 0 0 7px;
        background: #F4F8FF;
        opacity: .9;
      }
      [data-slide="14"] .chain-seg:last-child::after { display: none; }
      [data-slide="14"] .chain-seg.c1 { background: linear-gradient(160deg, #0B6AE9, #358BFF); }
      [data-slide="14"] .chain-seg.c2 { background: linear-gradient(160deg, #0E8F9C, #22AEAF); }
      [data-slide="14"] .chain-seg.c3 { background: linear-gradient(160deg, #0E8F62, #37AB7E); }
      [data-slide="14"] .chain-seg.c4 { background: linear-gradient(160deg, #B86A05, #DB8C1F); }
      [data-slide="14"] .chain-seg.c5 { background: linear-gradient(160deg, #6F45C9, #9068E2); }
      [data-slide="14"] .chain-seg.c6 { background: linear-gradient(160deg, #BC3325, #D85749); }
      [data-slide="14"] .chain-seg.c7 { background: linear-gradient(160deg, #2F78D6, #5A9BF0); }
      [data-slide="14"] .chain-seg.c8 { background: linear-gradient(160deg, #0F8C86, #2FB8AE); }
      [data-slide="14"] .chain-seg.c9 { background: linear-gradient(160deg, #5C8F2E, #82B451); }
      [data-slide="14"] .chain-seg.c10 { background: linear-gradient(160deg, #C26A2E, #E08B4D); }
      [data-slide="14"] .chain-seg.c11 { background: linear-gradient(160deg, #5244AD, #7669CE); }
      [data-slide="14"] .chain-seg.c12 { background: linear-gradient(160deg, #A33B78, #C45E99); }
      [data-slide="14"] .seg-no {
        font-family: 'Inter', var(--sans);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: .03em;
        line-height: 1;
        opacity: .86;
        white-space: nowrap;
      }
      [data-slide="14"] .seg-aa {
        font-family: 'DejaVu Sans Mono', 'Consolas', monospace;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: .02em;
        line-height: 1;
        color: rgba(255, 255, 255, .96);
      }
      [data-slide="14"] .chain-cap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 11.5px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="14"] .chain-cap b { color: var(--blue); font-weight: 600; }
      [data-slide="14"] .facts-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      [data-slide="14"] .fact {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 62px;
        padding: 10px 13px;
        border-radius: 11px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 13px;
        line-height: 1.4;
        color: #35415C;
      }
      [data-slide="14"] .fact .ico {
        flex: 0 0 auto;
        width: 30px;
        height: 30px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fff;
        border: 1px solid var(--line);
        color: var(--blue);
        font-size: 14px;
        font-weight: 700;
      }
      [data-slide="14"] .fact b { color: var(--ink); font-weight: 600; }
      [data-slide="14"] .analogy-note {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 13px;
        border-radius: 10px;
        background: var(--blue-soft);
        border: 1px solid var(--blue-line);
        font-size: 13px;
        line-height: 1.4;
        color: #2B3856;
      }
      [data-slide="14"] .analogy-note .pill {
        flex: 0 0 auto;
        font-size: 12px;
      }
      [data-slide="14"] .analogy-note b { color: var(--ink); font-weight: 600; }
      [data-slide="14"] .checklist {
        flex: 1 1 auto;
        min-height: 0;
        padding: 11px 14px;
        border-radius: 11px;
        border: 1px solid var(--line);
        background: #fff;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        gap: 7px;
      }
      [data-slide="14"] .check-title {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .09em;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="14"] .check-row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        font-size: 13px;
        line-height: 1.4;
        color: #35415C;
      }
      [data-slide="14"] .check-mark {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 38px;
        height: 22px;
        padding: 0 5px;
        border-radius: 6px;
        background: var(--blue-soft);
        color: var(--blue);
        font-size: 11px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="14"] .check-row b { color: var(--ink); font-weight: 600; }
      [data-slide="14"] .conclusion-card {
        flex: 0 0 auto;
        padding: 13px 16px;
        border-radius: 12px;
        background: linear-gradient(90deg, #0F1A38, #1B2B74);
        color: #fff;
        font-size: 14px;
        line-height: 1.45;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="14"] .conclusion-card .tag {
        flex: 0 0 auto;
        padding: 4px 9px;
        border-radius: 6px;
        background: rgba(141, 183, 255, .22);
        border: 1px solid rgba(141, 183, 255, .4);
        color: #9DC2FF;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="14"] .conclusion-card b { color: #FFD36A; font-weight: 600; }

      /* right column */
      [data-slide="14"] .side-col {
        position: relative;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="14"] .figure-card {
        position: relative;
        flex: 1 1 auto;
        min-height: 240px;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        background: #0F1A38;
      }
      [data-slide="14"] .figure-img {
        position: absolute;
        inset: 0;
        background-image: url('assets/images/p14-protein-chimera.jpg');
        background-size: cover;
        background-position: center;
        filter: saturate(.95) contrast(1.03);
      }
      [data-slide="14"] .figure-tint {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(15, 26, 56, .08) 0%, rgba(15, 26, 56, .04) 45%, rgba(15, 26, 56, .78) 100%);
      }
      [data-slide="14"] .figure-tag {
        position: absolute;
        left: 14px;
        top: 14px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(255, 255, 255, .18);
        border: 1px solid rgba(255, 255, 255, .36);
        color: #fff;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1.2;
      }
      [data-slide="14"] .figure-cap {
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 12px;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 10px;
        color: #fff;
        font-size: 13px;
        line-height: 1.35;
      }
      [data-slide="14"] .figure-cap b { font-weight: 600; }
      [data-slide="14"] .figure-cap span {
        color: rgba(255, 255, 255, .72);
        font-size: 12px;
        white-space: nowrap;
      }
      [data-slide="14"] .physics-box {
        flex: 0 0 auto;
        padding: 14px 17px 15px;
        border-radius: 14px;
        border: 1.5px solid #EBC98E;
        background: linear-gradient(135deg, #FFF9EE, #FDF3E3);
        box-shadow: 0 8px 18px rgba(184, 106, 5, .08);
      }
      [data-slide="14"] .physics-kicker {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--amber);
        line-height: 1;
      }
      [data-slide="14"] .physics-text {
        margin-top: 8px;
        font-size: 18px;
        line-height: 1.5;
        font-weight: 600;
        color: #5A3A08;
      }
      [data-slide="14"] .physics-text b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        color: #9A5600;
      }
      [data-slide="14"] .physics-text .ok {
        color: var(--green);
        font-weight: 700;
        white-space: nowrap;
      }
      [data-slide="14"] .physics-sub {
        margin-top: 7px;
        font-size: 12.5px;
        line-height: 1.45;
        color: #7B5C2A;
      }
      [data-slide="14"] .stamp-card {
        flex: 0 0 auto;
        padding: 12px 16px;
        border-radius: 12px;
        border: 1.5px dashed #9AA6BA;
        background: #fff;
        text-align: center;
        font-family: var(--sans);
        font-weight: 700;
        font-size: 20px;
        line-height: 1.3;
        color: var(--navy);
        transform: rotate(-1.2deg);
      }
      [data-slide="14"] .stamp-card span {
        display: block;
        margin-top: 3px;
        font-family: var(--sans);
        font-weight: 400;
        font-size: 12px;
        color: var(--gray);
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 我们的判断 · 片段比对与照抄质疑</div>
          <h1 class="slide-title">片段比对能提供新颖性证据，但<span class="hl">不足以排除所有照抄</span></h1>
          <div class="premise">
            <b>论文事实：</b>SynGenome 中生成蛋白含 chimeric proteins，单个蛋白的不同片段可对应多个天然蛋白。<b>我们的判断：</b>这能反驳“整条天然基因原样复制”，但不能单凭片段比对证明与训练数据无关，更不能证明超越进化。
          </div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip">
              <span class="topic-kicker">支线 · 我们的判断</span>
              <span class="topic-name">别把片段比对当铁证</span>
              <span class="topic-sub">能排除什么 · 不能排除什么</span>
            </div>
            <div class="top-note">
              论文事实：<b>片段对应多个天然蛋白</b>；我们的判断：<b>不足以排除所有照抄</b>。
            </div>
          </div>

          <div class="main-grid">
            <div class="left-stack">
              <div class="card chain-card">
                <div class="card-head">
                  <span class="layer-tag">论文观察</span>
                  <div class="card-title">多色片段拼接的“混血”示意</div>
                  <div class="layer-hint"><b>12 段示意</b> · 颜色代表不同来源片段</div>
                </div>

                <div class="chimera-chain" data-shared-id="shared-chimera-chain">
                  ${chainHtml}
                </div>
                <div class="chain-cap">
                  <span><b>论文报告：</b>单个生成蛋白的不同片段可对应多个天然蛋白</span>
                  <span>示意图 · 非具体序列计数</span>
                </div>

                <div class="facts-row">
                  <div class="fact">
                    <span class="ico">1</span>
                    <span>观察：单个蛋白的片段来源分散在<b>多个天然蛋白</b>，不是某条天然序列的连续整段拷贝。</span>
                  </div>
                  <div class="fact">
                    <span class="ico">2</span>
                    <span>观察：论文报告部分片段在比对中<b>找不到天然近源匹配</b>；但这依赖所用比对库与阈值。</span>
                  </div>
                </div>

                <div class="analogy-note">
                  <span class="pill pill-blue">判断边界</span>
                  <span>片段多源只能说明<b>不是整段照抄</b>；不能自动推出功能全新或机制全新。</span>
                </div>

                <div class="checklist">
                  <div class="check-title">片段比对 · 能说明什么、不能说明什么</div>
                  <div class="check-row"><span class="check-mark">能</span><span><b>能说明：</b>不是单条天然基因的连续整段复制；片段来源可分散在多个天然蛋白。</span></div>
                  <div class="check-row"><span class="check-mark">不能</span><span><b>不能排除：</b>片段级重组可能来自训练数据；也不能排除模型记住局部序列或 motif。</span></div>
                  <div class="check-row"><span class="check-mark">不能</span><span><b>不能证明：</b>功能是全新的、性能优于天然，或已经“超越进化”。</span></div>
                </div>

                <div class="conclusion-card" style="margin-top:auto">
                  <span class="tag">判断</span>
                  <span>片段比对是“非整段照抄”的证据之一；要<b>排除所有照抄</b>，还需要更严格的训练集去污染与独立功能证据。</span>
                </div>
              </div>
            </div>

            <div class="side-col">
              <div class="figure-card">
                <div class="figure-img"></div>
                <div class="figure-tint"></div>
                <div class="figure-tag">蛋白质结构示意</div>
                <div class="figure-cap">
                  <b>多色片段拼合后的蛋白</b>
                  <span>图源：Wikimedia Commons</span>
                </div>
              </div>

              <div class="physics-box">
                <div class="physics-kicker">判断边界 · 别过度外推</div>
                <div class="physics-text">
                  片段多源 ≠ <span class="ok">排除所有照抄</span>
                </div>
                <div class="physics-sub">
                  片段比对能回答“是不是单条连续复制”；<b>不能回答</b>“是否与训练数据无关、功能是否更强、是否超越进化”。
                </div>
              </div>

              <div class="stamp-card">
                能排除整段照抄 ≠ 排除全部照抄
                <span>判断：片段比对只是证据之一，不是终点</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
