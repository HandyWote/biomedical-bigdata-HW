/* ============================================================
   Slide 08 · 制造流水线：利用基因邻居四步造出新基因
   ============================================================ */
(() => {
  const ICONS = {
    db: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="24" cy="11" rx="15" ry="6"/>
      <path d="M9 11v10c0 3.3 6.7 6 15 6s15-2.7 15-6V11"/>
      <path d="M9 21v10c0 3.3 6.7 6 15 6s15-2.7 15-6V21"/>
      <path d="M9 31v5c0 3.3 6.7 6 15 6s15-2.7 15-6v-5"/>
    </svg>`,
    chip: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <rect x="13" y="13" width="22" height="22" rx="4"/>
      <rect x="20" y="20" width="8" height="8" rx="1.5" fill="currentColor" stroke="none"/>
      <path d="M19 7v6M29 7v6M19 35v6M29 35v6M7 19h6M7 29h6M35 19h6M35 29h6"/>
    </svg>`,
    funnel: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M7 9h34L28 26v13l-8 4V26L7 9z"/>
      <path d="M15 14h18" opacity=".55"/>
    </svg>`,
    dish: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="24" cy="26" r="16"/>
      <circle cx="24" cy="26" r="10.5" opacity=".55"/>
      <circle cx="19" cy="23" r="2" fill="currentColor" stroke="none"/>
      <circle cx="28" cy="20" r="1.6" fill="currentColor" stroke="none"/>
      <circle cx="27" cy="31" r="2.2" fill="currentColor" stroke="none"/>
      <circle cx="18" cy="31" r="1.4" fill="currentColor" stroke="none"/>
    </svg>`,
    clock: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="24" cy="24" r="17"/>
      <path d="M24 14v11l8 5"/>
    </svg>`
  };

  DECK.define({
    id: 8,
    section: 'PART 01 · 利用基因邻居的四步制造流水线',
    title: '四步制造流水线：借基因邻居的规律，造出新基因再送进活细菌验货',
    steps: 0,
    css: `
      [data-slide="8"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      /* ---------- 1. operon biology ---------- */
      [data-slide="8"] .operon {
        flex: 0 0 174px;
        padding: 10px 22px 8px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        overflow: hidden;
      }
      [data-slide="8"] .op-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
      }
      [data-slide="8"] .op-title {
        font-family: var(--serif);
        font-size: 20px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.15;
      }
      [data-slide="8"] .op-title b { color: var(--blue); }
      [data-slide="8"] .op-note {
        font-size: 13.5px;
        color: var(--gray);
      }
      [data-slide="8"] .op-note b { color: var(--ink); font-weight: 600; }
      [data-slide="8"] .op-svg {
        flex: 1 1 auto;
        min-height: 0;
        width: 100%;
        display: block;
      }
      [data-slide="8"] .op-svg text {
        font-family: var(--sans);
      }

      /* ---------- 2. 4-step flowchart ---------- */
      [data-slide="8"] .flow {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: stretch;
        gap: 0;
      }
      [data-slide="8"] .node {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        padding: 20px 20px 18px;
        border-radius: 16px;
        background: #fff;
        border: 1.5px solid var(--line);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow: hidden;
        animation: s7-node 3.1s ease both;
      }
      [data-slide="8"] .node::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 4px;
        background: var(--ac, var(--blue));
      }
      [data-slide="8"] .node.n1 { --ac: #0B6AE9; animation-delay: .1s; }
      [data-slide="8"] .node.n2 { --ac: #6B5BD2; animation-delay: .95s; }
      [data-slide="8"] .node.n3 { --ac: #0E8F9C; animation-delay: 1.8s; }
      [data-slide="8"] .node.n4 {
        --ac: #D9482F;
        animation: s7-node4 3.4s ease both;
        border: 2.5px solid #D9482F;
        background: linear-gradient(160deg, #FFF8F5 0%, #FFF1EC 55%, #FFE9E2 100%);
        box-shadow: 0 0 0 5px rgba(217, 72, 47, .10), 0 12px 28px rgba(188, 51, 37, .16);
      }
      @keyframes s7-node {
        0%, 100% { box-shadow: var(--shadow-sm); }
        14%, 34% {
          box-shadow: 0 0 0 4px rgba(11, 106, 233, .16), 0 12px 28px rgba(11, 106, 233, .18);
        }
      }
      @keyframes s7-node4 {
        0%, 48% { filter: saturate(.92); }
        68%, 100% { filter: saturate(1.08); }
      }

      [data-slide="8"] .node-top {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      [data-slide="8"] .node-ico {
        flex: 0 0 54px;
        width: 54px;
        height: 54px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ac, var(--blue));
        background: color-mix(in srgb, var(--ac, #0B6AE9) 10%, #fff);
        border: 1px solid color-mix(in srgb, var(--ac, #0B6AE9) 28%, #fff);
      }
      [data-slide="8"] .node-ico svg { width: 30px; height: 30px; }
      [data-slide="8"] .node-no {
        font-family: 'Inter', var(--sans);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .12em;
        color: var(--ac, var(--blue));
        line-height: 1;
        margin-bottom: 5px;
      }
      [data-slide="8"] .node-name {
        font-family: var(--serif);
        font-size: 23px;
        font-weight: 700;
        line-height: 1.12;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="8"] .node-desc {
        font-size: 15.5px;
        line-height: 1.5;
        color: #35415C;
      }
      [data-slide="8"] .node-desc b { color: var(--ink); font-weight: 600; }
      [data-slide="8"] .node-vis {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 7px;
        padding: 4px 0;
      }
      [data-slide="8"] .seq-box {
        padding: 9px 10px;
        border-radius: 10px;
        background: #F7F9FD;
        border: 1px solid var(--line);
      }
      [data-slide="8"] .seq-box .cap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--gray);
        margin-bottom: 5px;
        line-height: 1.2;
      }
      [data-slide="8"] .seq-box .cap b { color: var(--ac); }
      [data-slide="8"] .bases {
        display: flex;
        gap: 3px;
      }
      [data-slide="8"] .bases span {
        flex: 1 1 0;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 5px;
        font-family: 'Inter', var(--sans);
        font-size: 12px;
        font-weight: 600;
      }
      [data-slide="8"] .bases span.a { background: #EAF1FE; color: #0B6AE9; }
      [data-slide="8"] .bases span.t { background: #E6F5EE; color: #0E8F62; }
      [data-slide="8"] .bases span.g { background: #FDF3E3; color: #B86A05; }
      [data-slide="8"] .bases span.c { background: #FBEBE8; color: #BC3325; }
      [data-slide="8"] .bases span.more {
        background: #EEF2F8;
        color: var(--gray);
        border: 1px dashed var(--line);
      }
      [data-slide="8"] .gen-lines {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      [data-slide="8"] .gen-line {
        height: 22px;
        border-radius: 5px;
        background: linear-gradient(90deg, rgba(107, 91, 210, .16), rgba(107, 91, 210, .04));
        border: 1px solid rgba(107, 91, 210, .2);
        display: flex;
        align-items: center;
        padding: 0 8px;
        font-family: 'Inter', var(--sans);
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .12em;
        color: #5A4BB8;
        white-space: nowrap;
        overflow: hidden;
      }
      [data-slide="8"] .gen-line:nth-child(2) { width: 88%; }
      [data-slide="8"] .gen-line:nth-child(3) { width: 74%; }
      [data-slide="8"] .gen-count {
        display: flex;
        align-items: baseline;
        gap: 6px;
        font-size: 12px;
        color: var(--gray);
      }
      [data-slide="8"] .gen-count b {
        font-family: 'Inter', var(--sans);
        font-size: 17px;
        font-weight: 700;
        color: #6B5BD2;
      }
      [data-slide="8"] .filt {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      [data-slide="8"] .filt-row {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 11.5px;
        color: var(--gray);
      }
      [data-slide="8"] .filt-row .bar {
        height: 16px;
        border-radius: 4px;
        background: linear-gradient(90deg, #0E8F9C, #4FC0CB);
        display: flex;
        align-items: center;
        padding-left: 6px;
        color: #fff;
        font-family: 'Inter', var(--sans);
        font-size: 10px;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="8"] .filt-row.w1 .bar { width: 100%; }
      [data-slide="8"] .filt-row.w2 .bar { width: 58%; background: linear-gradient(90deg, #C9932E, #E3B45C); }
      [data-slide="8"] .filt-row.w3 .bar { width: 30%; background: linear-gradient(90deg, #0E8F62, #44B384); }

      [data-slide="8"] .node-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      [data-slide="8"] .node-tags .pill {
        font-size: 12.5px;
        padding: 6px 10px;
        background: color-mix(in srgb, var(--ac, #0B6AE9) 8%, #fff);
        color: var(--ac, var(--blue));
        border: 1px solid color-mix(in srgb, var(--ac, #0B6AE9) 22%, #fff);
      }

      /* Node 4 extras */
      [data-slide="8"] .n4-icons {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="8"] .n4-ic {
        width: 58px;
        height: 58px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #C23E28;
        background: #fff;
        border: 1.5px solid rgba(217, 72, 47, .32);
      }
      [data-slide="8"] .n4-ic svg { width: 34px; height: 34px; }
      [data-slide="8"] .n4-photo {
        position: relative;
        flex: 1 1 auto;
        min-width: 0;
        height: 76px;
        border-radius: 10px;
        border: 1.5px solid rgba(217, 72, 47, .3);
        background-image: url('assets/images/p06-wetlab.jpg');
        overflow: hidden;
      }
      [data-slide="8"] .n4-photo span {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 3px 6px;
        background: rgba(15, 26, 56, .72);
        color: #fff;
        font-size: 10px;
        line-height: 1.2;
        text-align: center;
      }
      [data-slide="8"] .n4-fuse {
        margin-top: auto;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 12px;
        border-radius: 10px;
        background: #fff;
        border: 1.5px dashed rgba(217, 72, 47, .55);
      }
      [data-slide="8"] .n4-fuse .lbl {
        font-size: 15px;
        font-weight: 700;
        color: #C23E28;
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="8"] .n4-fuse .sub {
        font-size: 12px;
        line-height: 1.3;
        color: #8E3A30;
      }
      [data-slide="8"] .n4-fuse .arrow {
        margin-left: auto;
        flex: 0 0 auto;
        font-size: 12px;
        font-weight: 600;
        color: #C23E28;
        white-space: nowrap;
      }

      /* connectors with pulse */
      [data-slide="8"] .conn {
        position: relative;
        flex: 0 0 50px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-slide="8"] .conn::before {
        content: '';
        position: absolute;
        left: 7px;
        right: 9px;
        top: 50%;
        height: 3px;
        margin-top: -1.5px;
        border-radius: 3px;
        background: repeating-linear-gradient(90deg, #B9C5DA 0 6px, transparent 6px 11px);
      }
      [data-slide="8"] .conn::after {
        content: '';
        position: absolute;
        right: 2px;
        top: 50%;
        margin-top: -6px;
        border-left: 10px solid #9AA8C2;
        border-top: 6px solid transparent;
        border-bottom: 6px solid transparent;
      }
      [data-slide="8"] .pulse {
        position: absolute;
        left: 4px;
        top: 50%;
        width: 12px;
        height: 12px;
        margin-top: -6px;
        border-radius: 50%;
        background: #0B6AE9;
        box-shadow: 0 0 0 4px rgba(11, 106, 233, .22), 0 0 12px rgba(11, 106, 233, .65);
        animation: s7-run 1.1s cubic-bezier(.3, .1, .3, 1) both;
      }
      [data-slide="8"] .conn.c12 .pulse { animation-delay: .75s; --pcol: #0B6AE9; }
      [data-slide="8"] .conn.c23 .pulse { animation-delay: 1.6s; --pcol: #6B5BD2; background: #6B5BD2; box-shadow: 0 0 0 4px rgba(107, 91, 210, .2), 0 0 12px rgba(107, 91, 210, .6); }
      [data-slide="8"] .conn.c34 .pulse { animation-delay: 2.45s; --pcol: #D9482F; background: #D9482F; box-shadow: 0 0 0 4px rgba(217, 72, 47, .22), 0 0 12px rgba(217, 72, 47, .65); }
      @keyframes s7-run {
        0% { opacity: 0; transform: translateX(0) scale(.6); }
        18% { opacity: 1; transform: translateX(0) scale(1); }
        82% { opacity: 1; transform: translateX(30px) scale(1); }
        100% { opacity: 0; transform: translateX(34px) scale(.6); }
      }

      /* ---------- 3. bottom foreshadow ---------- */
      [data-slide="8"] .foreshadow {
        flex: 0 0 118px;
        padding: 12px 22px;
        display: flex;
        align-items: center;
        gap: 18px;
        background: linear-gradient(90deg, #FFF4F0 0%, #FFF9F7 48%, #FFFFFF 100%);
        border: 1.5px solid rgba(217, 72, 47, .35);
        overflow: hidden;
      }
      [data-slide="8"] .fs-flag {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        width: 92px;
        height: 78px;
        border-radius: 12px;
        background: #D9482F;
        color: #fff;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 19px;
        line-height: 1.1;
        box-shadow: 0 8px 18px rgba(217, 72, 47, .28);
      }
      [data-slide="8"] .fs-flag small {
        font-family: var(--sans);
        font-size: 10.5px;
        font-weight: 400;
        opacity: .85;
        letter-spacing: .06em;
      }
      [data-slide="8"] .fs-text {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 17px;
        line-height: 1.5;
        color: #5B2A22;
      }
      [data-slide="8"] .fs-text b { color: #C23E28; font-weight: 700; }
      [data-slide="8"] .fs-timeline {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="8"] .fs-t {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 9px 13px;
        border-radius: 10px;
        background: #fff;
        border: 1px solid var(--line);
        min-width: 128px;
      }
      [data-slide="8"] .fs-t .k {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .06em;
        color: var(--gray-2);
      }
      [data-slide="8"] .fs-t .v {
        font-size: 15.5px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="8"] .fs-t.cold .v { color: var(--blue); }
      [data-slide="8"] .fs-t.hot {
        border-color: rgba(217, 72, 47, .4);
        background: #FFF3EE;
      }
      [data-slide="8"] .fs-t.hot .v { color: #C23E28; }
      [data-slide="8"] .fs-arrow {
        font-family: 'Inter', var(--sans);
        font-size: 20px;
        color: #C23E28;
        font-weight: 700;
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 01 · 具体怎么把新基因造出来</div>
          <h1 class="slide-title">四步制造流水线：借<span class="hl">基因邻居</span>的规律，造出新基因再送进活细菌验货</h1>
          <div class="premise">
            细菌把干同一套活的基因紧挨着排：前一个造毒药，紧挨着的下一个就造解药 —— 团队只给“上文”，让 Evo 1.5 往下接龙
          </div>
        </div>

        <div class="content">
          <!-- 1. 生物学原理：操纵子轨道 -->
          <div class="card operon">
            <div class="op-head">
              <div class="op-title">生物学原理：细菌的基因按“流水线工位”<b>紧邻排布</b></div>
              <div class="op-note">毒药与解药<b>共享同一个启动开关</b> · 邻居配套 = 天然“上文”线索</div>
            </div>
            <svg class="op-svg" viewBox="0 0 1692 106" preserveAspectRatio="xMidYMid meet" aria-label="操纵子轨道：毒药基因与解药基因共享同一启动开关">
              <defs>
                <linearGradient id="s7g-prom" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#0B6AE9"/>
                  <stop offset="1" stop-color="#4D9AF5"/>
                </linearGradient>
              </defs>
              <!-- DNA backbone -->
              <line x1="30" y1="58" x2="1662" y2="58" stroke="#C9D2E2" stroke-width="5" stroke-linecap="round"/>
              <g stroke="#DCE3EE" stroke-width="2">
                ${Array.from({ length: 34 }, (_, i) => `<line x1="${48 + i * 48}" y1="46" x2="${48 + i * 48}" y2="70"/>`).join('')}
              </g>
              <!-- shared promoter arrow -->
              <path d="M58 26 H648 C676 26 676 44 700 44" fill="none" stroke="url(#s7g-prom)" stroke-width="4" stroke-linecap="round"/>
              <path d="M700 44 l-13 -7 v14 z" fill="#0B6AE9"/>
              <circle cx="58" cy="26" r="7" fill="#0B6AE9"/>
              <text x="76" y="19" font-size="16" font-weight="600" fill="#0B6AE9">同一个启动开关（promoter）</text>
              <!-- poison gene -->
              <rect x="108" y="36" width="286" height="44" rx="10" fill="#FBEBE8" stroke="#BC3325" stroke-width="2.5"/>
              <text x="251" y="64" text-anchor="middle" font-size="19" font-weight="600" fill="#BC3325">毒药基因</text>
              <!-- spacer -->
              <rect x="404" y="40" width="44" height="36" rx="6" fill="#F4F6FA" stroke="#C9D2E2" stroke-width="1.5" stroke-dasharray="4 4"/>
              <text x="426" y="63" text-anchor="middle" font-size="13" fill="#5E687C">紧邻</text>
              <!-- antidote gene -->
              <rect x="458" y="36" width="300" height="44" rx="10" fill="#E6F5EE" stroke="#0E8F62" stroke-width="2.5"/>
              <text x="608" y="64" text-anchor="middle" font-size="19" font-weight="600" fill="#0E8F62">解药基因</text>
              <!-- neighbor bracket -->
              <path d="M251 88 v6 H608 v-6" fill="none" stroke="#0B6AE9" stroke-width="2"/>
              <text x="430" y="112" text-anchor="middle" font-size="15" font-weight="600" fill="#0B6AE9">配对邻居：前一个管造毒，下一个管解毒</text>
              <!-- downstream continuation -->
              <path d="M790 58 h180" stroke="#B9C5DA" stroke-width="4" stroke-dasharray="8 9" stroke-linecap="round"/>
              <text x="880" y="44" text-anchor="middle" font-size="14" fill="#8A93A6">更下游的基因……</text>
              <!-- right explanation card -->
              <rect x="1030" y="6" width="636" height="84" rx="12" fill="#F2F6FF" stroke="#C9DBFC" stroke-width="1.5"/>
              <text x="1054" y="38" font-size="17" font-weight="600" fill="#0F1A38">为什么“看邻居”能猜中？</text>
              <text x="1054" y="66" font-size="15" fill="#35415C">细菌基因组 85%～95% 都是编码基因，且同功能基因常紧挨成簇</text>
            </svg>
          </div>

          <!-- 2. 四步流程 -->
          <div class="flow">
            <div class="node n1">
              <div class="node-top">
                <div class="node-ico">${ICONS.db}</div>
                <div>
                  <div class="node-no">NODE 1</div>
                  <div class="node-name">找上文</div>
                </div>
              </div>
              <div class="node-desc">从公开数据库 <b>GenBank</b> 里，截取一段人类已研究明白的<b>已知功能相邻 DNA</b>，把它当作“题干”。</div>
              <div class="node-vis">
                <div class="seq-box">
                  <div class="cap"><span>已知功能基因（题干）</span><b>截取上文</b></div>
                  <div class="bases"><span class="a">A</span><span class="t">T</span><span class="g">G</span><span class="c">C</span><span class="a">A</span><span class="t">T</span><span class="g">G</span><span class="more">…</span></div>
                </div>
              </div>
              <div class="node-tags">
                <span class="pill">GenBank</span>
                <span class="pill">已知功能邻近基因</span>
              </div>
            </div>

            <div class="conn c12"><span class="pulse"></span></div>

            <div class="node n2">
              <div class="node-top">
                <div class="node-ico">${ICONS.chip}</div>
                <div>
                  <div class="node-no">NODE 2</div>
                  <div class="node-name">AI 接龙</div>
                </div>
              </div>
              <div class="node-desc">把上文喂给 <b>Evo 1.5</b>，像写作文补全一样往下续写，一口气批量吐出<b>数万条</b>候选序列。</div>
              <div class="node-vis">
                <div class="gen-lines">
                  <div class="gen-line">ATG CGT AAC TTG GCA CTG…</div>
                  <div class="gen-line">TTG AAC GCA CGT ATG CTA…</div>
                  <div class="gen-line">GCA TTG CGT AAC ATG TAA…</div>
                </div>
                <div class="gen-count">模型批量续写 <b>× 数万条</b></div>
              </div>
              <div class="node-tags">
                <span class="pill">Evo 1.5</span>
                <span class="pill">批量数万条</span>
              </div>
            </div>

            <div class="conn c23"><span class="pulse"></span></div>

            <div class="node n3">
              <div class="node-top">
                <div class="node-ico">${ICONS.funnel}</div>
                <div>
                  <div class="node-no">NODE 3</div>
                  <div class="node-name">电脑粗筛</div>
                </div>
              </div>
              <div class="node-desc">写脚本删掉明显不通顺的废话：<b>太短、提前终止、低复杂度乱码</b>，只留下像正经蛋白的序列。</div>
              <div class="node-vis">
                <div class="filt">
                  <div class="filt-row w1"><span class="bar">输入：数万条原始序列</span></div>
                  <div class="filt-row w2"><span class="bar">删：太短 / 提前终止 / 乱码</span></div>
                  <div class="filt-row w3"><span class="bar">留下候选</span><span>→ 送湿实验</span></div>
                </div>
              </div>
              <div class="node-tags">
                <span class="pill">删太短</span>
                <span class="pill">删提前终止</span>
                <span class="pill">删乱码</span>
              </div>
            </div>

            <div class="conn c34"><span class="pulse"></span></div>

            <div class="node n4" data-shared-id="shared-node4-wetlab">
              <div class="node-top">
                <div>
                  <div class="node-no">NODE 4 · 真刀真枪</div>
                  <div class="node-name">合成 + 养菌测活</div>
                </div>
              </div>
              <div class="n4-icons">
                <div class="n4-ic">${ICONS.dish}</div>
                <div class="n4-ic">${ICONS.clock}</div>
                <div class="n4-photo img-cover"><span>湿实验台 · 图源 Wikimedia Commons</span></div>
              </div>
              <div class="node-desc">把筛出的候选<b>化学合成真正的 DNA</b>，导入<b>大肠杆菌</b>里养着，验证这些 AI 编出的东西在真实细胞里到底管不管用。</div>
              <div class="n4-fuse">
                <div>
                  <div class="lbl">耗时 · 烧钱 伏笔</div>
                  <div class="sub">整条流水线最慢最贵的一步</div>
                </div>
                <span class="arrow">第 18 页拆解 →</span>
              </div>
            </div>
          </div>

          <!-- 3. 底部伏笔条 -->
          <div class="card foreshadow">
            <div class="fs-flag">
              伏笔
              <small>BOTTLENECK</small>
            </div>
            <div class="fs-text">
              前 3 步都在电脑里完成，几分钟就能跑完；但 <b>Node 4 要把虚拟字母“编译”成物理世界里的真 DNA</b> —— 合成、导入、养菌、测活动辄<b>按月计算、烧钱如流水</b>，这才是行业里最卡脖子的瓶颈。
            </div>
            <div class="fs-timeline">
              <div class="fs-t cold">
                <span class="k">NODE 1–3 · 电脑里</span>
                <span class="v">生成一万条只要几分钟</span>
              </div>
              <span class="fs-arrow">›</span>
              <div class="fs-t hot">
                <span class="k">NODE 4 · 湿实验</span>
                <span class="v">动辄按月计算</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
