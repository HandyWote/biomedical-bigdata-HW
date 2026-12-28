/* ============================================================
   Slide 17 · 支线 · 我们的判断：混血溯源
   主要为了防过拟合自证，不等于超越进化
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
    id: 17,
    section: 'PART 02 · 支线 · 我们的判断：混血溯源',
    title: '混血溯源主要是一份防过拟合自证，不等于超越进化',
    steps: 0,
    css: `
      [data-slide="17"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F7F9FE 100%);
      }
      [data-slide="17"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="17"] .top-row {
        flex: 0 0 auto;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      [data-slide="17"] .topic-chip {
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
      [data-slide="17"] .topic-kicker {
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
      [data-slide="17"] .topic-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        letter-spacing: .01em;
      }
      [data-slide="17"] .topic-sub {
        padding-left: 12px;
        border-left: 1px solid #BCD4FB;
        font-size: 14px;
        font-weight: 600;
        color: var(--blue);
        line-height: 1;
      }
      [data-slide="17"] .top-note {
        font-size: 14px;
        line-height: 1.35;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="17"] .top-note b {
        color: var(--ink);
        font-weight: 600;
      }
      [data-slide="17"] .main-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, 1.28fr) minmax(0, .82fr);
        gap: 20px;
      }
      [data-slide="17"] .left-stack {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="17"] .chain-card {
        position: relative;
        flex: 1 1 auto;
        min-height: 0;
        padding: 16px 20px 15px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow: hidden;
      }
      [data-slide="17"] .card-head {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      [data-slide="17"] .layer-tag {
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
      [data-slide="17"] .card-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 22px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="17"] .layer-hint {
        margin-left: auto;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="17"] .layer-hint b { color: var(--blue); font-weight: 600; }
      [data-slide="17"] .chimera-chain {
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
      [data-slide="17"] .chain-seg {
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
      [data-slide="17"] .chain-seg::after {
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
      [data-slide="17"] .chain-seg:last-child::after { display: none; }
      [data-slide="17"] .chain-seg.c1 { background: linear-gradient(160deg, #0B6AE9, #358BFF); }
      [data-slide="17"] .chain-seg.c2 { background: linear-gradient(160deg, #0E8F9C, #22AEAF); }
      [data-slide="17"] .chain-seg.c3 { background: linear-gradient(160deg, #0E8F62, #37AB7E); }
      [data-slide="17"] .chain-seg.c4 { background: linear-gradient(160deg, #B86A05, #DB8C1F); }
      [data-slide="17"] .chain-seg.c5 { background: linear-gradient(160deg, #6F45C9, #9068E2); }
      [data-slide="17"] .chain-seg.c6 { background: linear-gradient(160deg, #BC3325, #D85749); }
      [data-slide="17"] .chain-seg.c7 { background: linear-gradient(160deg, #2F78D6, #5A9BF0); }
      [data-slide="17"] .chain-seg.c8 { background: linear-gradient(160deg, #0F8C86, #2FB8AE); }
      [data-slide="17"] .chain-seg.c9 { background: linear-gradient(160deg, #5C8F2E, #82B451); }
      [data-slide="17"] .chain-seg.c10 { background: linear-gradient(160deg, #C26A2E, #E08B4D); }
      [data-slide="17"] .chain-seg.c11 { background: linear-gradient(160deg, #5244AD, #7669CE); }
      [data-slide="17"] .chain-seg.c12 { background: linear-gradient(160deg, #A33B78, #C45E99); }
      [data-slide="17"] .seg-no {
        font-family: 'Inter', var(--sans);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: .03em;
        line-height: 1;
        opacity: .86;
        white-space: nowrap;
      }
      [data-slide="17"] .seg-aa {
        font-family: 'DejaVu Sans Mono', 'Consolas', monospace;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: .02em;
        line-height: 1;
        color: rgba(255, 255, 255, .96);
      }
      [data-slide="17"] .chain-cap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 11.5px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="17"] .chain-cap b { color: var(--blue); font-weight: 600; }
      [data-slide="17"] .facts-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      [data-slide="17"] .fact {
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
      [data-slide="17"] .fact .ico {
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
      [data-slide="17"] .fact b { color: var(--ink); font-weight: 600; }
      [data-slide="17"] .analogy-note {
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
      [data-slide="17"] .analogy-note .pill {
        flex: 0 0 auto;
        font-size: 12px;
      }
      [data-slide="17"] .analogy-note b { color: var(--ink); font-weight: 600; }
      [data-slide="17"] .checklist {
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
      [data-slide="17"] .check-title {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .09em;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="17"] .check-row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        font-size: 13px;
        line-height: 1.4;
        color: #35415C;
      }
      [data-slide="17"] .check-mark {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 22px;
        border-radius: 6px;
        background: var(--blue-soft);
        color: var(--blue);
        font-size: 11px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="17"] .check-row b { color: var(--ink); font-weight: 600; }
      [data-slide="17"] .conclusion-card {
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
      [data-slide="17"] .conclusion-card .tag {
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
      [data-slide="17"] .conclusion-card b { color: #FFD36A; font-weight: 600; }

      /* right column */
      [data-slide="17"] .side-col {
        position: relative;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="17"] .figure-card {
        position: relative;
        flex: 1 1 auto;
        min-height: 240px;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        background: #0F1A38;
      }
      [data-slide="17"] .figure-img {
        position: absolute;
        inset: 0;
        background-image: url('assets/images/p14-protein-chimera.jpg');
        background-size: cover;
        background-position: center;
        filter: saturate(.95) contrast(1.03);
      }
      [data-slide="17"] .figure-tint {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(15, 26, 56, .08) 0%, rgba(15, 26, 56, .04) 45%, rgba(15, 26, 56, .78) 100%);
      }
      [data-slide="17"] .figure-tag {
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
      [data-slide="17"] .figure-cap {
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
      [data-slide="17"] .figure-cap b { font-weight: 600; }
      [data-slide="17"] .figure-cap span {
        color: rgba(255, 255, 255, .72);
        font-size: 12px;
        white-space: nowrap;
      }
      [data-slide="17"] .physics-box {
        flex: 0 0 auto;
        padding: 14px 17px 15px;
        border-radius: 14px;
        border: 1.5px solid #EBC98E;
        background: linear-gradient(135deg, #FFF9EE, #FDF3E3);
        box-shadow: 0 8px 18px rgba(184, 106, 5, .08);
      }
      [data-slide="17"] .physics-kicker {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--amber);
        line-height: 1;
      }
      [data-slide="17"] .physics-text {
        margin-top: 8px;
        font-size: 18px;
        line-height: 1.5;
        font-weight: 600;
        color: #5A3A08;
      }
      [data-slide="17"] .physics-text b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        color: #9A5600;
      }
      [data-slide="17"] .physics-text .ok {
        color: var(--green);
        font-weight: 700;
        white-space: nowrap;
      }
      [data-slide="17"] .physics-sub {
        margin-top: 7px;
        font-size: 12.5px;
        line-height: 1.45;
        color: #7B5C2A;
      }
      [data-slide="17"] .stamp-card {
        flex: 0 0 auto;
        padding: 12px 16px;
        border-radius: 12px;
        border: 1.5px dashed #9AA6BA;
        background: #fff;
        text-align: center;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 20px;
        line-height: 1.3;
        color: var(--navy);
        transform: rotate(-1.2deg);
      }
      [data-slide="17"] .stamp-card span {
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
          <div class="eyebrow">支线 · PART 02 · 我们的判断：混血溯源</div>
          <h1 class="slide-title">混血溯源主要是一份<span class="hl">防过拟合自证</span>，不等于超越进化</h1>
          <div class="premise">
            Result 4 的 SynGenome 中含有 <b>chimeric proteins</b>，论文还专门查了生成蛋白的“祖籍”。我们的判断是：<b>这主要是在回应“是不是把天然基因背了一遍”</b>，而不是“AI 已经超越自然进化”。
          </div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip">
              <span class="topic-kicker">支线 · 我们的判断</span>
              <span class="topic-name">别过度神化</span>
              <span class="topic-sub">混血溯源 · 防过拟合自证</span>
            </div>
            <div class="top-note">
              论文事实：<b>片段拼自多个不同天然蛋白</b>；我们的判断：<b>核心目的是防背诵自证</b>。
            </div>
          </div>

          <div class="main-grid">
            <div class="left-stack">
              <div class="card chain-card">
                <div class="card-head">
                  <span class="layer-tag">Evo 生成蛋白</span>
                  <div class="card-title">多色片段拼接的“混血儿”</div>
                  <div class="layer-hint"><b>12 段</b>不同颜色代表不同来源片段</div>
                </div>

                <div class="chimera-chain" data-shared-id="shared-chimera-chain">
                  ${chainHtml}
                </div>
                <div class="chain-cap">
                  <span><b>成分嵌合性：</b>单个蛋白的不同片段分别对应多个天然蛋白</span>
                  <span>示意图 · 非具体序列计数</span>
                </div>

                <div class="facts-row">
                  <div class="fact">
                    <span class="ico">1</span>
                    <span>单个蛋白片段对应 <b>多个不同天然蛋白</b>，不是某一条天然基因的“改两个字母”。</span>
                  </div>
                  <div class="fact">
                    <span class="ico">2</span>
                    <span>底层写法更散、更随机：<b>打破天然密码子偏好</b>，部分片段在自然界找不到出处。</span>
                  </div>
                </div>

                <div class="analogy-note">
                  <span class="pill pill-blue">类比 LLM</span>
                  <span>LLM 造句是把旧词拆开重组；Evo 拼蛋白也是<b>跨家族片段重组</b>，本质不神秘。</span>
                </div>

                <div class="checklist">
                  <div class="check-title">防过拟合自证 · 三个被回答的问题</div>
                  <div class="check-row"><span class="check-mark">01</span><span><b>是不是原样背下某条天然基因？</b> 片段对应多个不同天然来源，非单条序列复制。</span></div>
                  <div class="check-row"><span class="check-mark">02</span><span><b>是不是只改了两个字母？</b> 排列更散、更随机，密码子偏好被打破，部分片段自然界找不到出处。</span></div>
                  <div class="check-row"><span class="check-mark">03</span><span><b>是不是超越进化？</b> 随机硬拼大概率会散架，它拼完能折叠干活只说明学到了跨家族重组语法。</span></div>
                </div>

                <div class="conclusion-card" style="margin-top:auto">
                  <span class="tag">核心目的</span>
                  <span>花大篇幅做“混血溯源”，最主要是交一份<b>防过拟合测试报告</b>，堵住“原样背数据库”的质疑。</span>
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
                <div class="physics-kicker">物理特写 · 为何难得</div>
                <div class="physics-text">
                  随机硬拼大概率会散架，它拼完还能<span class="ok">折叠干活 ✔</span>
                </div>
                <div class="physics-sub">
                  说明模型摸到了跨家族重组的底层语法；但也<b>仅此而已</b>，不必神化成“超越进化的智能”。
                </div>
              </div>

              <div class="stamp-card">
                防过拟合自证 ≠ 超越进化
                <span>判断：能拼能折叠，只证明语法学得不错</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
