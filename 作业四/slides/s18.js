/* ============================================================
   Slide 18 · 拆解 7【行业真相】：卡死行业的是没有“生物编译器”
   ============================================================ */
(() => {
  const X_ICON = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"><path d="M9 9 L23 23 M23 9 L9 23"/></svg>`;

  DECK.define({
    id: 18,
    section: 'PART 02 · 拆解 7',
    title: '为什么不直接拿 GPT 训？卡死行业的是没有“生物编译器”',
    steps: 0,
    css: `
      [data-slide="18"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
      }
      [data-slide="18"] .slide-title .hl-red { color: var(--red); }
      [data-slide="18"] .premise { border-left-color: var(--red); background: #FDF4F2; color: #4B3532; }
      [data-slide="18"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }

      /* ---------- top row ---------- */
      [data-slide="18"] .top-row {
        flex: 0 0 auto;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      [data-slide="18"] .topic-chip {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        height: 46px;
        padding: 0 18px 0 9px;
        border-radius: 12px;
        border: 1.5px solid #F0C4BD;
        background: linear-gradient(90deg, #FBEBE8, #FFF8F6);
        color: var(--ink);
        box-shadow: var(--shadow-sm);
        white-space: nowrap;
      }
      [data-slide="18"] .topic-no {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 30px;
        border-radius: 8px;
        background: var(--red);
        color: #fff;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 19px;
        line-height: 1;
      }
      [data-slide="18"] .topic-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        letter-spacing: .01em;
      }
      [data-slide="18"] .topic-sub {
        padding-left: 12px;
        border-left: 1px solid #EFC3BC;
        font-size: 14px;
        font-weight: 600;
        color: var(--red);
        line-height: 1;
      }
      [data-slide="18"] .top-note {
        font-size: 14px;
        line-height: 1.35;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="18"] .top-note b { color: var(--ink); font-weight: 600; }

      /* ---------- main grid ---------- */
      [data-slide="18"] .main-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, .96fr) minmax(0, 1.04fr);
        grid-template-rows: minmax(0, 1fr) 258px;
        gap: 14px 18px;
      }
      [data-slide="18"] .p-card {
        position: relative;
        min-width: 0;
        min-height: 0;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: #fff;
        box-shadow: var(--shadow-sm);
        padding: 16px 20px 16px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="18"] .p-head {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
        height: 30px;
      }
      [data-slide="18"] .p-kicker {
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 10px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .08em;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="18"] .p-kicker.red { background: var(--red-soft); color: var(--red); }
      [data-slide="18"] .p-kicker.blue { background: var(--blue-soft); color: var(--blue); }
      [data-slide="18"] .p-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 23px;
        line-height: 1;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="18"] .p-head .pill { margin-left: auto; font-size: 13px; padding: 5px 11px; }

      /* ---------- left: two red-X walls ---------- */
      [data-slide="18"] .walls {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-slide="18"] .wall {
        flex: 1 1 0;
        min-height: 0;
        display: flex;
        gap: 14px;
        padding: 13px 16px;
        border-radius: 13px;
        border: 1.5px solid #F3C9C3;
        background: linear-gradient(135deg, #FFF8F7 0%, #FDF0ED 100%);
        overflow: hidden;
      }
      [data-slide="18"] .wall-x {
        flex: 0 0 52px;
        width: 52px;
        height: 52px;
        border-radius: 14px;
        background: linear-gradient(145deg, #D9482F, #B02A1D);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 7px 16px rgba(188, 51, 37, .28);
      }
      [data-slide="18"] .wall-x svg { width: 27px; height: 27px; display: block; }
      [data-slide="18"] .wall-body {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      [data-slide="18"] .wall-title {
        font-size: 21px;
        font-weight: 700;
        line-height: 1.2;
        color: var(--ink);
        display: flex;
        align-items: center;
        gap: 7px;
        white-space: nowrap;
      }
      [data-slide="18"] .wl-no {
        color: var(--red);
        font-family: var(--serif);
        font-size: 22px;
        font-weight: 700;
      }
      [data-slide="18"] .demo-row {
        display: flex;
        align-items: center;
        gap: 9px;
        min-height: 40px;
      }
      [data-slide="18"] .demo-box {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 40px;
        padding: 0 10px;
        border-radius: 9px;
        background: #fff;
        border: 1px solid #EFD2CD;
        min-width: 0;
      }
      [data-slide="18"] .demo-k {
        font-size: 12px;
        font-weight: 600;
        color: #8A4A40;
        white-space: nowrap;
      }
      [data-slide="18"] .tok-list { display: flex; gap: 4px; }
      [data-slide="18"] .tok-list span {
        font-family: 'DejaVu Sans Mono', Consolas, monospace;
        font-size: 12.5px;
        font-weight: 600;
        padding: 4px 6px;
        border-radius: 5px;
        background: var(--red-soft);
        color: #A93426;
        white-space: nowrap;
      }
      [data-slide="18"] .dna-letters { display: flex; gap: 2px; }
      [data-slide="18"] .dna-letters i {
        font-style: normal;
        font-family: 'DejaVu Sans Mono', Consolas, monospace;
        font-size: 12.5px;
        font-weight: 700;
        width: 17px;
        height: 24px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        background: var(--blue-soft);
        color: var(--blue);
      }
      [data-slide="18"] .demo-sep {
        flex: 0 0 auto;
        color: var(--red);
        font-weight: 700;
        font-size: 18px;
        line-height: 1;
      }
      [data-slide="18"] .demo-burst {
        margin-left: auto;
        flex: 0 0 auto;
        font-size: 12.5px;
        font-weight: 700;
        padding: 5px 9px;
        border-radius: 6px;
        background: var(--red);
        color: #fff;
        white-space: nowrap;
        transform: rotate(-3deg);
      }
      [data-slide="18"] .wall-desc {
        font-size: 14px;
        line-height: 1.42;
        color: #6B4640;
      }
      [data-slide="18"] .dict-row {
        display: flex;
        align-items: center;
        gap: 6px;
        min-height: 40px;
      }
      [data-slide="18"] .dict-dna {
        flex: 0 0 auto;
        height: 40px;
        padding: 0 10px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border-radius: 9px;
        background: #fff;
        border: 1px solid #EFD2CD;
        font-family: 'DejaVu Sans Mono', Consolas, monospace;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--blue);
        white-space: nowrap;
      }
      [data-slide="18"] .dict-dna small {
        font-family: var(--sans);
        font-size: 11px;
        font-weight: 600;
        color: #8A4A40;
        margin-right: 2px;
      }
      [data-slide="18"] .dict-gap {
        flex: 1 1 0;
        min-width: 0;
        height: 40px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        border-radius: 9px;
        border: 1.5px dashed #E0A79F;
        background: repeating-linear-gradient(-45deg, #FFFDFC 0 8px, #FBEFEC 8px 16px);
        font-size: 12px;
        font-weight: 600;
        color: #B0635A;
        white-space: nowrap;
      }
      [data-slide="18"] .dict-gap b {
        font-family: var(--serif);
        font-size: 17px;
        color: var(--red);
        line-height: 1;
      }

      /* ---------- right: two-leg post-training loop ---------- */
      [data-slide="18"] .r-body {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 12px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 190px;
        gap: 16px;
      }
      [data-slide="18"] .legs-col {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      [data-slide="18"] .legs {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 30px minmax(0, 1fr);
        align-items: stretch;
        gap: 0;
        flex: 1 1 auto;
        min-height: 0;
        max-height: 168px;
      }
      [data-slide="18"] .leg {
        position: relative;
        min-width: 0;
        padding: 14px 16px 13px;
        border-radius: 13px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow: hidden;
      }
      [data-slide="18"] .leg::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 4px;
        background: var(--ac);
      }
      [data-slide="18"] .leg.front {
        --ac: var(--blue);
        background: linear-gradient(160deg, #F3F8FF, #E7F0FE);
        border: 1.5px solid var(--blue-line);
      }
      [data-slide="18"] .leg.back {
        --ac: #D9482F;
        background: linear-gradient(160deg, #FFF7F5, #FDECE8);
        border: 1.5px solid #F0C4BD;
      }
      [data-slide="18"] .leg-k {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .1em;
        color: var(--ac);
        line-height: 1;
      }
      [data-slide="18"] .leg-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 25px;
        line-height: 1.22;
        color: var(--ink);
      }
      [data-slide="18"] .leg-desc {
        margin-top: auto;
        font-size: 14px;
        line-height: 1.4;
        color: var(--gray);
      }
      [data-slide="18"] .leg-plus {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        font-weight: 700;
        color: var(--gray);
      }
      [data-slide="18"] .loop {
        flex: 0 0 auto;
        padding: 12px 14px 11px;
        border-radius: 12px;
        background: var(--soft);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      [data-slide="18"] .loop-cap {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .08em;
        color: var(--gray);
        line-height: 1;
      }
      [data-slide="18"] .loop-track {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-wrap: nowrap;
      }
      [data-slide="18"] .ln {
        flex: 0 0 auto;
        font-size: 13.5px;
        font-weight: 600;
        color: #2B3856;
        background: #fff;
        border: 1px solid var(--line);
        border-radius: 8px;
        padding: 7px 9px;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="18"] .ln.hot { border-color: #F0C4BD; background: #FFF2EF; color: #B23022; }
      [data-slide="18"] .ln.red { background: var(--red); border-color: var(--red); color: #fff; }
      [data-slide="18"] .la {
        flex: 0 0 auto;
        font-size: 15px;
        font-weight: 700;
        color: var(--gray-2);
        line-height: 1;
      }
      [data-slide="18"] .loop-back {
        font-size: 12.5px;
        line-height: 1.4;
        color: var(--gray);
        display: flex;
        align-items: center;
        gap: 6px;
      }
      [data-slide="18"] .loop-back b { color: var(--ink); font-weight: 600; }
      [data-slide="18"] .loop-back .rb-arrow {
        flex: 0 0 auto;
        font-size: 14px;
        font-weight: 700;
        color: var(--red);
      }
      [data-slide="18"] .p-photo {
        position: relative;
        min-height: 0;
        border-radius: 12px;
        border: 1px solid var(--line);
        background-image: url('assets/images/p15-lab-robot.jpg');
        overflow: hidden;
      }
      [data-slide="18"] .p-photo::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(15, 26, 56, .05) 0%, rgba(15, 26, 56, .08) 55%, rgba(15, 26, 56, .72) 100%);
      }
      [data-slide="18"] .p-photo .ph-tag {
        position: absolute;
        left: 10px;
        top: 10px;
        z-index: 1;
        padding: 5px 9px;
        border-radius: 7px;
        background: rgba(15, 26, 56, .74);
        color: #fff;
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1;
      }
      [data-slide="18"] .p-photo .ph-cap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 1;
        padding: 10px 11px;
        color: #fff;
        font-size: 12px;
        line-height: 1.45;
        font-weight: 400;
      }
      [data-slide="18"] .p-photo .ph-cap b {
        display: block;
        font-weight: 600;
        font-size: 13px;
        margin-bottom: 2px;
      }
      [data-slide="18"] .p-photo .ph-cap small {
        font-size: 10.5px;
        color: rgba(255, 255, 255, .72);
      }

      /* ---------- bottom: time & cost gap ---------- */
      [data-slide="18"] .gap-card {
        grid-column: 1 / -1;
        padding: 15px 24px 16px;
      }
      [data-slide="18"] .gap-head {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 14px;
        height: 34px;
      }
      [data-slide="18"] .gap-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 24px;
        line-height: 1;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="18"] .gap-title span {
        font-family: var(--sans);
        font-size: 13px;
        font-weight: 600;
        color: var(--gray);
        margin-left: 8px;
        letter-spacing: .02em;
      }
      [data-slide="18"] .harsh {
        margin-left: auto;
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 36px;
        padding: 0 18px;
        border-radius: 8px;
        background: linear-gradient(100deg, #D9482F, #B02A1D);
        color: #fff;
        font-size: 18px;
        font-weight: 700;
        letter-spacing: .01em;
        white-space: nowrap;
        box-shadow: 0 7px 16px rgba(188, 51, 37, .28), inset 0 1px 0 rgba(255, 255, 255, .22);
        transform: rotate(-1deg);
      }
      [data-slide="18"] .gap-rows {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 10px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      [data-slide="18"] .gap-row {
        display: flex;
        align-items: stretch;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="18"] .gap-row.small { flex: 0 0 42px; }
      [data-slide="18"] .gap-row.big { flex: 1 1 auto; }
      [data-slide="18"] .gap-lab {
        flex: 0 0 300px;
        display: flex;
        align-items: center;
        gap: 11px;
        min-width: 0;
      }
      [data-slide="18"] .gap-dot {
        flex: 0 0 10px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }
      [data-slide="18"] .gap-dot.blue { background: var(--blue); }
      [data-slide="18"] .gap-dot.red { background: var(--red); }
      [data-slide="18"] .gap-name {
        font-size: 17px;
        font-weight: 700;
        line-height: 1.2;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="18"] .gap-name small {
        font-size: 12px;
        font-weight: 500;
        color: var(--gray);
        margin-left: 6px;
      }
      [data-slide="18"] .gap-sub {
        margin-top: 3px;
        font-size: 12px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="18"] .gap-track {
        position: relative;
        flex: 1 1 auto;
        min-width: 0;
        border-radius: 12px;
        background: #F3F5FA;
        border: 1px dashed #D3DAE8;
        display: flex;
        align-items: center;
      }
      [data-slide="18"] .gap-bar.ai {
        width: 68px;
        height: 26px;
        margin-left: 6px;
        border-radius: 8px;
        background: linear-gradient(90deg, #0B6AE9, #3E8FF2);
        box-shadow: 0 4px 10px rgba(11, 106, 233, .28);
      }
      [data-slide="18"] .gap-track .gap-tag {
        flex: 0 0 auto;
        margin-left: 12px;
        font-size: 19px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="18"] .gap-track .gap-tag.blue { color: var(--blue); }
      [data-slide="18"] .gap-track .gap-tag small {
        font-size: 13px;
        font-weight: 500;
        color: var(--gray);
        margin-left: 6px;
      }
      [data-slide="18"] .gap-bar.bio {
        width: 100%;
        height: 100%;
        border-radius: 12px;
        background: linear-gradient(90deg, #D9482F 0%, #BC3325 52%, #8E241A 100%);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 0 22px;
        box-shadow: 0 10px 22px rgba(188, 51, 37, .26), inset 0 1px 0 rgba(255, 255, 255, .2);
        overflow: hidden;
        position: relative;
      }
      [data-slide="18"] .gap-bar.bio::before {
        content: '';
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(90deg, rgba(255, 255, 255, .07) 0 2px, transparent 2px 46px);
        pointer-events: none;
      }
      [data-slide="18"] .bio-step {
        position: relative;
        z-index: 1;
        font-size: 19px;
        font-weight: 600;
        letter-spacing: .01em;
        white-space: nowrap;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      [data-slide="18"] .bio-step i {
        font-style: normal;
        opacity: .8;
        font-weight: 400;
      }
      [data-slide="18"] .bio-time {
        position: relative;
        z-index: 1;
        font-family: var(--serif);
        font-size: 25px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
        padding: 7px 14px;
        border-radius: 8px;
        background: rgba(15, 26, 56, .3);
        border: 1px solid rgba(255, 255, 255, .28);
      }
      [data-slide="18"] .gap-scale {
        flex: 0 0 auto;
        font-size: 11.5px;
        color: var(--gray-2);
        letter-spacing: .02em;
      }

      /* long red bar slow stretch on entry (natural state = fully visible) */
      [data-slide="18"].is-active .gap-bar.bio {
        animation: s16-stretch 2.8s cubic-bezier(.22, .8, .24, 1) both;
        animation-delay: .45s;
      }
      @keyframes s16-stretch {
        from { clip-path: inset(0 100% 0 0 round 12px); }
        to   { clip-path: inset(0 0 0 0 round 12px); }
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 02 · 拆解 7 · 行业真相</div>
          <h1 class="slide-title">为什么不直接拿 GPT 训？卡死行业的是没有<span class="hl-red">“生物编译器”</span></h1>
          <div class="premise">拆解 5 说成功率仍是抽奖 —— <b>那为什么不直接拿现成 GPT 来训？</b>卡死行业的从来不是生成器，而是没有一台高效的“生物编译器”。</div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip" data-shared-id="shared-topic-7">
              <span class="topic-no">07</span>
              <span class="topic-name">行业真相</span>
              <span class="topic-sub">不是 AI 不行，是缺“生物编译器”</span>
            </div>
            <div class="top-note">既然都想“说句话就造蛋白”，<b>为什么不拿现成 GPT 接着训？</b></div>
          </div>

          <div class="main-grid">
            <!-- LEFT: why not GPT — two red-X walls -->
            <div class="p-card">
              <div class="p-head">
                <span class="p-kicker red">为什么不用 GPT？</span>
                <span class="p-title">两道红叉墙</span>
                <span class="pill pill-red">直接套现成 LLM · 走不通</span>
              </div>
              <div class="walls">
                <div class="wall" data-anim="left" style="--d:.12s">
                  <div class="wall-x">${X_ICON}</div>
                  <div class="wall-body">
                    <div class="wall-title"><span class="wl-no">①</span>词块切分 撞上 单字母精度爆炸</div>
                    <div class="demo-row">
                      <div class="demo-box">
                        <span class="demo-k">GPT 词块</span>
                        <div class="tok-list"><span>ATCG</span><span>TAGC</span><span>GCTA</span></div>
                      </div>
                      <span class="demo-sep">×</span>
                      <div class="demo-box">
                        <span class="demo-k">DNA 要逐字母</span>
                        <div class="dna-letters"><i>A</i><i>T</i><i>G</i><i>C</i><i>T</i><i>T</i><i>A</i><i>G</i><i>…</i></div>
                      </div>
                      <span class="demo-burst">算力炸穿</span>
                    </div>
                    <div class="wall-desc">DNA 动辄几十万字母、还必须精确到单字母；拿词块切分的文本模型硬读，序列一拉长算力直接爆掉。</div>
                  </div>
                </div>

                <div class="wall" data-anim="left" style="--d:.24s">
                  <div class="wall-x">${X_ICON}</div>
                  <div class="wall-body">
                    <div class="wall-title"><span class="wl-no">②</span>DNA ↔ 文字对照词典 大片空缺</div>
                    <div class="dict-row">
                      <div class="dict-dna"><small>DNA</small>ATGGCT…</div>
                      <span class="demo-sep">↔</span>
                      <div class="dict-gap"><b>？</b>未知功能</div>
                      <div class="dict-gap"><b>？</b>空缺</div>
                      <div class="dict-gap"><b>？</b>空缺</div>
                    </div>
                    <div class="wall-desc">地球上绝大多数微生物基因，连人类自己都没研究明白是干嘛的——没有“序列 ↔ 文字”对照词典，拿什么做语义对齐？</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- RIGHT: two-leg post-training loop -->
            <div class="p-card">
              <div class="p-head">
                <span class="p-kicker blue">行业怎么补</span>
                <span class="p-title">两条腿后训练闭环</span>
                <span class="pill pill-blue">SFT / RL 后训练</span>
              </div>
              <div class="r-body">
                <div class="legs-col">
                  <div class="legs">
                    <div class="leg front" data-anim="pop" style="--d:.2s">
                      <div class="leg-k">前端 · 解决“怎么听懂人话”</div>
                      <div class="leg-name">自然语言<br>意图对齐</div>
                      <div class="leg-desc">把“想要什么功能”翻译成生成条件</div>
                    </div>
                    <div class="leg-plus">＋</div>
                    <div class="leg back" data-anim="pop" style="--d:.34s">
                      <div class="leg-k">后端 · 解决“物理世界能不能活”</div>
                      <div class="leg-name">真实湿实验成败<br>RL 奖励</div>
                      <div class="leg-desc">细胞活没活、活性强不强 → 奖惩信号</div>
                    </div>
                  </div>
                  <div class="loop" data-anim="fade" style="--d:.48s">
                    <div class="loop-cap">两条腿串成闭环 · 每一步都绕不开真实验</div>
                    <div class="loop-track">
                      <span class="ln">自然语言意图</span>
                      <span class="la">→</span>
                      <span class="ln">生成候选序列</span>
                      <span class="la">→</span>
                      <span class="ln hot">湿实验测活</span>
                      <span class="la">→</span>
                      <span class="ln red">成败奖惩 → RL 更新</span>
                    </div>
                    <div class="loop-back">
                      <span class="rb-arrow">↺</span>
                      <span>成败反馈回传模型：只有真实测出来的结果，才知道造出的东西<b>在物理世界里能不能活下去</b>。</span>
                    </div>
                  </div>
                </div>
                <div class="p-photo">
                  <span class="ph-tag">实拍 · 自动化设备</span>
                  <div class="ph-cap">
                    <b>合成与移液，全靠真机器真耗材</b>
                    <small>图源：Wikimedia Commons</small>
                  </div>
                </div>
              </div>
            </div>

            <!-- BOTTOM: time & cost gap -->
            <div class="p-card gap-card">
              <div class="gap-head">
                <div class="gap-title">时间与成本鸿沟<span>同一批 1 万条候选序列 · 同一把尺</span></div>
                <div class="harsh" data-anim="stamp" style="--d:.85s">真正卡死行业的不是生成器，而是缺高效编译器</div>
              </div>
              <div class="gap-rows">
                <div class="gap-row small">
                  <div class="gap-lab">
                    <span class="gap-dot blue"></span>
                    <div>
                      <div class="gap-name">AI 生成 1 万条序列<small>生成器 · 显卡上接龙输出</small></div>
                    </div>
                  </div>
                  <div class="gap-track">
                    <div class="gap-bar ai" data-anim="growX" style="--d:.08s"></div>
                    <span class="gap-tag blue" data-anim="fade" style="--d:.3s">GPU 几分钟</span>
                  </div>
                </div>

                <div class="gap-row big">
                  <div class="gap-lab">
                    <span class="gap-dot red"></span>
                    <div>
                      <div class="gap-name">生物编译器<small>把虚拟字符变成真蛋白</small></div>
                      <div class="gap-sub">每一步都慢、都贵、都要真人真钱真时间</div>
                    </div>
                  </div>
                  <div class="gap-track">
                    <div class="gap-bar bio" data-shared-id="shared-node4-wetlab" aria-label="生物编译器瓶颈：化学合成 DNA、转菌、养大、测活，数周到数月，烧钱如流水">
                      <span class="bio-step">化学合成 DNA <i>→</i> 转菌 <i>→</i> 养大 <i>→</i> 测活</span>
                      <span class="bio-time">数周到数月 · 烧钱如流水</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
