/* ============================================================
   Slide 05 · Hyena 如何砍掉 L×L 大表（对比与 96 倍实测）
   ============================================================ */
(() => {
  /* 4×4 权重热力矩阵（承接第 4 页 W，简化到两位小数便于辨认） */
  const W = [
    [0.23, 0.43, 0.14, 0.21],
    [0.44, 0.38, 0.02, 0.16],
    [0.08, 0.19, 0.56, 0.17],
    [0.07, 0.28, 0.49, 0.16]
  ];
  const HEAT = W.map(row => row.map(v => {
    const a = (0.14 + Math.min(1, v / 0.56) * 0.72).toFixed(2);
    return `<span class="hcell" style="background:rgba(11,106,233,${a});color:${a >= 0.55 ? '#fff' : 'var(--ink)'}">${v.toFixed(2)}</span>`;
  }).join('')).join('');

  /* 32 层堆叠条：29 青 + 3 橙（第 8 / 16 / 24 层） */
  const LAYERS = Array.from({ length: 32 }, (_, i) => {
    const n = i + 1;
    const hot = (n === 8 || n === 16 || n === 24) ? ' hot' : '';
    return `<span class="mlayer${hot}"></span>`;
  }).join('');

  const TABLE = [
    {
      k: '核心中间矩阵',
      t: '<span class="mark bad">✕</span><span>必须算出 <b>L×L 稠密矩阵</b></span>',
      h: '<span class="mark good">✓</span><span><b>没有</b> L×L 稠密矩阵</span>',
      cls: 'big'
    },
    {
      k: '关键运算',
      t: '<span class="mark bad">✕</span><span>L² 个点积 + exp + softmax 归一化</span>',
      h: '<span class="mark good">✓</span><span>逐元素门控 O(L) + FFT 长卷积 O(L log L)</span>'
    },
    {
      k: '总复杂度',
      t: '<span class="mark bad">✕</span><span class="formula red">O(L<sup>2</sup>D)</span>',
      h: '<span class="mark good">✓</span><span class="formula cyan">O(NDL(log L + D))</span><span class="tiny">N 为阶数，Evo 取 2</span>'
    },
    {
      k: '长度翻倍增幅',
      t: '<span class="grow-badge red"><i class="mini-bars"><b></b><b></b><b></b><b></b></i>约 4×</span>',
      h: '<span class="grow-badge cyan"><i class="mini-bars two"><b></b><b></b></i>约 2.1×</span>',
      cls: 'grow'
    }
  ].map(r => `
    <div class="tr${r.cls ? ' ' + r.cls : ''}">
      <div class="td dim">${r.k}</div>
      <div class="td old">${r.t}</div>
      <div class="td new">${r.h}</div>
    </div>`).join('');

  DECK.define({
    id: 5,
    section: 'PART 01 · Hyena 砍掉 L×L 大表',
    title: 'Hyena 如何砍掉 L×L 大表：三步轻量化，实测 96 倍算力差距',
    steps: 0,
    css: `
      [data-slide="5"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      /* ---------- 1. top deconstruction ---------- */
      [data-slide="5"] .decon {
        flex: 0 0 198px;
        padding: 14px 22px;
        display: flex;
        align-items: center;
        gap: 18px;
        overflow: hidden;
      }
      [data-slide="5"] .decon-left {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
      }
      [data-slide="5"] .dlabel {
        font-size: 13.5px;
        font-weight: 600;
        color: var(--red);
        letter-spacing: .02em;
        line-height: 1.1;
      }
      [data-slide="5"] .heat-wrap {
        padding: 4px;
        border-radius: 10px;
        background: #fff;
        border: 1.5px solid var(--blue-line);
        box-shadow: 0 4px 12px rgba(11, 106, 233, .12);
      }
      [data-slide="5"] .heat-grid {
        display: grid;
        grid-template-columns: repeat(4, 34px);
        grid-template-rows: repeat(4, 26px);
        gap: 2px;
      }
      [data-slide="5"] .hcell {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        font-family: 'Inter', var(--sans);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: -.02em;
      }
      [data-slide="5"] .dsub {
        font-size: 12px;
        color: var(--gray);
        line-height: 1.1;
      }
      [data-slide="5"] .arc {
        position: relative;
        flex: 0 0 106px;
        height: 122px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-slide="5"] .arc svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      [data-slide="5"] .arc-txt {
        position: relative;
        margin-top: 14px;
        text-align: center;
        font-size: 12.5px;
        line-height: 1.3;
        color: var(--blue);
        font-weight: 600;
      }
      [data-slide="5"] .arc-txt b {
        display: block;
        font-family: var(--serif);
        font-size: 19px;
        color: var(--ink);
      }
      [data-slide="5"] .hyena-pipe {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        align-items: stretch;
        gap: 10px;
      }
      [data-slide="5"] .pipe-title {
        flex: 0 0 92px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        padding-right: 6px;
      }
      [data-slide="5"] .pipe-title .t1 {
        font-family: var(--serif);
        font-size: 20px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="5"] .pipe-title .t2 {
        font-size: 12px;
        line-height: 1.3;
        color: var(--gray);
      }
      [data-slide="5"] .hstep {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        padding: 10px 12px 9px;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        border: 1.5px solid var(--sc-line, var(--blue-line));
        background: var(--sc-bg, var(--blue-soft));
      }
      [data-slide="5"] .hstep .no {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        height: 21px;
        padding: 0 8px;
        border-radius: 6px;
        background: var(--sc, var(--blue));
        color: #fff;
        font-family: 'Inter', var(--sans);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .04em;
      }
      [data-slide="5"] .hstep .name {
        font-size: 18.5px;
        font-weight: 600;
        line-height: 1.2;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="5"] .hstep .op {
        font-family: 'Inter', var(--sans);
        font-size: 16px;
        font-weight: 700;
        color: var(--sc);
        white-space: nowrap;
      }
      [data-slide="5"] .hstep .desc {
        font-size: 12.5px;
        line-height: 1.3;
        color: var(--gray);
      }
      [data-slide="5"] .hstep.c1 { --sc: #0B6AE9; --sc-bg: #EAF1FE; --sc-line: #C9DBFC; }
      [data-slide="5"] .hstep.c2 { --sc: #0E8F9C; --sc-bg: #E6F6F7; --sc-line: #BFE6EA; }
      [data-slide="5"] .hstep.c3 { --sc: #0E8F62; --sc-bg: #E6F5EE; --sc-line: #BFE3D1; }
      [data-slide="5"] .harrow {
        flex: 0 0 26px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--cyan);
        font-family: 'Inter', var(--sans);
        font-size: 22px;
        font-weight: 700;
      }

      /* ---------- 2. comparison table ---------- */
      [data-slide="5"] .cmp {
        flex: 1 1 auto;
        min-height: 0;
        padding: 10px 18px 12px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        overflow: hidden;
      }
      [data-slide="5"] .cmp-head,
      [data-slide="5"] .tr {
        display: grid;
        grid-template-columns: 200px 1fr 1fr;
        gap: 10px;
        align-items: stretch;
      }
      [data-slide="5"] .cmp-head {
        flex: 0 0 34px;
        align-items: center;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: .02em;
        color: var(--gray);
      }
      [data-slide="5"] .cmp-head .ch {
        height: 100%;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 14px;
        border-radius: 8px;
      }
      [data-slide="5"] .cmp-head .ch.old {
        background: var(--red-soft);
        color: var(--red);
      }
      [data-slide="5"] .cmp-head .ch.new {
        background: var(--cyan-soft);
        color: var(--cyan);
      }
      [data-slide="5"] .cmp-head .ch .dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: currentColor;
      }
      [data-slide="5"] .tr {
        flex: 1 1 0;
        min-height: 0;
      }
      [data-slide="5"] .td {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 0 14px;
        border-radius: 9px;
        font-size: 16px;
        line-height: 1.25;
        color: #35415C;
        min-width: 0;
      }
      [data-slide="5"] .td.dim {
        background: var(--soft);
        border: 1px solid var(--line);
        font-weight: 600;
        color: var(--ink);
        font-size: 15.5px;
      }
      [data-slide="5"] .td.old {
        background: #FFF7F5;
        border: 1px solid rgba(188, 51, 37, .22);
      }
      [data-slide="5"] .td.new {
        background: #F4FBFB;
        border: 1px solid rgba(14, 143, 156, .26);
      }
      [data-slide="5"] .td b { color: var(--ink); font-weight: 600; }
      [data-slide="5"] .mark {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: 700;
        color: #fff;
      }
      [data-slide="5"] .mark.bad { background: var(--red); }
      [data-slide="5"] .mark.good { background: var(--cyan); }
      [data-slide="5"] .formula {
        font-family: 'Inter', var(--sans);
        font-size: 19px;
        font-weight: 700;
        letter-spacing: -.01em;
      }
      [data-slide="5"] .formula.red { color: var(--red); }
      [data-slide="5"] .formula.cyan { color: var(--cyan); }
      [data-slide="5"] .tiny {
        font-size: 12px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="5"] .grow-badge {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 34px;
        padding: 0 14px 0 10px;
        border-radius: 8px;
        font-family: 'Inter', var(--sans);
        font-size: 19px;
        font-weight: 700;
      }
      [data-slide="5"] .grow-badge.red {
        background: rgba(188, 51, 37, .1);
        color: var(--red);
      }
      [data-slide="5"] .grow-badge.cyan {
        background: rgba(14, 143, 156, .1);
        color: var(--cyan);
      }
      [data-slide="5"] .mini-bars {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 18px;
      }
      [data-slide="5"] .mini-bars b {
        display: block;
        width: 5px;
        height: 100%;
        border-radius: 1px;
        background: currentColor;
      }
      [data-slide="5"] .mini-bars b:nth-child(1) { height: 35%; }
      [data-slide="5"] .mini-bars b:nth-child(2) { height: 50%; }
      [data-slide="5"] .mini-bars b:nth-child(3) { height: 70%; }
      [data-slide="5"] .mini-bars.two b:nth-child(1) { height: 55%; }
      [data-slide="5"] .mini-bars.two b:nth-child(2) { height: 78%; }

      /* ---------- 3. bottom measured bars ---------- */
      [data-slide="5"] .bottom {
        flex: 0 0 238px;
        display: grid;
        grid-template-columns: 1fr 348px;
        gap: 14px;
      }
      [data-slide="5"] .bar-card {
        padding: 12px 20px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        overflow: hidden;
      }
      [data-slide="5"] .bar-head {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      [data-slide="5"] .bar-thumb {
        flex: 0 0 56px;
        width: 56px;
        height: 38px;
        border-radius: 7px;
        border: 1px solid var(--line);
        background-image: url('assets/images/p05-compute.jpg');
      }
      [data-slide="5"] .bar-title {
        font-family: var(--serif);
        font-size: 21px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="5"] .bar-title span {
        font-family: var(--sans);
        font-size: 13px;
        font-weight: 600;
        color: var(--gray);
        letter-spacing: .02em;
        margin-left: 8px;
      }
      [data-slide="5"] .bars {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 12px;
        min-height: 0;
      }
      [data-slide="5"] .brow {
        display: grid;
        grid-template-columns: 116px 1fr 152px;
        align-items: center;
        gap: 12px;
      }
      [data-slide="5"] .bname {
        display: flex;
        flex-direction: column;
        gap: 1px;
        font-size: 16px;
        font-weight: 600;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="5"] .bname small {
        font-size: 11.5px;
        font-weight: 400;
        color: var(--gray);
      }
      [data-slide="5"] .btrack {
        position: relative;
        height: 30px;
        border-radius: 8px;
        background: #EEF2F8;
        border: 1px solid var(--line);
        overflow: hidden;
      }
      [data-slide="5"] .bfill {
        height: 100%;
        border-radius: 7px;
      }
      [data-slide="5"] .bfill.red {
        width: 100%;
        background: linear-gradient(90deg, #D8483A 0%, var(--red) 70%, #9E281C 100%);
      }
      [data-slide="5"] .bfill.cyan {
        width: 1.05%;
        min-width: 20px;
        background: linear-gradient(90deg, #18B6C4, var(--cyan));
        box-shadow: 0 0 0 1.5px rgba(14, 143, 156, .35);
      }
      [data-slide="5"] .bval {
        font-family: 'Inter', var(--sans);
        font-size: 20px;
        font-weight: 700;
        white-space: nowrap;
        line-height: 1;
      }
      [data-slide="5"] .bval.red { color: var(--red); }
      [data-slide="5"] .bval.cyan { color: var(--cyan); }
      [data-slide="5"] .bval small {
        font-family: var(--sans);
        font-size: 12px;
        font-weight: 400;
        color: var(--gray);
        margin-left: 4px;
      }
      [data-slide="5"] .badge96 {
        display: flex;
        align-items: center;
        gap: 12px;
        align-self: flex-start;
        padding: 6px 16px 6px 14px;
        border-radius: 12px;
        background: linear-gradient(135deg, #0F1A38, #16307A);
        color: #fff;
        box-shadow: 0 8px 20px rgba(15, 26, 56, .22);
      }
      [data-slide="5"] .badge96 .n {
        font-family: var(--serif);
        font-size: 40px;
        font-weight: 700;
        line-height: .95;
        color: #7FE3EC;
        white-space: nowrap;
      }
      [data-slide="5"] .badge96 .n sup {
        font-size: 55%;
        color: #fff;
      }
      [data-slide="5"] .badge96 .tx {
        font-size: 15.5px;
        font-weight: 600;
        line-height: 1.25;
        letter-spacing: .02em;
      }
      [data-slide="5"] .badge96 .tx small {
        display: block;
        font-size: 11.5px;
        font-weight: 400;
        color: #9DB9FF;
      }

      [data-slide="5"] .khook {
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="5"] .khook-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      [data-slide="5"] .khook-title {
        font-family: var(--serif);
        font-size: 19px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.15;
      }
      [data-slide="5"] .khook-top span {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .1em;
        color: var(--gray-2);
      }
      [data-slide="5"] .mlayers {
        display: flex;
        align-items: stretch;
        gap: 2px;
        height: 46px;
        padding: 5px 6px;
        border-radius: 9px;
        background: #F7F9FC;
        border: 1px solid var(--line);
      }
      [data-slide="5"] .mlayer {
        flex: 1 1 0;
        min-width: 0;
        border-radius: 2px;
        background: linear-gradient(180deg, #4CC7D1, #0E8F9C);
      }
      [data-slide="5"] .mlayer.hot {
        background: linear-gradient(180deg, #FFC165, #F97316 60%, #E85D04);
        box-shadow: 0 0 0 1px #E85D04;
      }
      [data-slide="5"] .khook-eq {
        font-size: 16.5px;
        font-weight: 600;
        color: var(--ink);
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="5"] .khook-eq b { color: var(--cyan); font-weight: 700; }
      [data-slide="5"] .khook-eq b.hot { color: #E8730C; }
      [data-slide="5"] .khook-sub {
        font-size: 12.5px;
        color: var(--gray);
        line-height: 1.35;
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 01 · 新模型破局：Hyena 砍掉 L×L 大表</div>
          <h1 class="slide-title">Hyena 三步砍掉 <span class="hl-red">L×L 大表</span>：不建表，实测 <span class="hl">96 倍算力差距</span></h1>
          <div class="premise">
            承接第 4 页：L = 4 时 Transformer 必须建出 4×4 稠密权重表 —— Hyena 不建表，只用两道长度 4 的门夹一次 FFT 长卷积
          </div>
        </div>

        <div class="content">
          <!-- 1. 顶部解构：4×4 稠密矩阵 → 三步轻量化管线 -->
          <div class="card decon">
            <div class="decon-left">
              <div class="dlabel">Transformer 必须建表</div>
              <div class="heat-wrap" data-shared-id="shared-4x4-heatmap">
                <div class="heat-grid">${HEAT}</div>
              </div>
              <div class="dsub">4×4 权重矩阵 W · 稠密 L×L</div>
            </div>

            <div class="arc">
              <svg viewBox="0 0 106 122" fill="none" aria-hidden="true">
                <path d="M8 106 C 14 44, 54 18, 96 26" stroke="#0E8F9C" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="6 7" data-anim="draw" pathLength="1"/>
                <path d="M86 18 L99 27 L84 34" stroke="#0E8F9C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <div class="arc-txt">解构<b>不建表</b></div>
            </div>

            <div class="hyena-pipe">
              <div class="pipe-title">
                <span class="t1">Hyena<br>三步管线</span>
                <span class="t2">同样处理长度 4 的序列</span>
              </div>
              <div class="hstep c1" data-anim="rise" style="--d:.15s">
                <span class="no">STEP 1 · 进场</span>
                <span class="name">长度 4 进场门控</span>
                <span class="op">O(L)</span>
                <span class="desc">逐个元素相乘 · 1 组开关向量</span>
              </div>
              <div class="harrow">→</div>
              <div class="hstep c2" data-anim="rise" style="--d:.3s">
                <span class="no">STEP 2 · 混合</span>
                <span class="name">FFT 声学长卷积</span>
                <span class="op">O(L log L)</span>
                <span class="desc">按相对距离混响历史信号</span>
              </div>
              <div class="harrow">→</div>
              <div class="hstep c3" data-anim="rise" style="--d:.45s">
                <span class="no">STEP 3 · 出场</span>
                <span class="name">长度 4 出场门控</span>
                <span class="op">O(L)</span>
                <span class="desc">另一组开关逐个相乘收尾</span>
              </div>
            </div>
          </div>

          <!-- 2. 结构化对比表 -->
          <div class="card cmp">
            <div class="cmp-head">
              <div>对比维度</div>
              <div class="ch old"><span class="dot"></span>Transformer · 标准自注意力</div>
              <div class="ch new"><span class="dot"></span>Hyena · 二阶门控长卷积</div>
            </div>
            ${TABLE}
          </div>

          <!-- 3. 底部实测条形图 + 32 层回扣 -->
          <div class="bottom">
            <div class="card bar-card">
              <div class="bar-head">
                <div class="bar-thumb img-cover"></div>
                <div class="bar-title">实测算力账单<span>L = 2048 · D = 512 · 单次乘法次数</span></div>
              </div>
              <div class="bars">
                <div class="brow">
                  <div class="bname">Transformer<small>标准注意力 L×L</small></div>
                  <div class="btrack"><div class="bfill red" data-anim="growX" style="--d:.1s"></div></div>
                  <div class="bval red">约 21 亿次<small>乘法</small></div>
                </div>
                <div class="brow">
                  <div class="bname">Hyena<small>FFT 长卷积</small></div>
                  <div class="btrack"><div class="bfill cyan" data-anim="growX" style="--d:.25s"></div></div>
                  <div class="bval cyan">约 2200 万次<small>乘法</small></div>
                </div>
              </div>
              <div class="badge96" data-anim="pop" style="--d:.55s">
                <span class="n">96<sup>×</sup></span>
                <span class="tx">倍算力差距<small>21 亿 ÷ 2200 万 ≈ 96</small></span>
              </div>
            </div>

            <div class="card khook">
              <div class="khook-top">
                <span class="khook-title">回到 32 层分工</span>
                <span>29 + 3</span>
              </div>
              <div class="mlayers" data-shared-id="shared-32-layers" aria-label="32 层堆叠：29 层 Hyena + 3 层注意力">${LAYERS}</div>
              <div class="khook-eq">32 层 = <b>29 Hyena</b> + <b class="hot">3 Attention</b></div>
              <div class="khook-sub">第 8 / 16 / 24 层保留注意力，其余 29 层全走 Hyena 长卷积。</div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
