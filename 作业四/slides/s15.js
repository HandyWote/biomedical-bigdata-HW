/* ============================================================
   Slide 15 · 支线 · 我们的判断：概率真相
   17% 和 50% 仍是提高赔率后的抽奖
   ============================================================ */
(() => {
  const leftCells = Array.from({ length: 100 }, (_, i) =>
    `<span class="wf-cell ${i < 17 ? 'eff' : 'waste'}"></span>`
  ).join('');

  const rightCells = Array.from({ length: 100 }, (_, i) => {
    const cls = i === 39 ? 'gold' : (i < 50 ? 'eff-cyan' : 'waste');
    return `<span class="wf-cell ${cls}"></span>`;
  }).join('');

  DECK.define({
    id: 15,
    section: 'PART 02 · 支线 · 我们的判断：概率真相',
    title: '17% 和 50% 仍是提高赔率后的抽奖',
    steps: 0,
    css: `
      [data-slide="15"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #FFFCF7 100%);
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
      [data-slide="15"] .topic-kicker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 10px;
        border-radius: 8px;
        background: var(--amber);
        color: #fff;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .04em;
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
        padding: 18px 22px 16px;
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
        min-width: 0;
      }
      [data-slide="15"] .kpi-badge {
        flex: 0 0 auto;
        width: 118px;
        height: 72px;
        border-radius: 15px;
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
        font-size: 32px;
        line-height: 1;
        letter-spacing: -.02em;
      }
      [data-slide="15"] .kpi-badge .lbl {
        margin-top: 5px;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .03em;
        line-height: 1;
        opacity: .92;
      }
      [data-slide="15"] .panel-meta {
        min-width: 0;
      }
      [data-slide="15"] .panel-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="15"] .panel-sub {
        margin-top: 5px;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="15"] .panel-stats {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 15px;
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
        font-size: 21px;
        color: var(--ink);
      }
      [data-slide="15"] .stat b.blue { color: var(--blue); }
      [data-slide="15"] .stat b.cyan { color: var(--cyan); }
      [data-slide="15"] .stat span {
        margin-top: 4px;
        font-size: 11.5px;
        color: var(--gray-2);
      }
      [data-slide="15"] .wf-body {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 14px;
        display: flex;
        align-items: stretch;
        gap: 16px;
      }
      [data-slide="15"] .wf-shared-wrap {
        flex: 0 0 auto;
        align-self: flex-start;
        padding: 10px;
        border-radius: 14px;
        border: 1.5px solid var(--blue-line);
        background: linear-gradient(160deg, #F4F8FF, #FFFFFF);
      }
      [data-slide="15"] .wf-grid-wrap {
        flex: 0 0 auto;
        align-self: flex-start;
        padding: 10px;
        border-radius: 14px;
        border: 1.5px solid #CBE7E3;
        background: linear-gradient(160deg, #F2FBFA, #FFFFFF);
      }
      [data-slide="15"] .wf-grid {
        display: grid;
        grid-template-columns: repeat(10, 44px);
        grid-template-rows: repeat(10, 44px);
        gap: 5px;
      }
      [data-slide="15"] .wf-cell {
        width: 44px;
        height: 44px;
        border-radius: 7px;
      }
      [data-slide="15"] .wf-cell.eff {
        background: linear-gradient(145deg, #0B6AE9, #3A8EFF);
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .12), 0 3px 8px rgba(11, 106, 233, .16);
      }
      [data-slide="15"] .wf-cell.eff-cyan {
        background: linear-gradient(145deg, #0E8F9C, #25B6B8);
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .12), 0 3px 8px rgba(14, 143, 156, .16);
      }
      [data-slide="15"] .wf-cell.waste {
        background: #E9EDF4;
        box-shadow: inset 0 0 0 1px rgba(138, 147, 166, .12);
      }
      [data-slide="15"] .wf-cell.gold {
        background: linear-gradient(145deg, #E09612, #FFD36A);
        box-shadow: inset 0 -3px 0 rgba(120, 70, 0, .18), 0 0 14px rgba(242, 178, 76, .65);
        position: relative;
        z-index: 2;
      }
      [data-slide="15"] .grid-cap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        font-size: 11px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="15"] .grid-cap b { color: var(--blue); font-weight: 600; }
      [data-slide="15"] .grid-cap.cyan b { color: var(--cyan); }
      [data-slide="15"] .wf-side {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 12px;
        padding-top: 2px;
      }
      [data-slide="15"] .side-quote {
        padding: 12px 14px;
        border-radius: 12px;
        border: 1px dashed #C9DBFC;
        background: #F7FAFF;
        font-size: 12.5px;
        line-height: 1.45;
        color: #35415C;
      }
      [data-slide="15"] .side-quote b { color: var(--ink); font-weight: 600; }
      [data-slide="15"] .side-stat {
        padding: 14px 15px 13px;
        border-radius: 14px;
        background: var(--soft);
        border: 1px solid var(--line);
      }
      [data-slide="15"] .big-waste {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 48px;
        line-height: 1;
        letter-spacing: -.03em;
        color: #7C879B;
      }
      [data-slide="15"] .big-waste small {
        margin-left: 2px;
        font-size: 20px;
        font-weight: 600;
        letter-spacing: 0;
      }
      [data-slide="15"] .side-stat p {
        margin: 8px 0 0;
        font-size: 13px;
        line-height: 1.45;
        color: var(--gray);
      }
      [data-slide="15"] .side-stat p b {
        color: var(--ink);
        font-weight: 600;
      }
      [data-slide="15"] .evo-callout {
        position: relative;
        padding: 13px 14px 12px 16px;
        border-radius: 12px;
        background: linear-gradient(180deg, #FFF9EC, #FDF3E3);
        border: 1.5px solid #ECC98A;
        box-shadow: 0 8px 18px rgba(184, 106, 5, .10);
      }
      [data-slide="15"] .evo-callout::before {
        content: '';
        position: absolute;
        left: -9px;
        top: 28px;
        width: 16px;
        height: 16px;
        background: #FFF9EC;
        border-left: 1.5px solid #ECC98A;
        border-bottom: 1.5px solid #ECC98A;
        transform: rotate(45deg);
      }
      [data-slide="15"] .evo-line {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.3;
        color: #7A4A06;
        white-space: nowrap;
      }
      [data-slide="15"] .evo-line b {
        font-family: 'Inter', var(--sans);
        font-size: 16px;
        font-weight: 700;
        color: #9A5600;
        letter-spacing: .01em;
      }
      [data-slide="15"] .evo-callout p {
        margin: 7px 0 0;
        font-size: 12.5px;
        line-height: 1.45;
        color: #7B5C2A;
        font-weight: 400;
      }
      [data-slide="15"] .judge-note {
        padding: 12px 14px;
        border-radius: 12px;
        background: #fff;
        border: 1px solid var(--line);
        font-size: 12.5px;
        line-height: 1.45;
        color: var(--gray);
      }
      [data-slide="15"] .judge-note b { color: var(--ink); font-weight: 600; }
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
        font-size: 19px;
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
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · PART 02 · 我们的判断：概率真相</div>
          <h1 class="slide-title">17% 和 50% 的成功率，本质还是<span class="hl">“提高赔率后的抽奖”</span></h1>
          <div class="premise">
            Result 3 的 <b>84 个候选约 17% 有效</b>、Result 2 的解毒候选 <b>约 50% 救活</b> —— 这不是“指哪打哪”：另外 83% / 50% 是废品，<b>EvoAT2 是盲抽碰上的彩蛋</b>。
          </div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip">
              <span class="topic-kicker">支线 · 我们的判断</span>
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
                <div class="kpi-badge b17">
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
                <div class="wf-shared-wrap" data-shared-id="shared-17pct">
                  <div class="wf-grid">${leftCells}</div>
                  <div class="grid-cap"><span><b>17</b> 格有效</span><span>比例示意 · 每 100 格</span></div>
                </div>
                <div class="wf-side">
                  <div class="side-stat">
                    <div class="big-waste">83<small>%</small></div>
                    <p><b>每 100 格里 83 格</b>是塞进细胞毫无用处的废品；有效只是少数。</p>
                  </div>
                  <div class="judge-note">
                    论文报告的是<b>实测候选的有效比例</b>，不是模型每次都能稳定产出功能蛋白。
                  </div>
                  <div class="side-quote">
                    <b>从近乎零到 17%：</b>模型把中奖赔率拉高了，但没有改变“先抽、再筛”的本质。
                  </div>
                </div>
              </div>
            </div>

            <div class="wf-panel right">
              <div class="panel-top">
                <div class="kpi-badge b50">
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
                <div class="wf-grid-wrap">
                  <div class="wf-grid">${rightCells}</div>
                  <div class="grid-cap cyan"><span><b>50</b> 格有效</span><span>比例示意 · 每 100 格</span></div>
                </div>
                <div class="wf-side">
                  <div class="evo-callout">
                    <div class="evo-line"><b>EvoAT2</b>（盲抽碰上的彩蛋）</div>
                    <p>不是下令“造广谱”造出来的，而是先拉高合格率、再盲抽 + 湿实验筛出的好彩头。</p>
                  </div>
                  <div class="side-stat">
                    <div class="big-waste">50<small>%</small></div>
                    <p><b>另一半候选是废品</b>；50% 只说明中奖赔率更高，不代表每次产出都带功能。</p>
                  </div>
                  <div class="side-quote">
                    <b>EvoAT2 的广谱是筛选结果：</b>不是模型听懂了“造一个广谱版”，而是先拉高合格率后的盲抽彩蛋。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="takeaway">
            <span class="mark">!</span>
            <span>从盲猜近乎为零拉高到 <b>17%–50%</b>，依然是抽奖：<b>并非必中，更非必更优</b></span>
          </div>
        </div>
      </div>
    `
  });
})();
