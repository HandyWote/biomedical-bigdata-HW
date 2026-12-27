/* ============================================================
   Slide 15 · 拆解 5【别被概率骗了】：17% 和 50% 仍是提高赔率后的抽奖
   ============================================================ */
(() => {
  const buildCells = () => {
    const left = [];
    const right = [];
    // 入场顺序：先铺灰色废品（先看到大量失败），再亮有效格（少数成功），最后金色彩蛋
    const wasteDelay = i => 300 + Math.floor(i / 10) * 90 + (i % 10) * 14;
    for (let i = 0; i < 100; i++) {
      const isEff = i < 17;
      left.push(`<div class="wf-cell ${isEff ? 'eff' : 'waste'}" style="--d:${isEff ? 1050 + i * 22 : wasteDelay(i)}ms"></div>`);
    }
    for (let i = 0; i < 100; i++) {
      const isEff = i < 50;
      const cls = i === 39 ? 'gold' : (isEff ? 'eff-cyan' : 'waste');
      const d = i === 39 ? 2450 : (isEff ? 1250 + i * 22 : wasteDelay(i) + 80);
      right.push(`<div class="wf-cell ${cls}" style="--d:${d}ms"></div>`);
    }
    return { left: left.join(''), right: right.join('') };
  };
  const cells = buildCells();

  DECK.define({
    id: 15,
    section: 'PART 02 · 拆解 5',
    title: '别被概率骗了：17% 和 50% 依然是提高赔率后的抽奖',
    steps: 0,
    css: `
      [data-slide="15"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
      }
      [data-slide="15"] .eyebrow {
        color: var(--amber);
      }
      [data-slide="15"] .eyebrow::before {
        background: var(--amber);
      }
      [data-slide="15"] .slide-title .hl {
        color: var(--amber);
      }
      [data-slide="15"] .premise {
        border-left-color: var(--amber);
        background: var(--amber-soft);
        color: #4A3A20;
      }
      [data-slide="15"] .premise b {
        color: #6E4300;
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
        border: 1.5px solid #F0D4A8;
        background: linear-gradient(90deg, #FDF3E3, #FFFBF4);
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
        background: var(--amber);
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
        border-left: 1px solid #E7C692;
        font-size: 14px;
        font-weight: 600;
        color: var(--amber);
        line-height: 1;
      }
      [data-slide="15"] .legend {
        display: flex;
        align-items: center;
        gap: 18px;
        font-size: 14px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="15"] .legend span {
        display: inline-flex;
        align-items: center;
        gap: 7px;
      }
      [data-slide="15"] .legend i {
        display: inline-block;
        width: 14px;
        height: 14px;
        border-radius: 4px;
      }
      [data-slide="15"] .legend .lg-eff { background: var(--blue); }
      [data-slide="15"] .legend .lg-cyan { background: var(--cyan); }
      [data-slide="15"] .legend .lg-waste { background: #DCE2EC; }
      [data-slide="15"] .legend .lg-gold { background: #F2B24C; box-shadow: 0 0 0 2px #FFF3DC; }
      [data-slide="15"] .wf-row {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 26px;
      }
      [data-slide="15"] .wf-panel {
        position: relative;
        min-height: 0;
        padding: 20px 22px 18px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background: #fff;
        box-shadow: var(--shadow);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="15"] .wf-panel::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        height: 4px;
        background: var(--blue);
      }
      [data-slide="15"] .wf-panel.right::before {
        background: var(--cyan);
      }
      [data-slide="15"] .panel-top {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      [data-slide="15"] .kpi-badge {
        flex: 0 0 auto;
        width: 124px;
        height: 76px;
        border-radius: 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #fff;
        background: linear-gradient(135deg, #0B6AE9, #2F8BFF);
        box-shadow: 0 10px 22px rgba(11, 106, 233, .24);
      }
      [data-slide="15"] .kpi-badge.b50 {
        background: linear-gradient(135deg, #0E8F9C, #25B6B8);
        box-shadow: 0 10px 22px rgba(14, 143, 156, .24);
      }
      [data-slide="15"] .kpi-badge .num {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 34px;
        line-height: 1;
        letter-spacing: -.02em;
      }
      [data-slide="15"] .kpi-badge .lbl {
        margin-top: 5px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1;
        opacity: .92;
      }
      [data-slide="15"].is-active .kpi-badge {
        animation: s15-badge .72s cubic-bezier(.2, .85, .25, 1.15) both;
        animation-delay: var(--bd, 0ms);
      }
      [data-slide="15"] .kpi-badge.b50 {
        --bd: 110ms;
      }
      [data-slide="15"] .panel-meta {
        min-width: 0;
      }
      [data-slide="15"] .panel-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 24px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="15"] .panel-sub {
        margin-top: 6px;
        font-size: 14px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="15"] .panel-stats {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      [data-slide="15"] .stat {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        line-height: 1.15;
        white-space: nowrap;
      }
      [data-slide="15"] .stat b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 22px;
        color: var(--ink);
      }
      [data-slide="15"] .stat b.blue { color: var(--blue); }
      [data-slide="15"] .stat b.cyan { color: var(--cyan); }
      [data-slide="15"] .stat span {
        margin-top: 4px;
        font-size: 12px;
        color: var(--gray-2);
      }
      [data-slide="15"] .wf-body {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 16px;
        display: flex;
        align-items: flex-start;
        gap: 18px;
      }
      [data-slide="15"] .wf-grid {
        flex: 0 0 auto;
        display: grid;
        grid-template-columns: repeat(10, 46px);
        grid-template-rows: repeat(10, 46px);
        gap: 6px;
      }
      [data-slide="15"] .wf-cell {
        width: 46px;
        height: 46px;
        border-radius: 8px;
        position: relative;
      }
      [data-slide="15"] .wf-cell.eff {
        background: linear-gradient(145deg, #0B6AE9, #2F8BFF);
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .12);
      }
      [data-slide="15"] .wf-cell.eff-cyan {
        background: linear-gradient(145deg, #0E8F9C, #25B6B8);
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .12);
      }
      [data-slide="15"] .wf-cell.waste {
        background: #E9EDF4;
        box-shadow: inset 0 0 0 1px rgba(138, 147, 166, .12);
      }
      [data-slide="15"] .wf-cell.gold {
        background: linear-gradient(145deg, #E09612, #FFD36A);
        box-shadow: inset 0 -3px 0 rgba(120, 70, 0, .18), 0 0 14px rgba(242, 178, 76, .55);
        z-index: 2;
      }
      [data-slide="15"].is-active .wf-cell {
        animation: s15-fill .34s cubic-bezier(.2, .85, .3, 1.15) var(--d, 0ms) both;
      }
      [data-slide="15"].is-active .wf-cell.gold {
        animation:
          s15-fill .34s cubic-bezier(.2, .85, .3, 1.15) var(--d, 0ms) both,
          s15-gold .6s ease-in-out 3.05s 3;
      }
      [data-slide="15"] .wf-side {
        flex: 1 1 auto;
        min-width: 0;
        padding-top: 2px;
      }
      [data-slide="15"] .side-stat {
        padding: 16px 16px 15px;
        border-radius: 14px;
        background: var(--soft);
        border: 1px solid var(--line);
      }
      [data-slide="15"] .big-waste {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 56px;
        line-height: 1;
        letter-spacing: -.03em;
        color: #7C879B;
      }
      [data-slide="15"] .big-waste small {
        margin-left: 2px;
        font-size: 22px;
        font-weight: 600;
        letter-spacing: 0;
      }
      [data-slide="15"] .side-stat p {
        margin: 9px 0 0;
        font-size: 14px;
        line-height: 1.5;
        color: var(--gray);
      }
      [data-slide="15"] .side-stat p b {
        color: var(--ink);
        font-weight: 600;
      }
      [data-slide="15"] .right .wf-side {
        padding-top: 135px;
      }
      [data-slide="15"] .evo-callout {
        position: relative;
        padding: 14px 14px 12px 16px;
        border-radius: 12px;
        background: linear-gradient(180deg, #FFF9EC, #FDF3E3);
        border: 1.5px solid #ECC98A;
        box-shadow: 0 8px 18px rgba(184, 106, 5, .10);
      }
      [data-slide="15"] .evo-callout::before {
        content: '';
        position: absolute;
        left: -9px;
        top: 34px;
        width: 16px;
        height: 16px;
        background: #FFF9EC;
        border-left: 1.5px solid #ECC98A;
        border-bottom: 1.5px solid #ECC98A;
        transform: rotate(45deg);
      }
      [data-slide="15"] .evo-line {
        font-size: 15px;
        font-weight: 600;
        line-height: 1.25;
        color: #7A4A06;
        white-space: nowrap;
      }
      [data-slide="15"] .evo-line b {
        font-family: 'Inter', var(--sans);
        font-size: 17px;
        font-weight: 700;
        color: #9A5600;
        letter-spacing: .01em;
      }
      [data-slide="15"] .evo-callout p {
        margin: 8px 0 0;
        font-size: 13px;
        line-height: 1.45;
        color: #7B5C2A;
        font-weight: 400;
      }
      [data-slide="15"] .takeaway {
        flex: 0 0 auto;
        min-height: 52px;
        padding: 10px 22px;
        border-radius: 12px;
        background: linear-gradient(90deg, #0F1A38, #1B2B74);
        color: #fff;
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: 20px;
        font-weight: 600;
        line-height: 1.35;
        letter-spacing: .01em;
        box-shadow: 0 10px 22px rgba(15, 26, 56, .16);
      }
      [data-slide="15"] .takeaway .mark {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: var(--amber);
        color: #fff;
        font-size: 17px;
        font-weight: 700;
      }
      [data-slide="15"] .takeaway b {
        color: #FFD36A;
        font-weight: 700;
      }
      @keyframes s15-badge {
        0% { transform: scale(.78); }
        55% { transform: scale(1.1); }
        100% { transform: scale(1); }
      }
      @keyframes s15-fill {
        0% { opacity: .12; transform: scale(.4); }
        70% { opacity: 1; transform: scale(1.06); }
        100% { opacity: 1; transform: scale(1); }
      }
      @keyframes s15-gold {
        0%, 100% {
          transform: scale(1);
          box-shadow: inset 0 -3px 0 rgba(120, 70, 0, .18), 0 0 14px rgba(242, 178, 76, .55);
        }
        50% {
          transform: scale(1.13);
          box-shadow: inset 0 -3px 0 rgba(120, 70, 0, .18), 0 0 0 3px #fff, 0 0 28px rgba(242, 178, 76, .95);
        }
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 02 · 拆解 5 · 别被概率骗了</div>
          <h1 class="slide-title">17% 和 50% 的成功率，本质还是<span class="hl">“提高赔率后的抽奖”</span></h1>
          <div class="premise">
            拆解 2 说它只在细菌好使 —— <b>那在细菌里的成功率有多高？</b>第 8 页成绩单里的 <b>17%</b> 与 <b>50%</b> 背后，是 83 格到 50 格的废品；EvoAT2 是盲抽碰上的彩蛋，不是下令造出来的。
          </div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip" data-shared-id="shared-topic-5">
              <span class="topic-no">05</span>
              <span class="topic-name">别被概率骗了</span>
              <span class="topic-sub">成功率 ≠ 必中 · 更非必更优</span>
            </div>
            <div class="legend">
              <span><i class="lg-eff"></i>抗 CRISPR 有效 17 格</span>
              <span><i class="lg-cyan"></i>配对解毒有效 50 格</span>
              <span><i class="lg-waste"></i>灰色废品</span>
              <span><i class="lg-gold"></i>EvoAT2 彩蛋</span>
            </div>
          </div>

          <div class="wf-row">
            <div class="wf-panel left">
              <div class="panel-top">
                <div class="kpi-badge b17" data-shared-id="shared-kpi-17">
                  <span class="num">17%</span>
                  <span class="lbl">抗 CRISPR 有效</span>
                </div>
                <div class="panel-meta">
                  <div class="panel-name">左阵 · 抗 CRISPR 刹车片</div>
                  <div class="panel-sub">84 个候选里约 17% 真能拦住 Cas9</div>
                </div>
                <div class="panel-stats">
                  <div class="stat"><b class="blue">17</b><span>格有效</span></div>
                  <div class="stat"><b>83</b><span>格废品</span></div>
                </div>
              </div>
              <div class="wf-body">
                <div class="wf-grid">${cells.left}</div>
                <div class="wf-side">
                  <div class="side-stat">
                    <div class="big-waste">83<small>%</small></div>
                    <p><b>每 100 格里 83 格</b>是塞进细胞毫无用处的废品；有效只是少数。</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="wf-panel right">
              <div class="panel-top">
                <div class="kpi-badge b50" data-shared-id="shared-kpi-50">
                  <span class="num">50%</span>
                  <span class="lbl">配对解毒有效</span>
                </div>
                <div class="panel-meta">
                  <div class="panel-name">右阵 · 配对解毒</div>
                  <div class="panel-sub">AI 假毒药逼出的解药约一半能救活细菌</div>
                </div>
                <div class="panel-stats">
                  <div class="stat"><b class="cyan">50</b><span>格有效</span></div>
                  <div class="stat"><b>50</b><span>格废品</span></div>
                </div>
              </div>
              <div class="wf-body">
                <div class="wf-grid">${cells.right}</div>
                <div class="wf-side">
                  <div class="evo-callout">
                    <div class="evo-line"><b>EvoAT2</b>（盲抽碰上的彩蛋）</div>
                    <p>不是下令“造广谱”造出来的，而是先拉高合格率、再盲抽 + 湿实验筛出的好彩头。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="takeaway">
            <span class="mark">!</span>
            <span>从 <b>0.001%</b> 拉高到 <b>17%–50%</b>，依然是抽奖，并非必中更非必更优</span>
          </div>
        </div>
      </div>
    `
  });
})();
