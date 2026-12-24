/* ============================================================
   Slide 12 · 拆解 4【真亮点】1D 序列派打通非编码 RNA
   ============================================================ */
(() => {
  const SEQ = 'ATGCGATCTAGCTGATCGATGCTAGCTAGTCGATCGTAGCTAGCTGA';
  let flipIdx = 0;
  const tape = SEQ.split('').map((ch, i) => {
    if (ch === 'T' && i % 6 === 3) {
      flipIdx++;
      return `<span class="base t tu" style="--i:${flipIdx}"><span class="flip"><i class="face t">T</i><i class="face u">U</i></span></span>`;
    }
    const cls = ch === 'A' ? 'a' : ch === 'T' ? 't' : ch === 'G' ? 'g' : 'c';
    return `<span class="base ${cls}">${ch}</span>`;
  }).join('');

  const HAIRPIN = `
    <svg viewBox="0 0 64 54" aria-hidden="true">
      <path d="M10 48 C10 35 24 35 24 22 C24 10 40 10 40 22 C40 35 54 35 54 48"
            fill="none" stroke="#0E8F62" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M15 46 C15 38 28 38 28 22" fill="none" stroke="#0B6AE9" stroke-width="2" stroke-linecap="round" opacity=".65"/>
      <path d="M49 46 C49 38 36 38 36 22" fill="none" stroke="#0B6AE9" stroke-width="2" stroke-linecap="round" opacity=".65"/>
      <g stroke="#0B6AE9" stroke-width="1.6" opacity=".55">
        <line x1="29" y1="19" x2="35" y2="19"/>
        <line x1="29" y1="25" x2="35" y2="25"/>
        <line x1="29" y1="31" x2="35" y2="31"/>
        <line x1="29" y1="37" x2="35" y2="37"/>
      </g>
      <circle cx="10" cy="48" r="3" fill="#0E8F62"/>
      <circle cx="54" cy="48" r="3" fill="#0E8F62"/>
    </svg>`;

  const NOODLE = `
    <svg viewBox="0 0 104 52" aria-hidden="true">
      <path d="M5 27 C14 6 23 45 35 24 S52 6 64 27 S83 45 99 21"
            fill="none" stroke="#C65300" stroke-width="6" stroke-linecap="round"/>
      <path d="M8 29 C15 14 23 38 34 26 S51 13 63 29 S82 38 96 25"
            fill="none" stroke="#FFB45C" stroke-width="2" stroke-linecap="round" opacity=".85"/>
    </svg>`;

  DECK.define({
    id: 12,
    section: 'PART 02 · 拆解 4 真亮点',
    title: '死磕一维字母，意外打通非编码 RNA 死穴',
    steps: 0,
    css: `
      [data-slide="12"] .content {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 296px;
        gap: 18px;
      }
      [data-slide="12"] .lanes {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="12"] .lane {
        padding: 13px 18px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="12"] .lane.upper {
        flex: 0 0 338px;
      }
      [data-slide="12"] .lane.lower {
        flex: 1 1 auto;
        min-height: 0;
      }
      [data-slide="12"] .lane-head {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      [data-slide="12"] .lane-tag {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: .02em;
        white-space: nowrap;
      }
      [data-slide="12"] .lane-tag.red {
        background: var(--red-soft);
        color: var(--red);
        border: 1px solid rgba(188,51,37,.3);
      }
      [data-slide="12"] .lane-tag.green {
        background: var(--green-soft);
        color: var(--green);
        border: 1px solid #BFE3D1;
      }
      [data-slide="12"] .lane-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 20px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      [data-slide="12"] .lane-title .muted { font-family: var(--sans); font-size: 13px; font-weight: 400; }

      /* ---------- upper lane: 3D school ---------- */
      [data-slide="12"] .upper-flow {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 214px 62px minmax(0, 1fr);
        gap: 8px;
        align-items: stretch;
      }
      [data-slide="12"] .demand-node {
        align-self: center;
        padding: 14px 15px;
        border-radius: 12px;
        background: var(--soft);
        border: 1.5px solid var(--line);
        font-size: 15px;
        line-height: 1.35;
        color: #35415C;
      }
      [data-slide="12"] .demand-node b {
        display: block;
        font-family: var(--serif);
        font-size: 19px;
        color: var(--ink);
        margin-bottom: 3px;
      }
      [data-slide="12"] .fork-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
      }
      [data-slide="12"] .fork-svg path {
        fill: none;
        stroke: #9AA6BA;
        stroke-width: 2;
        vector-effect: non-scaling-stroke;
        stroke-linecap: round;
      }
      [data-slide="12"] .fork-svg .ok { stroke: var(--green); }
      [data-slide="12"] .fork-svg .bad { stroke: var(--red); stroke-dasharray: 6 5; }
      [data-slide="12"] .branches {
        display: flex;
        flex-direction: column;
        gap: 9px;
        min-height: 0;
      }
      [data-slide="12"] .branch {
        flex: 1 1 0;
        min-height: 0;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 8px 12px;
        border-radius: 11px;
        border: 1.5px solid var(--line);
        background: #FCFDFF;
        overflow: hidden;
      }
      [data-slide="12"] .branch.ok {
        border-color: #BFE3D1;
        background: linear-gradient(90deg, #F3FBF6, #FFFFFF 65%);
      }
      [data-slide="12"] .branch.fail {
        border-color: rgba(188,51,37,.3);
        background: linear-gradient(90deg, #FFF7F5, #FFFFFF 62%);
      }
      [data-slide="12"] .branch-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        position: relative;
        z-index: 2;
      }
      [data-slide="12"] .branch-head b {
        font-size: 15.5px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="12"] .branch-head .pill { font-size: 11.5px; padding: 4px 9px; }
      [data-slide="12"] .branch-body {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 0;
        position: relative;
        z-index: 2;
      }
      [data-slide="12"] .branch-info {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      [data-slide="12"] .branch-desc {
        font-size: 12.5px;
        line-height: 1.25;
        color: #47536C;
        white-space: nowrap;
      }
      [data-slide="12"] .pdb-track {
        height: 15px;
        border-radius: 5px;
        background: #EDF1F7;
        border: 1px solid var(--line);
        overflow: hidden;
      }
      [data-slide="12"] .pdb-fill {
        height: 100%;
        border-radius: 4px;
      }
      [data-slide="12"] .branch.ok .pdb-fill {
        width: 88%;
        background: linear-gradient(90deg, #0E8F62, #4FC08D);
      }
      [data-slide="12"] .branch.fail .pdb-fill {
        width: 4%;
        min-width: 6px;
        background: var(--red);
      }
      [data-slide="12"] .branch-meta {
        font-size: 11.5px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="12"] .branch.ok .branch-meta b { color: var(--green); font-weight: 600; }
      [data-slide="12"] .branch.fail .branch-meta b { color: var(--red); font-weight: 600; }
      [data-slide="12"] .thumb-3d {
        flex: 0 0 76px;
        width: 76px;
        height: 62px;
        border-radius: 8px;
        border: 1px solid var(--line);
        position: relative;
        overflow: hidden;
      }
      [data-slide="12"] .thumb-3d span {
        position: absolute;
        left: 0; right: 0; bottom: 0;
        padding: 2px 3px;
        background: rgba(15,26,56,.74);
        color: #fff;
        font-size: 7.5px;
        text-align: center;
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="12"] .noodle-box {
        flex: 0 0 104px;
        width: 104px;
        height: 46px;
        border-radius: 8px;
        background: #FFF4E8;
        border: 1px dashed rgba(198,83,0,.45);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2px 4px;
      }
      [data-slide="12"] .noodle-box svg { width: 92px; height: 42px; display: block; }
      [data-slide="12"] .red-wall {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 34px;
        background:
          repeating-linear-gradient(135deg, rgba(188,51,37,.9) 0 7px, rgba(188,51,37,.72) 7px 14px);
        border-left: 2px solid var(--red);
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-slide="12"] .red-wall span {
        writing-mode: vertical-rl;
        font-size: 10px;
        font-weight: 700;
        color: #fff;
        letter-spacing: .12em;
      }
      [data-slide="12"] .branch.fail {
        padding-right: 50px;
      }
      [data-slide="12"] .probe {
        position: absolute;
        right: 38px;
        top: 6px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: var(--red);
        color: #fff;
        font-size: 10.5px;
        font-weight: 600;
        white-space: nowrap;
        z-index: 4;
        box-shadow: 0 3px 10px rgba(188,51,37,.3);
      }
      [data-slide="12"].is-active .probe {
        animation: s12-crash 1.45s cubic-bezier(.3,.7,.3,1) .45s both;
      }
      @keyframes s12-crash {
        0%   { transform: translateX(-26px); opacity: 0; }
        20%  { opacity: 1; }
        52%  { transform: translateX(5px); }
        64%  { transform: translateX(-5px); }
        78%  { transform: translateX(2px); }
        100% { transform: translateX(0); opacity: 1; }
      }
      [data-slide="12"] .wall-flash {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 74px;
        background: linear-gradient(270deg, rgba(188,51,37,.22), transparent);
        z-index: 1;
        opacity: .8;
      }

      /* ---------- lower lane: 1D school ---------- */
      [data-slide="12"] .lower-body {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 9px;
      }
      [data-slide="12"] .seg-row {
        display: grid;
        grid-template-columns: 0.9fr 1.15fr 1.25fr;
        gap: 10px;
      }
      [data-slide="12"] .seg {
        position: relative;
        padding: 11px 14px 12px;
        border-radius: 11px;
        border: 1.5px solid var(--line);
        background: #fff;
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        overflow: hidden;
      }
      [data-slide="12"] .seg::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: -7px;
        width: 1.5px;
        height: 7px;
        background: var(--line);
      }
      [data-slide="12"] .seg-kicker {
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: .1em;
        text-transform: uppercase;
        color: var(--gray-2);
      }
      [data-slide="12"] .seg-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 20px;
        line-height: 1.12;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="12"] .seg-note {
        font-size: 11.5px;
        line-height: 1.25;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="12"] .seg.normal { background: var(--soft); }
      [data-slide="12"] .seg.kpi17 {
        border-color: #C9DBFC;
        background: linear-gradient(135deg, #EFF5FF, #FFFFFF);
        flex-direction: row;
        align-items: center;
        gap: 10px;
      }
      [data-slide="12"] .seg.kpi17 .seg-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      [data-slide="12"] .seg.kpi17 .seg-name {
        font-family: 'Inter', var(--sans);
        font-size: 19px;
        color: var(--blue);
        letter-spacing: .01em;
      }
      [data-slide="12"] .seg.kpi17 .badge-x {
        flex: 0 0 auto;
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: var(--blue-soft);
        border: 1px solid var(--blue-line);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--blue);
        font-family: var(--serif);
        font-size: 15px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="12"] .seg.rna {
        border-color: #BFE3D1;
        background: linear-gradient(135deg, #ECF9F2, #FFFFFF);
        flex-direction: row;
        align-items: center;
        gap: 10px;
        padding-right: 12px;
      }
      [data-slide="12"] .seg.rna .seg-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      [data-slide="12"] .rna-hairpin {
        flex: 0 0 62px;
        width: 62px;
        height: 50px;
        border-radius: 9px;
        background: #fff;
        border: 1px solid #BFE3D1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-slide="12"] .rna-hairpin svg { width: 52px; height: 44px; display: block; }

      [data-slide="12"] .tape {
        position: relative;
        height: 78px;
        border-radius: 12px;
        background:
          linear-gradient(90deg, rgba(11,106,233,.055), rgba(14,143,98,.065)),
          repeating-linear-gradient(90deg, rgba(15,26,56,.035) 0 1px, transparent 1px 38px);
        border: 1.5px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 15px 18px 0;
        overflow: hidden;
      }
      [data-slide="12"] .tape-label {
        position: absolute;
        left: 12px;
        top: 7px;
        padding: 2px 8px;
        border-radius: 5px;
        background: var(--ink);
        color: #fff;
        font-size: 9.5px;
        letter-spacing: .08em;
        font-weight: 600;
        z-index: 2;
        white-space: nowrap;
      }
      [data-slide="12"] .base {
        position: relative;
        width: 22px;
        text-align: center;
        font-family: 'Inter', monospace;
        font-weight: 700;
        font-size: 20px;
        line-height: 1;
        color: #35415C;
      }
      [data-slide="12"] .base.a { color: #0B6AE9; }
      [data-slide="12"] .base.t { color: #B86A05; }
      [data-slide="12"] .base.g { color: #0E8F62; }
      [data-slide="12"] .base.c { color: #BC3325; }
      [data-slide="12"] .base.tu {
        perspective: 120px;
      }
      [data-slide="12"] .base.tu .flip {
        position: relative;
        display: block;
        width: 100%;
        height: 24px;
        transform-style: preserve-3d;
        transform: rotateX(180deg);
      }
      [data-slide="12"].is-active .base.tu .flip {
        animation: s12-flip 0.85s cubic-bezier(.2,.8,.2,1) both;
        animation-delay: calc(.9s + var(--i) * 0.11s);
      }
      @keyframes s12-flip {
        from { transform: rotateX(0deg); }
        to   { transform: rotateX(180deg); }
      }
      [data-slide="12"] .base.tu .face {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        backface-visibility: hidden;
        font-style: normal;
      }
      [data-slide="12"] .base.tu .face.t { color: #B86A05; }
      [data-slide="12"] .base.tu .face.u {
        color: #0B6AE9;
        transform: rotateX(180deg);
        text-shadow: 0 0 10px rgba(11,106,233,.35);
      }

      [data-slide="12"] .green-lane {
        border-radius: 12px;
        background: linear-gradient(90deg, rgba(14,143,98,.09), rgba(14,143,98,.035));
        border: 1.5px solid #BFE3D1;
        padding: 14px 16px 15px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      [data-slide="12"] .green-track {
        position: relative;
        height: 30px;
        border-radius: 8px;
        background: #EAF8F1;
        border: 1px solid #BFE3D1;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 16px;
      }
      [data-slide="12"] .green-track .beam {
        position: absolute;
        top: 0;
        bottom: 0;
        left: -35%;
        width: 34%;
        background: linear-gradient(90deg, transparent, rgba(14,143,98,.38), rgba(79,192,141,.6), transparent);
        animation: s12-flow 2.4s linear infinite;
        pointer-events: none;
      }
      @keyframes s12-flow {
        from { left: -35%; }
        to   { left: 105%; }
      }
      [data-slide="12"] .green-track .gl {
        position: relative;
        z-index: 2;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--green);
        white-space: nowrap;
      }
      [data-slide="12"] .green-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      [data-slide="12"] .green-desc {
        font-size: 13px;
        line-height: 1.3;
        color: #2F5A48;
      }
      [data-slide="12"] .green-desc b { color: var(--green); font-weight: 600; }
      [data-slide="12"] .strike-callout {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 7px 14px;
        border-radius: 9px;
        background: linear-gradient(135deg, #0E8F62, #16A874);
        color: #fff;
        font-family: var(--serif);
        font-size: 19px;
        font-weight: 700;
        letter-spacing: .01em;
        white-space: nowrap;
        box-shadow: 0 6px 16px rgba(14,143,98,.25);
      }

      /* ---------- right column ---------- */
      [data-slide="12"] .side {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="12"] .topic-card {
        flex: 0 0 128px;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
        padding: 14px 18px;
        border-radius: 14px;
        background: linear-gradient(135deg, #EAF9F2, #F7FEFB);
        border: 1.5px solid #BFE3D1;
        overflow: hidden;
      }
      [data-slide="12"] .topic-card::before {
        content: '';
        position: absolute;
        left: 0; top: 0; bottom: 0;
        width: 5px;
        background: var(--green);
      }
      [data-slide="12"] .topic-kicker {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .14em;
        text-transform: uppercase;
        color: var(--green);
      }
      [data-slide="12"] .topic-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 27px;
        line-height: 1.1;
        color: #0B5E41;
      }
      [data-slide="12"] .topic-sub {
        font-size: 12.5px;
        line-height: 1.35;
        color: #356250;
      }
      [data-slide="12"] .photo-card {
        position: relative;
        flex: 1 1 250px;
        min-height: 0;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid var(--line);
        background-color: #14203C;
        background-image: linear-gradient(180deg, rgba(15,26,56,.05), rgba(15,26,56,.68)), url('assets/images/p12-alphafold.jpg');
        background-size: cover;
        background-position: center;
      }
      [data-slide="12"] .photo-card .ph-cap {
        position: absolute;
        left: 14px;
        right: 14px;
        bottom: 12px;
        color: #fff;
      }
      [data-slide="12"] .photo-card .ph-cap b {
        display: block;
        font-family: var(--serif);
        font-size: 18px;
        line-height: 1.2;
        margin-bottom: 3px;
      }
      [data-slide="12"] .photo-card .ph-cap span {
        font-size: 10.5px;
        color: rgba(255,255,255,.72);
        line-height: 1.3;
        display: block;
      }
      [data-slide="12"] .photo-card .ph-tag {
        position: absolute;
        left: 12px;
        top: 12px;
        padding: 4px 9px;
        border-radius: 6px;
        background: rgba(15,26,56,.72);
        border: 1px solid rgba(255,255,255,.18);
        color: #FFD28A;
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: .04em;
      }
      [data-slide="12"] .side-note {
        flex: 0 0 auto;
        padding: 12px 14px;
        border-radius: 12px;
        background: var(--amber-soft);
        border: 1px solid #F0D6A8;
        font-size: 12.5px;
        line-height: 1.45;
        color: #6E470F;
      }
      [data-slide="12"] .side-note b { color: #9A5B00; font-weight: 600; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 02 · 拆解 4【真亮点】</div>
          <h1 class="slide-title">不看立体结构、只死磕一维字母，意外打通<span class="hl-green">非编码 RNA 死穴</span></h1>
          <div class="premise">
            上页说窗口缩回 8k 是“务实妥协” —— <b>但整个工程里也有一处不靠妥协、反而意外打赢的：</b>不看立体结构、只死磕一维字母，结果连非编码 RNA 也一并造出来了。
          </div>
        </div>

        <div class="content">
          <div class="lanes">
            <!-- 上赛道：传统 3D 结构派 -->
            <div class="card lane upper">
              <div class="lane-head">
                <span class="lane-tag red">上赛道 · 传统 3D 结构派</span>
                <span class="lane-title">AlphaFold / RFdiffusion：先造刚性 3D 外壳，再反推序列</span>
              </div>
              <div class="upper-flow">
                <div class="demand-node">
                  <b>输入需求</b>
                  造一个能干活的全新功能分子
                </div>
                <svg class="fork-svg" viewBox="0 0 62 220" preserveAspectRatio="none" aria-hidden="true">
                  <path class="ok" d="M2 110 C26 110 28 55 60 55"/>
                  <path class="bad" d="M2 110 C26 110 28 165 60 165"/>
                </svg>
                <div class="branches">
                  <div class="branch ok">
                    <div class="branch-head">
                      <b>分支 1 · 刚性蛋白</b>
                      <span class="pill pill-green">✔ 通行</span>
                    </div>
                    <div class="branch-body">
                      <div class="branch-info">
                        <div class="branch-desc">三维结构稳定，人类已攒下几十万条 PDB 数据</div>
                        <div class="pdb-track"><div class="pdb-fill" data-anim="growX" style="--d:.35s"></div></div>
                        <div class="branch-meta">PDB 结构数据：<b>几十万条 ✔</b></div>
                      </div>
                      <div class="thumb-3d img-cover" style="background-image:url('assets/images/p12-alphafold.jpg')">
                        <span>图源 Wikimedia Commons</span>
                      </div>
                    </div>
                  </div>

                  <div class="branch fail">
                    <div class="wall-flash"></div>
                    <div class="branch-head">
                      <b>分支 2 · 非编码 RNA</b>
                      <span class="pill pill-red">✕ 撞墙</span>
                    </div>
                    <div class="branch-body">
                      <div class="branch-info">
                        <div class="branch-desc">像煮熟的面条，形状不稳定 · 3D 结构数据几乎为零</div>
                        <div class="pdb-track"><div class="pdb-fill" data-anim="growX" style="--d:.55s"></div></div>
                        <div class="branch-meta">实验 3D 结构：<b>几乎为零 ✕</b></div>
                      </div>
                      <div class="noodle-box">${NOODLE}</div>
                    </div>
                    <span class="probe">3D 派 → 撞停</span>
                    <div class="red-wall"><span>红墙</span></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 下赛道：Evo 1D 序列派 -->
            <div class="card lane lower">
              <div class="lane-head">
                <span class="lane-tag green">下赛道 · Evo 1D 序列派</span>
                <span class="lane-title">丢掉 3D 外壳：全部摊平在同一条 1D 字母带上</span>
              </div>
              <div class="lower-body">
                <div class="seg-row">
                  <div class="seg normal">
                    <span class="seg-kicker">种子 A</span>
                    <span class="seg-name">普通蛋白</span>
                    <span class="seg-note">天然配套基因片段</span>
                  </div>

                  <div class="seg kpi17" data-shared-id="shared-kpi-17">
                    <span class="badge-x">Acr</span>
                    <div class="seg-text">
                      <span class="seg-kicker">怪蛋白 · 意外收获</span>
                      <span class="seg-name">EvoAcr1/2</span>
                      <span class="seg-note">AlphaFold 算成乱麻，活菌里照样管用</span>
                    </div>
                  </div>

                  <div class="seg rna">
                    <div class="rna-hairpin" data-shared-id="shared-kpi-rna">${HAIRPIN}</div>
                    <div class="seg-text">
                      <span class="seg-kicker">非编码 RNA · 打通死穴</span>
                      <span class="seg-name">EvoAT6</span>
                      <span class="seg-note">软塌塌的 RNA 也照样接龙成功</span>
                    </div>
                  </div>
                </div>

                <div class="tape">
                  <span class="tape-label">1D 字母带 · DNA / RNA 平起平坐 · T 自动翻转成 U</span>
                  ${tape}
                </div>

                <div class="green-lane">
                  <div class="green-track">
                    <span class="beam"></span>
                    <span class="gl">普通蛋白 ✔</span>
                    <span class="gl">怪蛋白 EvoAcr1/2 ✔</span>
                    <span class="gl">非编码 RNA EvoAT6 ✔</span>
                  </div>
                  <div class="green-foot">
                    <div class="green-desc">
                      只要都是<b>一维字母串</b>，同一套模型就能一路绿灯：<b>编码蛋白、AlphaFold 看不懂的怪蛋白、非编码 RNA 全部包圆</b>。
                    </div>
                    <span class="strike-callout">漂亮的降维打击</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧栏：主题块 + 配图 + 注释 -->
          <div class="side">
            <div class="topic-card" data-shared-id="shared-topic-4">
              <div class="topic-kicker">TOPIC 04 · 拆解 4</div>
              <div class="topic-title">真亮点</div>
              <div class="topic-sub">抛弃 3D 结构、回归 1D 字母：反而绕开了非编码 RNA 的结构死穴</div>
            </div>

            <div class="photo-card">
              <span class="ph-tag">3D 结构派的地盘</span>
              <div class="ph-cap">
                <b>刚性蛋白 · 几十万 PDB 结构</b>
                <span>图源：Wikimedia Commons · 3D 结构数据充足，才是 3D 派通行证</span>
              </div>
            </div>

            <div class="side-note">
              <b>死穴在哪：</b>非编码 RNA 像煮熟的面条一样软塌塌，全球实验 3D 结构少得可怜；只认 3D 的 AI 在这里直接“失明”。
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
