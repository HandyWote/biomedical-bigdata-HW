/* ============================================================
   Slide 16 · 拆解 8【实用与隐患】：离一键造新药还早，能绕开 DNA 安检的“幽灵蛋白”才吓人
   ============================================================ */
(() => {
  const SKULL = `
    <circle cx="0" cy="-3" r="9" fill="#fff" stroke="#BC3325" stroke-width="2.6"/>
    <circle cx="-3.3" cy="-4" r="1.9" fill="#BC3325"/>
    <circle cx="3.3" cy="-4" r="1.9" fill="#BC3325"/>
    <rect x="-2.6" y="2.5" width="5.2" height="4" rx="1" fill="#BC3325"/>
  `;

  DECK.define({
    id: 16,
    section: 'PART 02 · 拆解 8',
    title: '离一键造新药还早，但能绕开 DNA 安检的“幽灵蛋白”真吓人',
    steps: 0,
    css: `
      [data-slide="16"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
      }
      [data-slide="16"] .slide-title .hl-red { color: var(--red); }
      [data-slide="16"] .premise { border-left-color: var(--red); background: #FDF4F2; color: #4B3532; }
      [data-slide="16"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }

      /* ---------- top row ---------- */
      [data-slide="16"] .top-row {
        flex: 0 0 auto;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      [data-slide="16"] .topic-chip {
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
      [data-slide="16"] .topic-no {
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
      [data-slide="16"] .topic-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        letter-spacing: .01em;
        white-space: nowrap;
      }
      [data-slide="16"] .topic-sub {
        padding-left: 12px;
        border-left: 1px solid #EFC3BC;
        font-size: 14px;
        font-weight: 600;
        color: var(--red);
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="16"] .top-note {
        font-size: 14px;
        line-height: 1.35;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="16"] .top-note b { color: var(--ink); font-weight: 600; }

      /* ---------- main grid ---------- */
      [data-slide="16"] .main-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, .86fr) minmax(0, 1.14fr);
        gap: 18px;
      }
      [data-slide="16"] .p-card {
        position: relative;
        min-width: 0;
        min-height: 0;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: #fff;
        box-shadow: var(--shadow-sm);
        padding: 16px 22px 16px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="16"] .p-head {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
        height: 30px;
      }
      [data-slide="16"] .p-kicker {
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
      [data-slide="16"] .p-kicker.blue { background: var(--blue-soft); color: var(--blue); }
      [data-slide="16"] .p-kicker.red { background: var(--red-soft); color: var(--red); }
      [data-slide="16"] .p-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 23px;
        line-height: 1;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="16"] .p-head .pill { margin-left: auto; font-size: 13px; padding: 5px 11px; }

      /* ---------- left: positioning quadrant ---------- */
      [data-slide="16"] .quad-body {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 12px;
        display: grid;
        grid-template-columns: 26px minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr) 24px;
      }
      [data-slide="16"] .quad-y {
        writing-mode: vertical-rl;
        transform: rotate(180deg);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: .06em;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="16"] .quad-x {
        grid-column: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-top: 4px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: .06em;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="16"] .quad-plot {
        position: relative;
        min-width: 0;
        min-height: 0;
        border-left: 2px solid #A9B4C9;
        border-bottom: 2px solid #A9B4C9;
        border-radius: 0 0 0 4px;
        background:
          linear-gradient(90deg, transparent calc(50% - .5px), #EDF0F6 calc(50% - .5px), #EDF0F6 calc(50% + .5px), transparent calc(50% + .5px)),
          linear-gradient(0deg, transparent calc(50% - .5px), #EDF0F6 calc(50% - .5px), #EDF0F6 calc(50% + .5px), transparent calc(50% + .5px)),
          linear-gradient(180deg, #FCFDFF, #F8FAFE);
      }
      [data-slide="16"] .quad-plot::before,
      [data-slide="16"] .quad-plot::after {
        content: '';
        position: absolute;
        background: #C9D2E3;
      }
      [data-slide="16"] .quad-plot::before {
        left: 50%;
        top: 0;
        bottom: 0;
        width: 1px;
        display: none;
      }
      [data-slide="16"] .q-axis-h {
        position: absolute;
        color: var(--gray-2);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1;
        pointer-events: none;
      }
      [data-slide="16"] .q-axis-h.lo { left: 8px; bottom: 8px; }
      [data-slide="16"] .q-axis-h.hi { right: 8px; top: 8px; }
      [data-slide="16"] .zone-usable {
        position: absolute;
        left: 3%;
        top: 40%;
        width: 60%;
        height: 56%;
        border-radius: 14px;
        border: 1.5px dashed #9FC2F8;
        background: linear-gradient(155deg, rgba(234, 241, 254, .82), rgba(244, 248, 255, .55));
      }
      [data-slide="16"] .zone-tag {
        position: absolute;
        left: 10px;
        top: 9px;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .04em;
        color: var(--blue);
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="16"] .zone-usable .stage-tag {
        position: absolute;
        right: 9px;
        top: 8px;
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 10px;
        border-radius: 7px;
        background: var(--amber-soft);
        border: 1px solid #EAC58C;
        color: var(--amber);
        font-size: 12px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="16"] .zone-future {
        position: absolute;
        right: 3%;
        top: 5%;
        width: 44%;
        height: 34%;
        border-radius: 14px;
        border: 2px dashed #E0A79F;
        background: linear-gradient(160deg, rgba(253, 240, 237, .78), rgba(255, 250, 249, .5));
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        padding: 10px 12px 10px 14px;
      }
      [data-slide="16"] .zone-future .f-tag {
        position: absolute;
        left: 12px;
        top: -10px;
        padding: 3px 9px;
        border-radius: 6px;
        background: var(--red);
        color: #fff;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: .06em;
        line-height: 1.2;
      }
      [data-slide="16"] .zone-future b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 20px;
        line-height: 1.15;
        color: #A02A1E;
        white-space: nowrap;
      }
      [data-slide="16"] .zone-future small {
        font-size: 12px;
        line-height: 1.4;
        color: #8C534B;
      }
      [data-slide="16"] .q-point {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="16"] .q-point .dot {
        flex: 0 0 15px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--blue);
        border: 3px solid #fff;
        box-shadow: 0 0 0 2.5px rgba(11, 106, 233, .35), 0 4px 10px rgba(11, 106, 233, .3);
      }
      [data-slide="16"] .q-point.cas9 { left: 7%; top: 50%; }
      [data-slide="16"] .q-lab b {
        display: block;
        font-size: 16px;
        font-weight: 700;
        line-height: 1.25;
        color: var(--ink);
      }
      [data-slide="16"] .q-lab small {
        display: block;
        margin-top: 1px;
        font-size: 12px;
        line-height: 1.3;
        color: var(--gray);
      }
      [data-slide="16"] .q-syn {
        position: absolute;
        left: 16%;
        top: 74%;
        display: flex;
        align-items: center;
        gap: 11px;
        height: 64px;
        padding: 0 14px 0 10px;
        border-radius: 12px;
        border: 1.5px solid #B9D3FB;
        background: #fff;
        box-shadow: 0 8px 18px rgba(15, 26, 56, .10);
        white-space: nowrap;
      }
      [data-slide="16"] .syn-segs {
        display: flex;
        align-items: stretch;
        gap: 3px;
        height: 40px;
      }
      [data-slide="16"] .syn-segs i {
        width: 8px;
        border-radius: 3px;
        display: block;
      }
      [data-slide="16"] .syn-segs i:nth-child(1) { background: #0B6AE9; }
      [data-slide="16"] .syn-segs i:nth-child(2) { background: #0E8F9C; }
      [data-slide="16"] .syn-segs i:nth-child(3) { background: #0E8F62; }
      [data-slide="16"] .syn-segs i:nth-child(4) { background: #B86A05; }
      [data-slide="16"] .syn-segs i:nth-child(5) { background: #BC3325; }
      [data-slide="16"] .syn-segs i:nth-child(6) { background: #6B5BD2; }
      [data-slide="16"] .syn-txt b {
        display: block;
        font-size: 16px;
        font-weight: 700;
        line-height: 1.25;
        color: var(--ink);
      }
      [data-slide="16"] .syn-txt b em {
        font-style: normal;
        color: var(--blue);
      }
      [data-slide="16"] .syn-txt small {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        line-height: 1.3;
        color: var(--gray);
      }
      [data-slide="16"] .quad-foot {
        flex: 0 0 auto;
        margin-top: 10px;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 13px;
        line-height: 1.45;
        color: var(--gray);
      }
      [data-slide="16"] .quad-foot b { color: var(--ink); font-weight: 600; }

      /* ---------- right: DNA synthesis security radar ---------- */
      [data-slide="16"] .radar-stage {
        position: relative;
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 10px;
      }
      [data-slide="16"] .radar-stage svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      [data-slide="16"] .radar-photo {
        position: absolute;
        right: 0;
        top: 0;
        width: 188px;
        height: 82px;
        border-radius: 10px;
        border: 2px solid #fff;
        background-image: url('assets/images/p16-biosecurity.jpg');
        box-shadow: 0 6px 16px rgba(15, 26, 56, .18);
        overflow: hidden;
      }
      [data-slide="16"] .radar-photo::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(15, 26, 56, .08) 0%, rgba(15, 26, 56, .12) 45%, rgba(15, 26, 56, .78) 100%);
      }
      [data-slide="16"] .radar-photo .ph-tag {
        position: absolute;
        left: 7px;
        top: 6px;
        z-index: 1;
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1;
        color: #fff;
        padding: 4px 7px;
        border-radius: 5px;
        background: rgba(15, 26, 56, .72);
      }
      [data-slide="16"] .radar-photo .ph-cap {
        position: absolute;
        left: 7px;
        right: 7px;
        bottom: 5px;
        z-index: 1;
        font-size: 10px;
        line-height: 1.2;
        color: rgba(255, 255, 255, .88);
      }

      /* SVG animation: scan beam sweeps left/right; ghost passes through once;
         natural (static / print) state = ghost on the right, gate light green */
      [data-slide="16"] .beam {
        animation: s16-scan 2.2s ease-in-out infinite alternate;
      }
      @keyframes s16-scan {
        from { transform: translateX(0px); }
        to   { transform: translateX(136px); }
      }
      [data-slide="16"] .lamp-halo {
        transform-box: fill-box;
        transform-origin: center;
        animation: s16-lamp 1.9s ease-in-out infinite;
      }
      @keyframes s16-lamp {
        0%, 100% { opacity: .35; transform: scale(1); }
        50% { opacity: .75; transform: scale(1.28); }
      }
      [data-slide="16"].is-active .ghost-move {
        animation: s16-pass 3.5s cubic-bezier(.38, 0, .22, 1) both;
        animation-delay: .35s;
      }
      @keyframes s16-pass {
        0%   { transform: translateX(-535px); opacity: 0; }
        7%   { opacity: 1; }
        92%  { opacity: 1; }
        100% { transform: translateX(0px); opacity: 1; }
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 02 · 拆解 8 · 实用与隐患</div>
          <h1 class="slide-title">离“一键造新药”还早，但能绕开 DNA 安检的<span class="hl-red">“幽灵蛋白”</span>真吓人</h1>
          <div class="premise">上页说瓶颈是缺“生物编译器” —— <b>那它现在能用在哪、又藏着什么隐患？</b>离“一键造新药”还早；而序列全新的“幽灵蛋白”能绕开 DNA 安检，才是真正值得警惕的。</div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip" data-shared-id="shared-topic-8">
              <span class="topic-no">08</span>
              <span class="topic-name">实用与隐患</span>
              <span class="topic-sub">离一键造新药还早 · 安检绕得过去</span>
            </div>
            <div class="top-note">它已证明：AI 能造出<b>功能跟天然蛋白一样、序列却全新的蛋白</b></div>
          </div>

          <div class="main-grid">
            <!-- LEFT: practical positioning quadrant -->
            <div class="p-card">
              <div class="p-head">
                <span class="p-kicker blue">先说实话</span>
                <span class="p-title">实用定位象限图</span>
                <span class="pill pill-amber">已落地：工具零件 + 酶库</span>
              </div>
              <div class="quad-body">
                <div class="quad-y">生物复杂度 ↑</div>
                <div class="quad-plot">
                  <span class="q-axis-h lo">低 · 好落地</span>
                  <span class="q-axis-h hi">高 · 难落地</span>

                  <div class="zone-usable" data-anim="fade" style="--d:.1s">
                    <span class="zone-tag">▣ 当前可用区 · 现在真用得上</span>
                    <span class="stage-tag">粗糙内燃机阶段</span>
                  </div>

                  <div class="zone-future" data-anim="fade" style="--d:.3s">
                    <span class="f-tag">虚线框外 · 还早</span>
                    <b>人类复杂新药</b>
                    <small>“一键造新药”明天就用上？<br>目前基本没什么用。</small>
                  </div>

                  <div class="q-point cas9" data-anim="pop" style="--d:.25s">
                    <span class="dot"></span>
                    <div class="q-lab">
                      <b>Cas9 工具零件</b>
                      <small>更小巧的“刹车片” · 基因编辑辅助</small>
                    </div>
                  </div>

                  <div class="q-syn" data-shared-id="shared-kpi-chimera">
                    <div class="syn-segs"><i></i><i></i><i></i><i></i><i></i><i></i></div>
                    <div class="syn-txt">
                      <b><em>SynGenome</em> 酶库</b>
                      <small>工程菌 / 药厂酶零件 · 1200 亿字母开源</small>
                    </div>
                  </div>
                </div>
                <div class="quad-x">商业落地成熟度 →</div>
              </div>
              <div class="quad-foot">
                现阶段真正用得上：<b>帮科研人员造更顺手的基因编辑辅助工具</b>，或给化工厂 / 药厂用的工程菌<b>扩充工业酶零件库</b>。
              </div>
            </div>

            <!-- RIGHT: DNA synthesis security gate radar -->
            <div class="p-card">
              <div class="p-head">
                <span class="p-kicker red">另一面 · 隐患很真实</span>
                <span class="p-title">DNA 合成安检雷达</span>
                <span class="pill pill-red">只认已知序列 · 会失明</span>
              </div>
              <div class="radar-stage">
                <div class="radar-photo">
                  <span class="ph-tag">基因合成实验室</span>
                  <span class="ph-cap">图源：Wikimedia Commons</span>
                </div>

                <svg viewBox="0 0 900 540" preserveAspectRatio="xMidYMid meet" role="img" aria-label="幽灵蛋白穿过基因合成公司安检门，黑名单比对不到，门禁亮绿灯误放行">
                  <defs>
                    <linearGradient id="s16-gate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stop-color="#1B2A6B"/>
                      <stop offset="1" stop-color="#0F1A38"/>
                    </linearGradient>
                    <linearGradient id="s16-pillar" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stop-color="#22337A"/>
                      <stop offset="1" stop-color="#121A5D"/>
                    </linearGradient>
                    <linearGradient id="s16-beam" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stop-color="#4FD1E8" stop-opacity="0"/>
                      <stop offset=".5" stop-color="#4FD1E8" stop-opacity=".5"/>
                      <stop offset="1" stop-color="#4FD1E8" stop-opacity="0"/>
                    </linearGradient>
                    <linearGradient id="s16-ghost" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stop-color="#F7F4FF"/>
                      <stop offset="1" stop-color="#D8CFF7"/>
                    </linearGradient>
                    <linearGradient id="s16-floor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stop-color="#EDF1F8"/>
                      <stop offset="1" stop-color="#F8FAFD"/>
                    </linearGradient>
                    <filter id="s16-glow" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="7" result="b"/>
                      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                  </defs>

                  <!-- floor -->
                  <rect x="0" y="468" width="900" height="72" fill="url(#s16-floor)"/>
                  <line x1="24" y1="468" x2="876" y2="468" stroke="#D3DAE8" stroke-width="2"/>
                  <text x="450" y="511" text-anchor="middle" font-size="13.5" fill="#5E687C">安检只拿订单去比对“已知毒素 / 病毒序列”的相似度 → 序列全新的蛋白，直接比对不到</text>

                  <!-- top-left mini caption -->
                  <text x="34" y="44" font-size="12" font-weight="600" fill="#8A93A6" letter-spacing="2">GENE SYNTHESIS · SECURITY CHECK</text>

                  <!-- gate: pillars + beam -->
                  <rect x="330" y="128" width="34" height="340" rx="8" fill="url(#s16-pillar)"/>
                  <rect x="536" y="128" width="34" height="340" rx="8" fill="url(#s16-pillar)"/>
                  <rect x="342" y="152" width="4" height="300" rx="2" fill="#4FD1E8" opacity=".45"/>
                  <rect x="554" y="152" width="4" height="300" rx="2" fill="#4FD1E8" opacity=".45"/>
                  <rect x="306" y="84" width="288" height="50" rx="12" fill="url(#s16-gate)"/>
                  <rect x="306" y="84" width="288" height="50" rx="12" fill="none" stroke="#2C3F8F" stroke-width="1.5"/>
                  <text x="450" y="115" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">基因合成公司 · 安检门</text>

                  <!-- blacklist board inside gate -->
                  <rect x="374" y="148" width="152" height="98" rx="8" fill="#F7F9FC" stroke="#C9D2E3" stroke-width="1.5"/>
                  <text x="450" y="171" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0F1A38">序列黑名单</text>
                  <text x="450" y="191" text-anchor="middle" font-size="11.5" font-weight="600" fill="#BC3325">已知毒素 / 病毒序列</text>
                  <rect x="392" y="201" width="116" height="6" rx="3" fill="#D8DEEA"/>
                  <rect x="392" y="212" width="92" height="6" rx="3" fill="#D8DEEA"/>
                  <rect x="392" y="223" width="104" height="6" rx="3" fill="#D8DEEA"/>
                  <text x="450" y="240" text-anchor="middle" font-size="10.5" fill="#8A93A6">比对方式：序列相似度</text>

                  <!-- scan beam (group animated horizontally) -->
                  <g transform="translate(372, 0)">
                    <g class="beam">
                      <rect x="0" y="140" width="30" height="322" fill="url(#s16-beam)"/>
                      <rect x="14" y="140" width="2" height="322" fill="#5FD0F0" opacity=".9"/>
                    </g>
                  </g>

                  <!-- gate lamp + PASS box -->
                  <circle class="lamp-halo" cx="553" cy="162" r="15" fill="#0E8F62" opacity=".35"/>
                  <circle cx="553" cy="162" r="9" fill="#17B57A" stroke="#FFFFFF" stroke-width="2.5"/>
                  <rect x="596" y="142" width="266" height="60" rx="12" fill="#E6F5EE" stroke="#0E8F62" stroke-width="2"/>
                  <circle cx="622" cy="172" r="7" fill="#0E8F62"/>
                  <text x="639" y="180" font-size="25" font-weight="700" fill="#0E8F62">PASS（误放行）</text>
                  <text x="450" y="286" text-anchor="middle" font-size="11.5" fill="#8A93A6">扫描光束 · 来回巡检</text>

                  <!-- ghost protein: outer position = right of the gate (natural / final state) -->
                  <g transform="translate(698, 352)">
                    <g class="ghost-move">
                      <ellipse cx="0" cy="74" rx="64" ry="9" fill="#0F1A38" opacity=".10"/>

                      <!-- danger tag -->
                      <rect x="-118" y="-94" width="236" height="34" rx="17" fill="#BC3325"/>
                      <circle cx="-96" cy="-77" r="9" fill="#fff"/>
                      <g transform="translate(-96,-77)">
                        <circle cx="0" cy="-1.5" r="5.2" fill="#fff" stroke="#BC3325" stroke-width="1.6"/>
                        <circle cx="-1.9" cy="-2.2" r="1.1" fill="#BC3325"/>
                        <circle cx="1.9" cy="-2.2" r="1.1" fill="#BC3325"/>
                        <rect x="-1.5" y="1.6" width="3" height="2.2" rx=".6" fill="#BC3325"/>
                      </g>
                      <text x="14" y="-71" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF">危险功能 · 毒素 / 靶点漂移</text>

                      <!-- ghost body -->
                      <path d="M -54,10 C -62,-18 -40,-44 -10,-42 C 12,-56 44,-42 50,-16 C 68,-6 64,24 42,34 C 32,52 2,56 -16,44 C -38,50 -58,36 -54,10 Z"
                            fill="url(#s16-ghost)" stroke="#7C5CD6" stroke-width="2.5" stroke-dasharray="7 5" opacity=".97"/>
                      <!-- tangle squiggle -->
                      <path d="M -32,18 C -22,-6 -8,28 4,8 C 14,-8 22,24 34,6" fill="none" stroke="#7C5CD6" stroke-width="3" stroke-linecap="round" opacity=".55"/>
                      <!-- skull medallion -->
                      <circle cx="0" cy="-8" r="20" fill="#FFFFFF" stroke="#BC3325" stroke-width="2.5"/>
                      <g transform="translate(0,-5)">${SKULL}</g>

                      <!-- name plate -->
                      <rect x="-90" y="50" width="180" height="56" rx="11" fill="#FFFFFF" stroke="#C9D2E3" stroke-width="1.5"/>
                      <text x="0" y="72" text-anchor="middle" font-size="18" font-weight="700" fill="#0F1A38">幽灵蛋白</text>
                      <text x="0" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#BC3325">氨基酸相似度仅 20%</text>
                    </g>
                  </g>

                  <!-- left-side observation note -->
                  <g>
                    <rect x="26" y="150" width="226" height="86" rx="11" fill="#FFFFFF" stroke="#F0C4BD" stroke-width="1.5"/>
                    <text x="42" y="176" font-size="12" font-weight="700" fill="#BC3325" letter-spacing="1">安检为什么会失明</text>
                    <text x="42" y="198" font-size="12.5" fill="#2B3856">序列全新、跟已知毒素 / 病毒</text>
                    <text x="42" y="218" font-size="12.5" fill="#2B3856">相似度只有 <tspan font-weight="700" fill="#BC3325">20%</tspan> → 黑名单查无此人</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
