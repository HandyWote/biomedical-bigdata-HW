/* ============================================================
   Slide 06 · 现场手算：L=4, d_k=2 五步矩阵流水线
   ============================================================ */
(() => {
  /* ---------- 数据（严格照 artical.md） ---------- */
  const Q = [
    ['1.0', '0.5'],
    ['2.0', '-1.0'],
    ['-0.5', '1.5'],
    ['0.0', '2.0']
  ];
  const K = [
    ['0.8', '-0.4'],
    ['1.2', '0.6'],
    ['-0.6', '1.0'],
    ['0.4', '0.2']
  ];
  const V = [
    ['1.0', '2.0'],
    ['0.5', '-1.0'],
    ['2.0', '0.5'],
    ['-1.0', '1.5']
  ];
  const QK = [
    ['0.6', '1.5', '-0.1', '0.5'],
    ['2.0', '1.8', '-2.2', '0.6'],
    ['-1.0', '0.3', '1.8', '0.1'],
    ['-0.8', '1.2', '2.0', '0.4']
  ];
  const S = [
    ['0.4243', '1.0607', '-0.0707', '0.3536'],
    ['1.4142', '1.2728', '-1.5556', '0.4243'],
    ['-0.7071', '0.2121', '1.2728', '0.0707'],
    ['-0.5657', '0.8485', '1.4142', '0.2828']
  ];
  const E = [
    ['1.5285', '2.8883', '0.9317', '1.4241'],
    ['4.1133', '3.5709', '0.2110', '1.5285'],
    ['0.4931', '1.2363', '3.5709', '1.0733'],
    ['0.5679', '2.3362', '4.1133', '1.3269']
  ];
  const Z = ['6.7726', '9.4237', '6.3736', '8.3443'];
  const W = [
    [0.2257, 0.4265, 0.1376, 0.2103],
    [0.4365, 0.3789, 0.0224, 0.1622],
    [0.0774, 0.1940, 0.5603, 0.1684],
    [0.0681, 0.2800, 0.4929, 0.1590]
  ];
  const OUT = [
    ['0.5039', '0.4092'],
    ['0.5086', '0.7486'],
    ['1.1266', '0.4936'],
    ['1.0349', '0.3412']
  ];

  const mkCells = (rows, opt = {}) => {
    const { hot = null, cellStyle = null } = opt;
    return rows.map((row, ri) => row.map((raw, ci) => {
      const v = typeof raw === 'number' ? raw.toFixed(4) : raw;
      const isHot = hot && hot[0] === ri && hot[1] === ci;
      const st = cellStyle ? cellStyle(raw, ri, ci) : '';
      return `<span class="mc${isHot ? ' hi' : ''}"${st ? ` style="${st}"` : ''}>${v}</span>`;
    }).join('')).join('');
  };

  const RLAB = `<div class="rlabs"><span>A</span><span>T</span><span>G</span><span>C</span></div>`;
  const CHS4 = `<div class="chs c4"><span>A</span><span>T</span><span>G</span><span>C</span></div>`;
  const CHS2 = `<div class="chs c2"><span>d1</span><span>d2</span></div>`;

  const mblk = (step, capCls, capText, gridHtml, extra = '') => `
    <div class="mblk" data-step="${step}" ${extra}>
      <div class="mcap"><span class="stag ${capCls}">${capText.split('|')[0]}</span>${capText.split('|')[1]}</div>
      <div class="mrow">
        <div class="rlabs-pad">${RLAB}</div>
        <div class="mcol">${CHS4}${gridHtml}</div>
      </div>
    </div>`;

  /* ---------- Q / K / V 初始矩阵 ---------- */
  const qkvMats = [
    { key: 'Q', name: '查询', rows: Q },
    { key: 'K', name: '键', rows: K },
    { key: 'V', name: '值', rows: V }
  ].map(m => `
    <div class="qm">
      <div class="mname"><b>${m.key}</b>${m.name}<span>4×2</span></div>
      ${CHS2}
      <div class="mx c2">${mkCells(m.rows)}</div>
    </div>`).join('');

  /* ---------- W 热力图 ---------- */
  const heatStyle = (v) => {
    const t = Math.min(1, v / 0.5603);
    const a = 0.12 + t * 0.68;
    const color = a >= 0.52 ? '#fff' : 'var(--ink)';
    return `background:rgba(11,106,233,${a.toFixed(2)});color:${color};border-color:rgba(11,106,233,.28);`;
  };

  /* ---------- 仪表盘 10×10 小格 ---------- */
  const MINI100 = Array.from({ length: 100 }, (_, i) => {
    const a = 0.26 + 0.55 * (((i * 7) % 10) / 9);
    return `<span class="mcell-mini" style="background:rgba(188,51,37,${a.toFixed(2)})"></span>`;
  }).join('');

  /* ---------- 分步说明 ---------- */
  const STEP_DESC = [
    '<span class="stag">Step 0</span>输入：4 个碱基（A/T/G/C）各自投影出 Q、K、V 三个 4×2 矩阵',
    '<span class="stag">Step 1</span>每个 Q 的行与每个 K 的行做点积 → 撑出 4×4 得分表；例：S₂₃ = [2.0, −1.0]·[−0.6, 1.0] = −2.2',
    '<span class="stag">Step 2</span>全部除以 √2 ≈ 0.7071 防止指数爆炸；例：S₂₃ = −2.2 / √2 ≈ −1.5556',
    '<span class="stag">Step 3</span>逐元素求 exp(Sᵢⱼ) 得 E，再算每行总和 Z₁–Z₄',
    '<span class="stag">Step 4</span>每行除以行和 Z，归一化得到注意力权重 W（每行相加 = 1）',
    '<span class="stag">Step 5</span>W 与 V 相乘，加权汇总出最终的 4×2 Output'
  ].map((t, i) => `<div class="sd" data-step="${i}">${t}</div>`).join('');

  DECK.define({
    id: 6,
    section: 'PART 01 · 现场手算 L×L 大表',
    title: 'L=4、d_k=2 五步手算：纯 Transformer 的算力花在哪',
    steps: 5,
    css: `
      [data-slide="6"] .content {
        display: grid;
        grid-template-columns: 1fr 520px;
        gap: 18px;
      }
      [data-slide="6"] .pipe {
        min-width: 0;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      /* ---------- step narrative bar ---------- */
      [data-slide="6"] .step-bar {
        flex: 0 0 46px;
        display: grid;
      }
      [data-slide="6"] .sd {
        grid-area: 1 / 1;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 16px;
        border-radius: 12px;
        background: #F2F6FF;
        border: 1px solid var(--blue-line);
        color: #2B3856;
        font-size: 16.5px;
        line-height: 1.25;
        white-space: nowrap;
        overflow: hidden;
      }
      [data-slide="6"] .sd .stag,
      [data-slide="6"] .mcap .stag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 24px;
        padding: 0 9px;
        border-radius: 6px;
        background: var(--blue);
        color: #fff;
        font-family: 'Inter', var(--sans);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .03em;
        flex: 0 0 auto;
        white-space: nowrap;
      }
      [data-slide="6"] .step-bar .stag { height: 26px; background: var(--ink); }
      [data-slide="6"] .sd:not(.is-shown) { transform: translateX(-10px); }

      /* ---------- matrix pipeline rows ---------- */
      [data-slide="6"] .row-card {
        position: relative;
        flex: 1 1 0;
        min-height: 0;
        padding: 10px 16px;
        display: flex;
        align-items: center;
        gap: 4px;
        overflow: hidden;
      }
      [data-slide="6"] .mblk {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      [data-slide="6"] .mcap {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 22px;
        font-size: 15px;
        font-weight: 600;
        color: #35415C;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="6"] .mcap .stag.blue { background: var(--blue); }
      [data-slide="6"] .mcap .stag.ink { background: var(--ink); }
      [data-slide="6"] .mcap .stag.cyan { background: var(--cyan); }
      [data-slide="6"] .mcap .stag.amber { background: #D97706; }
      [data-slide="6"] .mcap .stag.red { background: var(--red); }
      [data-slide="6"] .mcap .stag.green { background: var(--green); }
      [data-slide="6"] .mrow {
        display: flex;
        align-items: flex-start;
        gap: 5px;
      }
      [data-slide="6"] .rlabs-pad { padding-top: 45px; }
      [data-slide="6"] .rlabs {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      [data-slide="6"] .rlabs span {
        width: 14px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', var(--sans);
        font-size: 11px;
        font-weight: 600;
        color: var(--gray-2);
      }
      [data-slide="6"] .mcol {
        display: flex;
        flex-direction: column;
      }
      [data-slide="6"] .chs {
        display: grid;
        gap: 2px;
        height: 16px;
        margin-bottom: 3px;
        align-items: center;
      }
      [data-slide="6"] .chs span {
        text-align: center;
        font-family: 'Inter', var(--sans);
        font-size: 10.5px;
        font-weight: 600;
        color: var(--gray-2);
      }
      [data-slide="6"] .chs.c4 { grid-template-columns: repeat(4, 72px); }
      [data-slide="6"] .chs.c2 { grid-template-columns: repeat(2, 62px); }
      [data-slide="6"] .mx { display: grid; gap: 2px; }
      [data-slide="6"] .mx.c4 { grid-template-columns: repeat(4, 72px); }
      [data-slide="6"] .row-ph {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 20px;
        font-size: 15.5px;
        color: var(--gray-2);
        letter-spacing: .01em;
        opacity: 0;
        transition: opacity .35s ease;
        pointer-events: none;
        text-align: center;
      }
      [data-slide="6"][data-step="0"] .row-ph { opacity: 1; }
      [data-slide="6"] .mx.c2 { grid-template-columns: repeat(2, 62px); }
      [data-slide="6"] .mc {
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 5px;
        background: #F4F6FA;
        border: 1px solid #E3E8F2;
        font-family: 'Inter', var(--sans);
        font-weight: 600;
        font-size: 17px;
        letter-spacing: -.01em;
        color: var(--ink);
        transition: opacity .4s ease, transform .4s ease;
      }
      [data-slide="6"] .mc.hi {
        background: var(--red-soft);
        border-color: var(--red);
        color: var(--red);
        box-shadow: 0 0 0 2px rgba(188, 51, 37, .16);
      }
      [data-slide="6"] .mblk:not(.is-shown) .mc { transform: scale(.96); }

      /* arrows */
      [data-slide="6"] .pa {
        flex: 0 0 22px;
        width: 22px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', var(--sans);
        font-size: 21px;
        font-weight: 600;
        color: var(--blue);
      }
      [data-slide="6"] .pa:not(.is-shown) { transform: translateX(-6px); }

      /* QKV input block */
      [data-slide="6"] .qkv-row {
        align-items: flex-start;
        gap: 8px;
      }
      [data-slide="6"] .dl-col {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding-top: 26px;
      }
      [data-slide="6"] .dl-head {
        height: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        font-weight: 600;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="6"] .dl {
        width: 34px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        background: #fff;
        border: 1px solid var(--line);
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 17px;
      }
      [data-slide="6"] .dl.a { color: #0B6AE9; background: #EAF1FE; border-color: #C9DBFC; }
      [data-slide="6"] .dl.t { color: #0E8F62; background: #E6F5EE; border-color: #BFE3D1; }
      [data-slide="6"] .dl.g { color: #B86A05; background: #FDF3E3; border-color: #F3DFC0; }
      [data-slide="6"] .dl.c { color: #BC3325; background: #FBEBE8; border-color: #F0CFC9; }
      [data-slide="6"] .qkv-mats {
        display: flex;
        align-items: flex-start;
        gap: 10px;
      }
      [data-slide="6"] .qm {
        display: flex;
        flex-direction: column;
      }
      [data-slide="6"] .mname {
        height: 22px;
        margin-bottom: 4px;
        display: flex;
        align-items: baseline;
        gap: 5px;
        font-size: 13px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="6"] .mname b {
        font-family: var(--serif);
        font-size: 19px;
        font-weight: 700;
        color: var(--blue);
      }
      [data-slide="6"] .mname span {
        margin-left: auto;
        font-family: 'Inter', var(--sans);
        font-size: 10.5px;
        color: var(--gray-2);
      }

      /* Z row sums */
      [data-slide="6"] .zblk {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      [data-slide="6"] .zrows {
        margin-top: 45px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      [data-slide="6"] .zrow {
        height: 32px;
        padding: 0 10px;
        display: flex;
        align-items: center;
        border-radius: 6px;
        background: var(--cyan-soft);
        border: 1px solid #BFE6EA;
        font-family: 'Inter', var(--sans);
        font-size: 14.5px;
        font-weight: 600;
        color: var(--cyan);
        white-space: nowrap;
      }

      /* W heatmap shared container */
      [data-slide="6"] .heat-wrap {
        padding: 5px;
        border-radius: 10px;
        background: #fff;
        border: 1.5px solid var(--blue-line);
        box-shadow: 0 4px 12px rgba(11, 106, 233, .12);
      }
      [data-slide="6"] .heat-wrap .mc {
        border-color: rgba(11, 106, 233, .28);
      }
      [data-slide="6"] .heat-note {
        margin-top: 4px;
        font-size: 12.5px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="6"] .heat-note b { color: var(--red); font-weight: 600; }

      /* formula */
      [data-slide="6"] .calc {
        flex: 0 0 74px;
        padding: 0 18px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        border-radius: 0 12px 12px 0;
        background: linear-gradient(90deg, #F2F6FF, #fff 70%);
        border: 1px solid var(--blue-line);
        border-left: 4px solid var(--blue);
      }
      [data-slide="6"] .calc-title {
        font-size: 13.5px;
        font-weight: 600;
        color: var(--blue);
        letter-spacing: .02em;
        line-height: 1.2;
      }
      [data-slide="6"] .calc-eq {
        font-family: 'Inter', var(--sans);
        font-size: 17px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
        line-height: 1.25;
      }
      [data-slide="6"] .calc-eq b {
        color: var(--red);
        font-weight: 700;
        font-size: 19px;
      }

      /* bottom note */
      [data-slide="6"] .pipe-note {
        flex: 0 0 52px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 16px;
        border-radius: 12px;
        background: var(--red-soft);
        border: 1px solid rgba(188, 51, 37, .28);
        color: #7A2E24;
        font-size: 15.5px;
        line-height: 1.35;
        white-space: nowrap;
        overflow: hidden;
      }
      [data-slide="6"] .pipe-note b { color: var(--red); font-weight: 700; }

      /* ---------- right dashboard ---------- */
      [data-slide="6"] .dash {
        height: 100%;
        min-height: 0;
        padding: 18px 20px 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        overflow: hidden;
      }
      [data-slide="6"] .dash-head {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="6"] .dash-icon {
        width: 38px;
        height: 38px;
        flex: 0 0 auto;
        border-radius: 10px;
        background: var(--red-soft);
        border: 1px solid rgba(188, 51, 37, .3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--red);
        font-family: var(--serif);
        font-weight: 700;
        font-size: 24px;
      }
      [data-slide="6"] .dash-title {
        font-family: var(--serif);
        font-size: 24px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="6"] .dash-kicker {
        margin-left: auto;
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: .12em;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="6"] .grid-wrap {
        position: relative;
        flex: 0 0 auto;
        width: 320px;
        height: 320px;
        margin-top: 14px;
      }
      [data-slide="6"] .base-grid,
      [data-slide="6"] .ov {
        position: absolute;
        inset: 0;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: repeat(4, 1fr);
        gap: 8px;
      }
      [data-slide="6"] .gcell {
        border-radius: 12px;
        background: #F4F6FA;
        border: 1.5px solid #D8DEEA;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', var(--sans);
        font-size: 14px;
        font-weight: 600;
        color: #9AA3B5;
      }
      [data-slide="6"] .ov { pointer-events: none; }
      [data-slide="6"] .ov .oc {
        border-radius: 12px;
        opacity: .3;
        transform: scale(.84);
        transition: opacity .42s ease, transform .42s cubic-bezier(.2, .8, .2, 1);
        transition-delay: calc(var(--i) * 32ms);
      }
      [data-slide="6"] .ov.is-shown .oc { opacity: 1; transform: scale(1); }
      [data-slide="6"] .ov.s1 .oc { background: rgba(245, 158, 11, .28); }
      [data-slide="6"] .ov.s2 .oc { background: rgba(245, 158, 11, .44); }
      [data-slide="6"] .ov.s3 .oc { background: rgba(220, 82, 40, .52); }
      [data-slide="6"] .ov.s4 .oc { background: rgba(188, 51, 37, .66); }

      [data-slide="6"] .dash-eq {
        margin-top: 10px;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 36px;
        line-height: 1;
        letter-spacing: -.01em;
        color: var(--red);
      }
      [data-slide="6"] .dash-eq sup { font-size: 62%; }
      [data-slide="6"] .dash-sub {
        margin-top: 5px;
        font-size: 15px;
        color: var(--gray);
      }
      [data-slide="6"] .dash-sub b { color: var(--ink); font-weight: 600; }

      [data-slide="6"] .alert-box {
        width: 100%;
        margin-top: 10px;
        padding: 9px 14px;
        border-radius: 12px;
        background: var(--red-soft);
        border: 1.5px solid rgba(188, 51, 37, .35);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      [data-slide="6"] .alert-box .t {
        font-size: 17px;
        font-weight: 600;
        color: var(--red);
        line-height: 1.25;
      }
      [data-slide="6"] .alert-box .s {
        margin-top: 2px;
        font-size: 12.5px;
        color: #8E3A30;
      }
      [data-slide="6"] .alert-box .sq {
        flex: 0 0 auto;
        font-family: 'Inter', var(--sans);
        font-size: 25px;
        font-weight: 700;
        color: var(--red);
        white-space: nowrap;
      }

      [data-slide="6"] .mini-row {
        width: 100%;
        margin-top: 10px;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      [data-slide="6"] .mini-grid {
        flex: 0 0 auto;
        width: 148px;
        height: 148px;
        display: grid;
        grid-template-columns: repeat(10, 1fr);
        grid-template-rows: repeat(10, 1fr);
        gap: 2px;
      }
      [data-slide="6"] .mcell-mini { border-radius: 2px; display: block; }
      [data-slide="6"] .mini-text { display: flex; flex-direction: column; gap: 4px; }
      [data-slide="6"] .mini-text .big {
        font-family: var(--serif);
        font-size: 30px;
        font-weight: 700;
        line-height: 1.05;
        color: var(--red);
      }
      [data-slide="6"] .mini-text .lbl {
        font-size: 15px;
        font-weight: 600;
        color: var(--ink);
      }
      [data-slide="6"] .mini-text .sub {
        font-size: 13.5px;
        line-height: 1.35;
        color: var(--gray);
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 01 · 现场手算：算力到底花哪了</div>
          <h1 class="slide-title">4 个碱基、2 维向量：5 步手算，看清 <span class="hl-red">L×L 大表</span>从哪来</h1>
          <div class="premise">
            前提：L = 4（4 个碱基 A/T/G/C）· d<sub>k</sub> = 2（每个碱基 2 个数字）· 缩放因子 1/√2 ≈ 0.7071 —— 按 → 推进 Step 1–5
          </div>
        </div>

        <div class="content">
          <!-- left: matrix pipeline -->
          <div class="pipe">
            <div class="step-bar">${STEP_DESC}</div>

            <!-- row 1: QKV -> QK^T -> S -->
            <div class="card row-card">
              <div class="mblk qkv" data-step="0">
                <div class="mcap"><span class="stag blue">Step 0</span>输入投影：Q、K、V 三个 4×2 矩阵</div>
                <div class="mrow qkv-row">
                  <div class="dl-col" data-shared-id="shared-dna-tokens">
                    <div class="dl-head">碱基行</div>
                    <span class="dl a">A</span>
                    <span class="dl t">T</span>
                    <span class="dl g">G</span>
                    <span class="dl c">C</span>
                  </div>
                  <div class="qkv-mats">${qkvMats}</div>
                </div>
              </div>

              <div class="pa" data-step="1">→</div>

              ${mblk(1, 'red', 'Step 1|QKᵀ 两两配对得分（4×4）', `<div class="mx c4">${mkCells(QK, { hot: [1, 2] })}</div>`)}

              <div class="pa" data-step="2">→</div>

              ${mblk(2, 'amber', 'Step 2|÷ √2 ≈ 0.7071 缩放 → S', `<div class="mx c4">${mkCells(S)}</div>`)}
            </div>

            <!-- row 2: E + Z -> W -> Output -->
            <div class="card row-card">
              <div class="row-ph">按 → 继续：Step 1 算 QKᵀ → Step 2 缩放 → Step 3 exp → Step 4 权重 W → Step 5 Output</div>
              <div class="mblk" data-step="3">
                <div class="mcap"><span class="stag cyan">Step 3</span>逐元素 exp(S) → E</div>
                <div class="mrow">
                  <div class="rlabs-pad">${RLAB}</div>
                  <div class="mcol">${CHS4}<div class="mx c4">${mkCells(E)}</div></div>
                </div>
              </div>

              <div class="zblk" data-step="3">
                <div class="mcap"><span class="stag cyan">Z</span>行和</div>
                <div class="zrows">
                  ${Z.map((z, i) => `<span class="zrow">Z<sub>${i + 1}</sub> = ${z}</span>`).join('')}
                </div>
              </div>

              <div class="pa" data-step="4">→</div>

              <div class="mblk" data-step="4">
                <div class="mcap"><span class="stag ink">Step 4</span>每行 ÷ Z → 权重 W（热力图）</div>
                <div class="mrow">
                  <div class="rlabs-pad">${RLAB}</div>
                  <div class="mcol">
                    ${CHS4}
                    <div class="heat-wrap" data-shared-id="shared-4x4-heatmap">
                      <div class="mx c4">${mkCells(W, { cellStyle: heatStyle })}</div>
                    </div>
                    <div class="heat-note">附注：接龙时右上角需<b>遮罩</b>，但计算开销已发生</div>
                  </div>
                </div>
              </div>

              <div class="pa" data-step="5">→</div>

              <div class="mblk" data-step="5">
                <div class="mcap"><span class="stag green">Step 5</span>W × V → Output</div>
                <div class="mrow">
                  <div class="rlabs-pad">${RLAB}</div>
                  <div class="mcol">${CHS2}<div class="mx c2">${mkCells(OUT)}</div></div>
                </div>
              </div>
            </div>

            <!-- formula -->
            <div class="calc" data-step="5">
              <div class="calc-title">Step 5 · Output₁₁ = W 第一行 × V 第一列</div>
              <div class="calc-eq">0.2257×1.0 + 0.4265×0.5 + 0.1376×2.0 + 0.2103×(−1.0) = <b>0.5039</b></div>
            </div>

            <div class="pipe-note">
              <span>每一步都在和 L² 硬刚：哪怕只有 4 个碱基，也必须实打实建出完整的 L×L 中间矩阵 —— 这就是纯 Transformer 在长序列上算力爆炸的根源。</span>
            </div>
          </div>

          <!-- right: fixed alarm dashboard -->
          <div class="card dash">
            <div class="dash-head">
              <div class="dash-icon">!</div>
              <div class="dash-title">L×L 网格膨胀警报器</div>
              <div class="dash-kicker">L² ALERT</div>
            </div>

            <div class="grid-wrap">
              <div class="base-grid">
                ${Array.from({ length: 16 }, (_, i) => `<span class="gcell">${i + 1}</span>`).join('')}
              </div>
              ${[1, 2, 3, 4].map(s => `
                <div class="ov s${s}" data-step="${s}">
                  ${Array.from({ length: 16 }, (_, i) => `<span class="oc" style="--i:${i}"></span>`).join('')}
                </div>`).join('')}
            </div>

            <div class="dash-eq">O(L<sup>2</sup>d)</div>
            <div class="dash-sub">当前 L = 4 → <b>4 × 4 = 16 格</b>，每步都在填满它</div>

            <div class="alert-box">
              <div>
                <div class="t">序列翻 10 倍，格子变 100 倍</div>
                <div class="s">L×L 随长度平方级膨胀，卡死在 O(L²d)</div>
              </div>
              <div class="sq">16 → 100</div>
            </div>

            <div class="mini-row">
              <div class="mini-grid">${MINI100}</div>
              <div class="mini-text">
                <span class="big">10 × 10 = 100 格</span>
                <span class="lbl">长度翻 10 倍后的 L×L 表</span>
                <span class="sub">同样的计算步骤要重复 100 格；<br>序列越长，爆炸越猛。</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
