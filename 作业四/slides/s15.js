/* ============================================================
   Slide 15 · 拆解 6【别过度神化】：拼出“十几个蛋白的混血儿”主要为自证没抄袭
   ============================================================ */
(() => {
  const SEGMENTS = [
    { aa: 'MKAV', fx: '-190px', fy: '-110px', fr: '-18deg' },
    { aa: 'LQST', fx: '-140px', fy: '105px', fr: '14deg' },
    { aa: 'VGEK', fx: '-95px', fy: '-135px', fr: '-12deg' },
    { aa: 'PTHR', fx: '-55px', fy: '125px', fr: '20deg' },
    { aa: 'DNFL', fx: '-20px', fy: '-95px', fr: '-8deg' },
    { aa: 'SYIM', fx: '20px', fy: '135px', fr: '16deg' },
    { aa: 'WQCG', fx: '55px', fy: '-125px', fr: '-15deg' },
    { aa: 'EDKR', fx: '95px', fy: '110px', fr: '12deg' },
    { aa: 'TVAL', fx: '135px', fy: '-105px', fr: '-20deg' },
    { aa: 'HNPY', fx: '160px', fy: '95px', fr: '18deg' },
    { aa: 'FISW', fx: '185px', fy: '-125px', fr: '-14deg' },
    { aa: 'CGTM', fx: '205px', fy: '110px', fr: '10deg' }
  ];
  const segmentsHtml = SEGMENTS.map((s, i) => (
    `<div class="chain-seg" style="--i:${i};--fx:${s.fx};--fy:${s.fy};--fr:${s.fr}">` +
      `<span class="seg-no">片段 ${String(i + 1).padStart(2, '0')}</span>` +
      `<span class="seg-aa">${s.aa}</span>` +
    `</div>`
  )).join('');

  DECK.define({
    id: 15,
    section: 'PART 02 · 拆解 6',
    title: '别过度神化：混血儿溯源主要是一份防过拟合测试报告',
    steps: 0,
    css: `
      [data-slide="15"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F7FAFE 100%);
      }
      [data-slide="15"] .slide-title .hl {
        color: var(--blue);
      }
      [data-slide="15"] .premise {
        border-left-color: var(--blue);
      }
      [data-slide="15"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="15"] .top-row {
        flex: 0 0 auto;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      [data-slide="15"] .topic-chip {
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
      [data-slide="15"] .topic-no {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 30px;
        border-radius: 8px;
        background: var(--blue);
        color: #fff;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 19px;
        line-height: 1;
      }
      [data-slide="15"] .topic-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        letter-spacing: .01em;
      }
      [data-slide="15"] .topic-sub {
        padding-left: 12px;
        border-left: 1px solid #BCD4FB;
        font-size: 14px;
        font-weight: 600;
        color: var(--blue);
        line-height: 1;
      }
      [data-slide="15"] .top-note {
        font-size: 14px;
        line-height: 1.35;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="15"] .top-note b {
        color: var(--ink);
        font-weight: 600;
      }
      [data-slide="15"] .cmp-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 458px;
        gap: 24px;
      }
      [data-slide="15"] .left-stack {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      [data-slide="15"] .layer-card {
        position: relative;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: #fff;
        box-shadow: var(--shadow-sm);
      }
      [data-slide="15"] .llm-card {
        flex: 0 0 auto;
        padding: 15px 22px 17px;
      }
      [data-slide="15"] .layer-head {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      [data-slide="15"] .layer-tag {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        padding: 5px 10px;
        border-radius: 7px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .05em;
        line-height: 1;
      }
      [data-slide="15"] .llm-tag {
        background: var(--soft);
        color: var(--gray);
        border: 1px solid var(--line);
      }
      [data-slide="15"] .evo-tag {
        background: var(--blue-soft);
        color: var(--blue);
        border: 1px solid var(--blue-line);
      }
      [data-slide="15"] .layer-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 21px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="15"] .prop-pill {
        margin-left: auto;
        flex: 0 0 auto;
        padding: 5px 11px;
        border-radius: 999px;
        background: var(--blue-soft);
        border: 1px solid var(--blue-line);
        color: var(--blue);
        font-size: 13px;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="15"] .llm-flow {
        margin-top: 14px;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      [data-slide="15"] .word-block {
        flex: 0 0 auto;
        padding: 9px 12px;
        border-radius: 10px;
        border: 1.5px solid var(--line);
        background: var(--soft);
        font-family: 'Inter', var(--sans);
        font-size: 15px;
        font-weight: 600;
        color: var(--ink);
        line-height: 1.25;
        white-space: nowrap;
      }
      [data-slide="15"] .word-block.wa {
        background: #F2F7FF;
        border-color: #C9DBFC;
        color: #1B4F9E;
      }
      [data-slide="15"] .word-block.wb {
        background: #F0FBFA;
        border-color: #CBE7E3;
        color: #0B6D77;
      }
      [data-slide="15"] .word-block.wc {
        background: #FFF9EE;
        border-color: #F0D4A8;
        color: #8A5200;
      }
      [data-slide="15"] .plus {
        flex: 0 0 auto;
        font-family: 'Inter', var(--sans);
        font-size: 17px;
        font-weight: 600;
        color: var(--gray-2);
      }
      [data-slide="15"] .llm-arrow {
        flex: 0 0 auto;
        padding: 0 2px;
        font-family: 'Inter', var(--sans);
        font-size: 19px;
        font-weight: 700;
        color: var(--blue);
      }
      [data-slide="15"] .result-block {
        flex: 1 1 auto;
        min-width: 0;
        padding: 9px 14px;
        border-radius: 10px;
        background: linear-gradient(135deg, #0F1A38, #1B2B74);
        color: #fff;
        font-size: 15px;
        font-weight: 600;
        line-height: 1.25;
        white-space: nowrap;
      }
      [data-slide="15"] .result-block small {
        display: block;
        margin-top: 3px;
        font-size: 11px;
        font-weight: 400;
        color: #9DB9FF;
        letter-spacing: .02em;
      }
      [data-slide="15"] .evo-card {
        flex: 1 1 auto;
        min-height: 0;
        padding: 15px 22px 16px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="15"] .layer-hint {
        margin-left: auto;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="15"] .layer-hint b {
        color: var(--blue);
        font-weight: 600;
      }
      [data-slide="15"] .chimera-chain {
        position: relative;
        flex: 1 1 auto;
        min-height: 132px;
        max-height: 290px;
        margin-top: 14px;
        padding: 13px;
        display: flex;
        align-items: stretch;
        gap: 4px;
        border-radius: 14px;
        border: 1.5px solid var(--blue-line);
        background: linear-gradient(180deg, #F7FAFF, #EDF3FE);
        box-shadow: inset 0 1px 0 #fff;
      }
      [data-slide="15"] .chain-seg {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        border-radius: 9px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: #fff;
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .14), 0 3px 8px rgba(15, 26, 56, .12);
        overflow: hidden;
      }
      [data-slide="15"] .chain-seg::after {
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
      [data-slide="15"] .chain-seg:last-child::after {
        display: none;
      }
      [data-slide="15"] .chain-seg:nth-child(1) { background: linear-gradient(160deg, #0B6AE9, #358BFF); }
      [data-slide="15"] .chain-seg:nth-child(2) { background: linear-gradient(160deg, #0E8F9C, #22AEAF); }
      [data-slide="15"] .chain-seg:nth-child(3) { background: linear-gradient(160deg, #0E8F62, #37AB7E); }
      [data-slide="15"] .chain-seg:nth-child(4) { background: linear-gradient(160deg, #B86A05, #DB8C1F); }
      [data-slide="15"] .chain-seg:nth-child(5) { background: linear-gradient(160deg, #6F45C9, #9068E2); }
      [data-slide="15"] .chain-seg:nth-child(6) { background: linear-gradient(160deg, #BC3325, #D85749); }
      [data-slide="15"] .chain-seg:nth-child(7) { background: linear-gradient(160deg, #2F78D6, #5A9BF0); }
      [data-slide="15"] .chain-seg:nth-child(8) { background: linear-gradient(160deg, #0F8C86, #2FB8AE); }
      [data-slide="15"] .chain-seg:nth-child(9) { background: linear-gradient(160deg, #5C8F2E, #82B451); }
      [data-slide="15"] .chain-seg:nth-child(10) { background: linear-gradient(160deg, #C26A2E, #E08B4D); }
      [data-slide="15"] .chain-seg:nth-child(11) { background: linear-gradient(160deg, #5244AD, #7669CE); }
      [data-slide="15"] .chain-seg:nth-child(12) { background: linear-gradient(160deg, #A33B78, #C45E99); }
      [data-slide="15"].is-active .chain-seg {
        animation: s13-assemble .62s cubic-bezier(.2, .85, .25, 1.1) both;
        animation-delay: calc(260ms + var(--i, 0) * 95ms);
      }
      [data-slide="15"] .seg-no {
        font-family: 'Inter', var(--sans);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: .03em;
        line-height: 1;
        opacity: .86;
        white-space: nowrap;
      }
      [data-slide="15"] .seg-aa {
        font-family: 'DejaVu Sans Mono', 'Consolas', monospace;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: .02em;
        line-height: 1;
        color: rgba(255, 255, 255, .96);
      }
      [data-slide="15"] .evo-facts {
        flex: 0 0 auto;
        margin-top: 14px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      [data-slide="15"] .fact {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 58px;
        padding: 10px 13px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 14px;
        line-height: 1.4;
        color: #35415C;
      }
      [data-slide="15"] .fact .ico {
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
        font-size: 15px;
        font-weight: 700;
      }
      [data-slide="15"] .fact b {
        color: var(--ink);
        font-weight: 600;
      }
      [data-slide="15"] .evo-note {
        flex: 0 0 auto;
        margin-top: 12px;
        display: flex;
        align-items: center;
        gap: 9px;
        font-size: 14px;
        line-height: 1.4;
        color: var(--gray);
      }
      [data-slide="15"] .evo-note .pill {
        flex: 0 0 auto;
        font-size: 13px;
      }
      [data-slide="15"] .evo-conclusion {
        flex: 0 0 auto;
        margin-top: auto;
        padding: 12px 16px;
        border-radius: 10px;
        background: linear-gradient(90deg, #0F1A38, #1B2B74);
        color: #fff;
        font-size: 15px;
        line-height: 1.45;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="15"] .evo-conclusion .tag {
        flex: 0 0 auto;
        padding: 4px 9px;
        border-radius: 6px;
        background: rgba(141, 183, 255, .22);
        border: 1px solid rgba(141, 183, 255, .4);
        color: #9DC2FF;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="15"] .evo-conclusion b {
        color: #FFD36A;
        font-weight: 600;
      }
      [data-slide="15"] .side-col {
        position: relative;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="15"] .figure-card {
        position: relative;
        flex: 1 1 auto;
        min-height: 240px;
        border-radius: 16px;
        overflow: hidden;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        background: #0F1A38;
      }
      [data-slide="15"] .figure-img {
        position: absolute;
        inset: 0;
        background-image: url('assets/images/p14-protein-chimera.jpg');
        background-size: cover;
        background-position: center;
        filter: saturate(.95) contrast(1.03);
      }
      [data-slide="15"] .figure-tint {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(15, 26, 56, .08) 0%, rgba(15, 26, 56, .04) 45%, rgba(15, 26, 56, .78) 100%);
      }
      [data-slide="15"] .figure-tag {
        position: absolute;
        left: 14px;
        top: 14px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(255, 255, 255, .18);
        border: 1px solid rgba(255, 255, 255, .36);
        backdrop-filter: blur(4px);
        color: #fff;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1.2;
      }
      [data-slide="15"] .figure-cap {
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
      [data-slide="15"] .figure-cap b {
        font-weight: 600;
      }
      [data-slide="15"] .figure-cap span {
        color: rgba(255, 255, 255, .72);
        font-size: 12px;
        white-space: nowrap;
      }
      [data-slide="15"] .physics-box {
        flex: 0 0 auto;
        padding: 15px 18px 16px;
        border-radius: 14px;
        border: 1.5px solid #EBC98E;
        background: linear-gradient(135deg, #FFF9EE, #FDF3E3);
        box-shadow: 0 8px 18px rgba(184, 106, 5, .08);
      }
      [data-slide="15"] .physics-kicker {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--amber);
        line-height: 1;
      }
      [data-slide="15"] .physics-text {
        margin-top: 9px;
        font-size: 19px;
        line-height: 1.5;
        font-weight: 600;
        color: #5A3A08;
      }
      [data-slide="15"] .physics-text b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        color: #9A5600;
      }
      [data-slide="15"] .physics-text .ok {
        color: var(--green);
        font-weight: 700;
        white-space: nowrap;
      }
      [data-slide="15"] .stamp {
        position: absolute;
        right: 10px;
        bottom: 148px;
        z-index: 5;
        padding: 10px 18px 11px;
        border: 4px double rgba(18, 26, 93, .78);
        border-radius: 10px;
        background: rgba(255, 255, 255, .80);
        color: rgba(18, 26, 93, .88);
        font-family: var(--serif);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.25;
        letter-spacing: .02em;
        text-align: center;
        white-space: nowrap;
        transform: rotate(-5deg);
        opacity: .86;
        box-shadow: 0 4px 14px rgba(15, 26, 56, .14);
        backdrop-filter: blur(2px);
        pointer-events: none;
      }
      [data-slide="15"].is-active .stamp {
        animation: s13-stamp .6s cubic-bezier(.2, .85, .25, 1.15) 2.05s both;
      }
      @keyframes s13-assemble {
        0% {
          opacity: 0;
          transform: translate(var(--fx, 0px), var(--fy, 0px)) rotate(var(--fr, 0deg)) scale(.82);
        }
        65% {
          opacity: 1;
          transform: translate(0, 0) rotate(0deg) scale(1.05);
        }
        100% {
          opacity: 1;
          transform: translate(0, 0) rotate(0deg) scale(1);
        }
      }
      @keyframes s13-stamp {
        0% { opacity: 0; transform: scale(2.2) rotate(-12deg); }
        70% { opacity: .94; transform: scale(.96) rotate(-5deg); }
        100% { opacity: .86; transform: scale(1) rotate(-5deg); }
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 02 · 拆解 6 · 别过度神化</div>
          <h1 class="slide-title">拼出“十几个蛋白的混血儿”，主要只是为了<span class="hl">自证没抄袭</span></h1>
          <div class="premise">
            拆解 3 说 Evo 一路从 8K 扩容到 1M Token —— <b>那 AI 造出来的东西，是不是把天然基因背了一遍、改两个字母交差？</b>团队去查“祖籍”：片段拼自 <b>10+ 天然蛋白</b>，连密码子偏好都打破了。
          </div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip" data-shared-id="shared-topic-6">
              <span class="topic-no">06</span>
              <span class="topic-name">别过度神化</span>
              <span class="topic-sub">混血溯源 · 防过拟合自证</span>
            </div>
            <div class="top-note">
              回应质疑：<b>“AI 是不是把天然基因背了一遍、改两个字母交差？”</b>
            </div>
          </div>

          <div class="cmp-grid">
            <div class="left-stack">
              <div class="layer-card llm-card">
                <div class="layer-head">
                  <span class="layer-tag llm-tag">上层 · 类比</span>
                  <div class="layer-title">LLM 文本造句</div>
                  <span class="prop-pill">性质：防背诵 / 防过拟合检查</span>
                </div>
                <div class="llm-flow">
                  <span class="word-block wa" data-anim="pop" style="--d:.08s">[原子词汇 A]</span>
                  <span class="plus">+</span>
                  <span class="word-block wb" data-anim="pop" style="--d:.16s">[词汇 B]</span>
                  <span class="plus">+</span>
                  <span class="word-block wc" data-anim="pop" style="--d:.24s">[词汇 C]</span>
                  <span class="llm-arrow" data-anim="fade" style="--d:.34s">→</span>
                  <span class="result-block" data-anim="pop" style="--d:.42s">
                    地球没出现过的新句子
                    <small>拆解旧词、再重新拼接，本就是 LLM 的底层常态</small>
                  </span>
                </div>
              </div>

              <div class="layer-card evo-card">
                <div class="layer-head">
                  <span class="layer-tag evo-tag">下层 · Evo 蛋白</span>
                  <div class="layer-title">多色蛋白片段拼接</div>
                  <span class="layer-hint"><b>12 段</b>不同颜色的天然蛋白片段 → 拼成完整蛋白链</span>
                </div>

                <div class="chimera-chain" data-shared-id="shared-kpi-chimera">
                  ${segmentsHtml}
                </div>

                <div class="evo-facts">
                  <div class="fact">
                    <span class="ico">1</span>
                    <span>单个蛋白的不同片段分别拼自 <b>10+ 种天然蛋白</b>（成分嵌合性）</span>
                  </div>
                  <div class="fact">
                    <span class="ico">2</span>
                    <span>排列更散、信息更随机：<b>打破常规密码子偏好</b>，有的片段在自然界找不到出处</span>
                  </div>
                </div>

                <div class="evo-note">
                  <span class="pill pill-blue">目的</span>
                  <span>论文花大篇幅做“混血溯源”，核心是交一份防过拟合测试报告，堵住“原样背数据库”的质疑。</span>
                </div>

                <div class="evo-conclusion">
                  <span class="tag">对照本质</span>
                  <span>LLM 造句是把旧词拆开重组；Evo 拼蛋白也是跨家族片段重组，只是它<b>拼完还能在细胞里折叠干活</b>。</span>
                </div>
              </div>
            </div>

            <div class="side-col">
              <div class="figure-card">
                <div class="figure-img" data-decor></div>
                <div class="figure-tint" data-decor></div>
                <div class="figure-tag">蛋白质结构示意</div>
                <div class="figure-cap">
                  <b>多色片段拼合后的蛋白</b>
                  <span>图源：Wikimedia Commons</span>
                </div>
              </div>

              <div class="physics-box">
                <div class="physics-kicker">物理特写 · 为何难得</div>
                <div class="physics-text">
                  随机拼 <b>99.9%</b> 会散架，它拼完还能<span class="ok">折叠干活 ✔</span>
                </div>
              </div>

              <div class="stamp">防过拟合自证 ≠ 超越进化的智能</div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
