/* ============================================================
   Slide 09 · 核心成绩单：四样硬产出（2×2 微型图表面板）
   ============================================================ */
(() => {
  /* 面板 1 环形仪表盘：17% */
  const R = 54;
  const CIRC = 2 * Math.PI * R;
  const ARC17 = (CIRC * 0.17).toFixed(2);

  /* 面板 4 多色混血链条：14 段不同来源片段 */
  const CHAIN = [
    { c: '#0B6AE9', s: 'ATG' },
    { c: '#0E8F9C', s: 'CGT' },
    { c: '#0E8F62', s: 'AAC' },
    { c: '#B86A05', s: 'TTG' },
    { c: '#BC3325', s: 'GCA' },
    { c: '#6B5BD2', s: 'CTG' },
    { c: '#D9482F', s: 'AAG' },
    { c: '#1B8FB8', s: 'TCC' },
    { c: '#7A9E1E', s: 'GAT' },
    { c: '#C2571A', s: 'CTA' },
    { c: '#8E4FA8', s: 'AGG' },
    { c: '#0E7C86', s: 'TTC' },
    { c: '#A8324A', s: 'CGA' },
    { c: '#3B6FD4', s: 'TAA' }
  ].map(x => `<span style="background:${x.c}">${x.s}</span>`).join('');

  const DB_ICON = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="32" cy="14" rx="20" ry="8"/>
    <path d="M12 14v13c0 4.4 9 8 20 8s20-3.6 20-8V14"/>
    <path d="M12 27v13c0 4.4 9 8 20 8s20-3.6 20-8V27"/>
    <path d="M12 40v10c0 4.4 9 8 20 8s20-3.6 20-8V40"/>
  </svg>`;

  DECK.define({
    id: 9,
    section: 'PART 01 · 四样硬产出成绩单',
    title: '核心成绩单：四样硬产出，每项都配微型图表与实测数据',
    steps: 0,
    css: `
      [data-slide="9"] .content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-template-rows: 1fr 1fr;
        gap: 16px;
      }
      [data-slide="9"] .panel {
        position: relative;
        min-height: 0;
        padding: 14px 18px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="9"] .panel::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 4px;
        background: var(--ac, var(--blue));
      }
      [data-slide="9"] .p1 { --ac: #BC3325; }
      [data-slide="9"] .p2 { --ac: #B86A05; }
      [data-slide="9"] .p3 { --ac: #0E8F9C; }
      [data-slide="9"] .p4 { --ac: #0B6AE9; }

      [data-slide="9"] .p-head {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="9"] .p-no {
        flex: 0 0 auto;
        width: 30px;
        height: 30px;
        border-radius: 9px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--ac);
        color: #fff;
        font-family: var(--serif);
        font-size: 18px;
        font-weight: 700;
      }
      [data-slide="9"] .p-title {
        font-family: var(--serif);
        font-size: 23px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="9"] .p-title b { color: var(--ac); }
      [data-slide="9"] .p-kick {
        margin-left: auto;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .1em;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="9"] .p-body {
        flex: 1 1 auto;
        min-height: 0;
      }

      /* ---------- panel 1 ---------- */
      [data-slide="9"] .p1-body {
        display: grid;
        grid-template-columns: 1fr 104px;
        gap: 14px;
        align-items: stretch;
      }
      [data-slide="9"] .p1-main {
        min-width: 0;
        display: grid;
        grid-template-columns: 142px 1fr;
        gap: 14px;
        align-items: stretch;
      }
      [data-slide="9"] .kpi17 {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
      }
      [data-slide="9"] .donut {
        position: relative;
        width: 132px;
        height: 132px;
      }
      [data-slide="9"] .donut svg {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
      }
      [data-slide="9"] .donut-track {
        fill: none;
        stroke: #F1E3E0;
        stroke-width: 13;
      }
      [data-slide="9"] .donut-arc {
        fill: none;
        stroke: #BC3325;
        stroke-width: 13;
        stroke-linecap: round;
        stroke-dasharray: ${ARC17} ${CIRC.toFixed(2)};
      }
      [data-slide="9"] .donut-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0;
      }
      [data-slide="9"] .donut-center .n {
        font-family: var(--serif);
        font-size: 36px;
        font-weight: 700;
        line-height: 1;
        color: var(--red);
      }
      [data-slide="9"] .donut-center .t {
        font-size: 12.5px;
        font-weight: 600;
        color: #8E3A30;
        margin-top: 2px;
      }
      [data-slide="9"] .kpi17 .cand {
        font-size: 14px;
        font-weight: 600;
        color: var(--ink);
        text-align: center;
        line-height: 1.25;
      }
      [data-slide="9"] .kpi17 .cand b { color: var(--red); font-family: 'Inter', var(--sans); font-size: 16px; }
      [data-slide="9"] .kpi17 .cand small {
        display: block;
        font-size: 11.5px;
        font-weight: 400;
        color: var(--gray);
      }
      [data-slide="9"] .flowcol {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
        min-width: 0;
      }
      [data-slide="9"] .fchip {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 7px 10px;
        border-radius: 9px;
        font-size: 14px;
        line-height: 1.25;
        font-weight: 500;
        color: #35415C;
        background: var(--soft);
        border: 1px solid var(--line);
      }
      [data-slide="9"] .fchip b { font-weight: 600; color: var(--ink); }
      [data-slide="9"] .fchip .ic {
        flex: 0 0 20px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 700;
        color: #fff;
        background: var(--gray);
      }
      [data-slide="9"] .fchip.bad {
        background: #FFF7F5;
        border-color: rgba(188, 51, 37, .22);
      }
      [data-slide="9"] .fchip.bad .ic { background: var(--red); }
      [data-slide="9"] .fchip.good {
        background: var(--green-soft);
        border-color: #BFE3D1;
        color: #0B5C40;
      }
      [data-slide="9"] .fchip.good .ic { background: var(--green); }
      [data-slide="9"] .fchip.acr {
        background: var(--red-soft);
        border-color: rgba(188, 51, 37, .3);
        color: var(--red);
        font-weight: 600;
        align-self: flex-start;
      }
      [data-slide="9"] .fchip.acr b { color: var(--red); }
      [data-slide="9"] .farrow {
        align-self: center;
        font-size: 12px;
        line-height: 1;
        color: var(--gray-2);
      }
      [data-slide="9"] .p-img {
        position: relative;
        border-radius: 10px;
        border: 1px solid var(--line);
        overflow: hidden;
        min-height: 0;
      }
      [data-slide="9"] .p1-img { background-image: url('assets/images/p07-crispr.jpg'); }
      [data-slide="9"] .p-img .cap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 3px 4px;
        background: rgba(15, 26, 56, .72);
        color: #fff;
        font-size: 9.5px;
        line-height: 1.2;
        text-align: center;
      }

      /* ---------- panel 2 ---------- */
      [data-slide="9"] .p2-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      [data-slide="9"] .nested {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 1fr 92px 1fr;
        align-items: stretch;
        gap: 4px;
      }
      [data-slide="9"] .nbox {
        padding: 11px 14px;
        border-radius: 13px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        min-width: 0;
      }
      [data-slide="9"] .nbox.poison {
        background: linear-gradient(150deg, #FFF5F2, #FFEBE5);
        border: 1.5px solid rgba(188, 51, 37, .35);
      }
      [data-slide="9"] .nbox.anti {
        background: linear-gradient(150deg, #F2FBF7, #E4F6EE);
        border: 1.5px solid rgba(14, 143, 98, .4);
      }
      [data-slide="9"] .nbox .role {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .05em;
        color: var(--gray);
      }
      [data-slide="9"] .nbox.poison .role { color: var(--red); }
      [data-slide="9"] .nbox.anti .role { color: var(--green); }
      [data-slide="9"] .nbox .role i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: currentColor;
      }
      [data-slide="9"] .nbox .bigline {
        display: flex;
        align-items: baseline;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="9"] .nbox .bigline .n {
        font-family: var(--serif);
        font-size: 38px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="9"] .nbox.poison .bigline .n { color: var(--red); }
      [data-slide="9"] .nbox.anti .bigline .n { color: var(--green); }
      [data-slide="9"] .nbox .bigline .u {
        font-size: 16px;
        font-weight: 600;
        color: var(--ink);
      }
      [data-slide="9"] .nbox .sub {
        font-size: 13px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="9"] .nbox .sub b { color: var(--ink); font-weight: 600; }
      [data-slide="9"] .nbox .gene {
        align-self: flex-start;
        padding: 3px 9px;
        border-radius: 999px;
        background: #fff;
        border: 1px solid var(--line);
        font-family: 'Inter', var(--sans);
        font-size: 12px;
        font-weight: 600;
        color: var(--ink);
      }
      [data-slide="9"] .nested-mid {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
      }
      [data-slide="9"] .nested-mid .lbl {
        font-size: 12px;
        font-weight: 600;
        color: var(--amber);
        text-align: center;
        line-height: 1.2;
      }
      [data-slide="9"] .nested-mid .arrow {
        font-family: 'Inter', var(--sans);
        font-size: 24px;
        font-weight: 700;
        color: var(--amber);
        line-height: 1;
      }
      [data-slide="9"] .wide-badge {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 9px 14px;
        border-radius: 11px;
        background: #FFF8E8;
        border: 1.5px solid rgba(184, 106, 5, .34);
      }
      [data-slide="9"] .star-pill {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 34px;
        padding: 0 13px;
        border-radius: 999px;
        background: linear-gradient(135deg, #D98A12, #B86A05);
        color: #fff;
        font-size: 15px;
        font-weight: 700;
        white-space: nowrap;
        box-shadow: 0 5px 12px rgba(184, 106, 5, .25);
      }
      [data-slide="9"] .wide-badge .txt {
        font-size: 14px;
        line-height: 1.35;
        color: #6B4304;
      }
      [data-slide="9"] .wide-badge .txt b { color: #8A5200; font-weight: 700; }

      /* ---------- panel 3 ---------- */
      [data-slide="9"] .p3-body {
        display: grid;
        grid-template-columns: 1fr 200px;
        gap: 14px;
      }
      [data-slide="9"] .rna-main {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
      }
      [data-slide="9"] .rna-vis {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;
        padding: 8px 10px;
        border-radius: 12px;
        background: linear-gradient(135deg, #F2FAFB, #F6F9FF);
        border: 1px solid var(--line);
      }
      [data-slide="9"] .vis-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
      }
      [data-slide="9"] .vis-item svg { width: 132px; height: 132px; display: block; }
      [data-slide="9"] .vis-item .lbl {
        font-size: 13.5px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="9"] .vis-plus {
        font-family: 'Inter', var(--sans);
        font-size: 26px;
        font-weight: 700;
        color: var(--cyan);
        margin-bottom: 20px;
      }
      [data-slide="9"] .rna-eq {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14.5px;
        font-weight: 600;
        color: var(--ink);
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="9"] .rna-eq .ok {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 9px;
        border-radius: 7px;
        background: var(--green-soft);
        border: 1px solid #BFE3D1;
        color: var(--green);
        font-size: 13.5px;
      }
      [data-slide="9"] .rna-eq .ok.cy {
        background: var(--cyan-soft);
        border-color: #BFE6EA;
        color: var(--cyan);
      }
      [data-slide="9"] .evoat6 {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 7px 12px;
        border-radius: 11px;
        background: var(--cyan-soft);
        border: 1.5px solid rgba(14, 143, 156, .3);
      }
      [data-slide="9"] .evoat6 .gene {
        flex: 0 0 auto;
        font-family: 'Inter', var(--sans);
        font-size: 17px;
        font-weight: 700;
        color: var(--cyan);
        line-height: 1.1;
        white-space: nowrap;
      }
      [data-slide="9"] .evoat6 .d {
        font-size: 12.5px;
        line-height: 1.35;
        color: #2C5A60;
      }
      [data-slide="9"] .p3-img { background-image: url('assets/images/p07-rna.jpg'); }

      /* ---------- panel 4 ---------- */
      [data-slide="9"] .p4-body {
        display: grid;
        grid-template-columns: 1fr 118px;
        gap: 12px;
        align-items: stretch;
      }
      [data-slide="9"] .p4-main {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      [data-slide="9"] .chimera-wrap {
        flex: 0 0 auto;
        padding: 9px 12px;
        border-radius: 12px;
        background: #F7F9FD;
        border: 1px solid var(--line);
      }
      [data-slide="9"] .chain-label {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
        font-size: 13px;
        font-weight: 600;
        color: var(--ink);
        line-height: 1.2;
      }
      [data-slide="9"] .chain-label b { color: var(--blue); }
      [data-slide="9"] .chain-label span {
        font-size: 11.5px;
        font-weight: 400;
        color: var(--gray);
      }
      [data-slide="9"] .chain {
        display: flex;
        height: 34px;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: inset 0 0 0 1px rgba(15, 26, 56, .08);
      }
      [data-slide="9"] .chain span {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-family: 'Inter', var(--sans);
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .02em;
        border-right: 1px solid rgba(255, 255, 255, .55);
      }
      [data-slide="9"] .chain span:last-child { border-right: none; }
      [data-slide="9"] .chain-sub {
        margin-top: 5px;
        font-size: 11.5px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="9"] .synth {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
        border-radius: 12px;
        background: linear-gradient(135deg, #EEF4FF, #F8FAFF);
        border: 1.5px solid var(--blue-line);
        min-width: 0;
      }
      [data-slide="9"] .synth .db {
        flex: 0 0 46px;
        width: 46px;
        height: 46px;
        color: var(--blue);
      }
      [data-slide="9"] .synth .db svg { width: 100%; height: 100%; }
      [data-slide="9"] .synth .info { min-width: 0; }
      [data-slide="9"] .synth .name {
        font-family: 'Inter', var(--sans);
        font-size: 17px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.15;
      }
      [data-slide="9"] .synth .name small {
        font-family: var(--sans);
        font-size: 11.5px;
        font-weight: 600;
        color: var(--blue);
        margin-left: 6px;
      }
      [data-slide="9"] .synth .amt {
        display: flex;
        align-items: baseline;
        gap: 5px;
        margin-top: 1px;
        white-space: nowrap;
      }
      [data-slide="9"] .synth .amt .n {
        font-family: var(--serif);
        font-size: 28px;
        font-weight: 700;
        line-height: 1;
        color: var(--blue);
      }
      [data-slide="9"] .synth .amt .u {
        font-size: 14px;
        font-weight: 600;
        color: var(--ink);
      }
      [data-slide="9"] .synth .desc {
        margin-top: 3px;
        font-size: 11.5px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="9"] .p4-img { background-image: url('assets/images/p07-dna-synth.jpg'); }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 01 · 核心成绩单：四样硬产出</div>
          <h1 class="slide-title">核心成绩单：四步流水线跑通后，交出<span class="hl">四样硬产出</span></h1>
          <div class="premise">
            四步流水线跑通了 —— <b>那它到底交出了什么？</b>四样成果全部接受活细菌实验验货，也是第二部分的全部靶子
          </div>
        </div>

        <div class="content" data-shared-id="shared-scoreboard">
          <!-- 面板 1：抗 CRISPR 刹车片 -->
          <div class="card panel p1" data-anim="rise" style="--d:.05s">
            <div class="p-head">
              <span class="p-no">1</span>
              <div class="p-title">抗 CRISPR 刹车片：<b>17% 有效</b></div>
              <div class="p-kick">ANTI-CRISPR · EvoAcr</div>
            </div>
            <div class="p-body p1-body">
              <div class="p1-main" data-shared-id="shared-kpi-17">
                <div class="kpi17">
                  <div class="donut">
                    <svg viewBox="0 0 132 132" aria-hidden="true">
                      <circle class="donut-track" cx="66" cy="66" r="${R}"/>
                      <circle class="donut-arc" cx="66" cy="66" r="${R}"/>
                    </svg>
                    <div class="donut-center">
                      <span class="n">17%</span>
                      <span class="t">有效</span>
                    </div>
                  </div>
                  <div class="cand"><b>84 个候选</b>蛋白实测<small>挑出 5 个最好用</small></div>
                </div>

                <div class="flowcol">
                  <div class="fchip acr"><span class="ic" style="background:#BC3325">A</span><span><b>EvoAcr1 / EvoAcr2</b> 全新蛋白</span></div>
                  <div class="farrow">↓ 两道常规检验都判死刑</div>
                  <div class="fchip bad"><span class="ic">✕</span><span>序列比对：<b>查无此物</b>，对不上任何已知蛋白</span></div>
                  <div class="fchip bad"><span class="ic">✕</span><span>AlphaFold：<b>结构坍塌</b>，算不出一团像样折叠</span></div>
                  <div class="farrow">↓ 但塞进活细菌</div>
                  <div class="fchip good"><span class="ic">✓</span><span><b>活细菌抑制 ✔</b>：照样把 Cas9 剪刀按得死死的</span></div>
                </div>
              </div>

              <div class="p-img img-cover p1-img"><span class="cap">CRISPR/Cas9 · 图源 Wikimedia Commons</span></div>
            </div>
          </div>

          <!-- 面板 2：毒药逼解药 -->
          <div class="card panel p2" data-anim="rise" style="--d:.25s">
            <div class="p-head">
              <span class="p-no">2</span>
              <div class="p-title">毒药逼解药：<b>50% 救活</b></div>
              <div class="p-kick">TOXIN → ANTIDOTE</div>
            </div>
            <div class="p-body p2-body" data-shared-id="shared-kpi-50">
              <div class="nested">
                <div class="nbox poison">
                  <div class="role"><i></i>AI 造毒药</div>
                  <div class="bigline"><span class="n">2/10</span><span class="u">真能毒死细菌</span></div>
                  <div class="sub">最强的一个叫 <b>EvoRelE1</b></div>
                  <span class="gene">EvoRelE1</span>
                </div>
                <div class="nested-mid">
                  <span class="lbl">反喂上文</span>
                  <span class="arrow">→</span>
                  <span class="lbl">把 AI 假毒药<br>当新题干</span>
                </div>
                <div class="nbox anti">
                  <div class="role"><i></i>AI 造解药</div>
                  <div class="bigline"><span class="n">50%</span><span class="u">真能救活</span></div>
                  <div class="sub">测试的新蛋白里约一半把中毒细菌救活</div>
                  <span class="gene">EvoAT1 – EvoAT4</span>
                </div>
              </div>
              <div class="wide-badge">
                <span class="star-pill">★ EvoAT2 广谱</span>
                <span class="txt">不光解 AI 造的毒，<b>还能顺手解掉自然界好几种不同的天然毒素</b>。</span>
              </div>
            </div>
          </div>

          <!-- 面板 3：非编码功能 RNA -->
          <div class="card panel p3" data-anim="rise" style="--d:.45s">
            <div class="p-head">
              <span class="p-no">3</span>
              <div class="p-title">非编码功能 RNA：<b>顺手包圆</b></div>
              <div class="p-kick">PROTEIN + RNA</div>
            </div>
            <div class="p-body p3-body">
              <div class="rna-main" data-shared-id="shared-kpi-rna">
                <div class="rna-vis">
                  <div class="vis-item">
                    <svg viewBox="0 0 132 132" fill="none" aria-hidden="true">
                      <path d="M30 98 C 16 72, 34 52, 52 62 C 64 69, 52 88, 42 80 C 34 73, 50 40, 74 44 C 94 47, 96 66, 84 78 C 76 86, 88 102, 102 96"
                            stroke="#0B6AE9" stroke-width="9" stroke-linecap="round"/>
                      <path d="M30 98 C 16 72, 34 52, 52 62 C 64 69, 52 88, 42 80 C 34 73, 50 40, 74 44 C 94 47, 96 66, 84 78 C 76 86, 88 102, 102 96"
                            stroke="#7FB4FF" stroke-width="3" stroke-linecap="round" opacity=".8"/>
                      <circle cx="30" cy="98" r="6" fill="#0B6AE9"/>
                      <circle cx="102" cy="96" r="6" fill="#0B6AE9"/>
                    </svg>
                    <span class="lbl">蛋白质 ✔</span>
                  </div>
                  <span class="vis-plus">+</span>
                  <div class="vis-item">
                    <svg viewBox="0 0 132 132" fill="none" aria-hidden="true">
                      <path d="M44 118 V56 C 44 26, 88 26, 88 56 V118" stroke="#0E8F9C" stroke-width="6" stroke-linecap="round"/>
                      <path d="M44 58 C 44 28, 88 28, 88 58" stroke="#4FC0CB" stroke-width="4" stroke-linecap="round" opacity=".75"/>
                      <g stroke="#0E8F9C" stroke-width="4" stroke-linecap="round" opacity=".7">
                        <line x1="44" y1="72" x2="88" y2="72"/>
                        <line x1="44" y1="86" x2="88" y2="86"/>
                        <line x1="44" y1="100" x2="88" y2="100"/>
                      </g>
                    </svg>
                    <span class="lbl">非编码 RNA ✔</span>
                  </div>
                </div>
                <div class="rna-eq">
                  <span>同一套 1D 接龙</span>
                  <span style="color:var(--gray-2)">→</span>
                  <span class="ok">蛋白 ✔</span>
                  <span class="ok cy">非编码 RNA ✔</span>
                </div>
                <div class="evoat6">
                  <div class="gene">EvoAT6</div>
                  <div class="d">全新非编码 RNA，<b>直接干活解毒</b>，塞进细菌同样成功救活。</div>
                </div>
              </div>

              <div class="p-img img-cover p3-img"><span class="cap">RNA 结构 · 图源 Wikimedia Commons</span></div>
            </div>
          </div>

          <!-- 面板 4：混血溯源 + 开源矿山 -->
          <div class="card panel p4" data-anim="rise" style="--d:.65s">
            <div class="p-head">
              <span class="p-no">4</span>
              <div class="p-title">混血溯源 + 开源矿山：<b>自证没抄袭</b></div>
              <div class="p-kick">CHIMERA · SynGenome</div>
            </div>
            <div class="p-body p4-body">
              <div class="p4-main" data-shared-id="shared-kpi-chimera">
                <div class="chimera-wrap">
                  <div class="chain-label">
                    <span><b>多色拼接链</b>：打破密码子偏好</span>
                    <span>单个蛋白片段分别拼自十几个不同天然蛋白</span>
                  </div>
                  <div class="chain">${CHAIN}</div>
                  <div class="chain-sub">字母排列更散、信息更随机，有些片段在自然界根本找不到出处 —— 证明不是背诵抄改。</div>
                </div>

                <div class="synth">
                  <div class="db">${DB_ICON}</div>
                  <div class="info">
                    <div class="name">SynGenome<small>开源数据库</small></div>
                    <div class="amt"><span class="n">1200 亿字母</span><span class="u">免费开放</span></div>
                    <div class="desc">附带几百万个预测结构，丢到网上供全世界“淘宝”。</div>
                  </div>
                </div>
              </div>
              <div class="p-img img-cover p4-img"><span class="cap">DNA 合成 · Wikimedia Commons</span></div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
