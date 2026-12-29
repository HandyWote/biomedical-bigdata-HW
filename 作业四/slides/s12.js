/* ============================================================
   Slide 12 · 支线 · 我们的判断：筛选后比例
   17% 和 50% 是筛选后的有效比例，不是生成成功率
   ============================================================ */
(() => {
  const leftCells = Array.from({ length: 100 }, (_, i) =>
    `<span class="wf-cell ${i < 17 ? 'eff' : 'waste'}"></span>`
  ).join('');

  const rightCells = Array.from({ length: 100 }, (_, i) => {
    const cls = i < 50 ? 'eff-cyan' : 'waste';
    return `<span class="wf-cell ${cls}"></span>`;
  }).join('');

  DECK.define({
    id: 12,
    section: '支线 · 我们的判断 · 筛选后比例',
    title: '17% 和 50% 是筛选后的有效比例，不是生成成功率',
    steps: 0,
    css: `
      [data-slide="12"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #FFFCF7 100%);
      }
      [data-slide="12"] .eyebrow {
        color: var(--amber);
      }
      [data-slide="12"] .eyebrow::before {
        background: var(--amber);
      }
      [data-slide="12"] .slide-title .hl {
        color: var(--amber);
      }
      [data-slide="12"] .premise {
        border-left-color: var(--amber);
        background: var(--amber-soft);
        color: #4A3A20;
      }
      [data-slide="12"] .premise b {
        color: #6E4300;
      }
      [data-slide="12"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="12"] .top-row {
        flex: 0 0 auto;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      [data-slide="12"] .topic-chip {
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
      [data-slide="12"] .topic-kicker {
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
      [data-slide="12"] .topic-name {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        letter-spacing: .01em;
      }
      [data-slide="12"] .topic-sub {
        padding-left: 12px;
        border-left: 1px solid #E7C692;
        font-size: 14px;
        font-weight: 600;
        color: var(--amber);
        line-height: 1;
      }
      [data-slide="12"] .legend {
        display: flex;
        align-items: center;
        gap: 18px;
        font-size: 14px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="12"] .legend span {
        display: inline-flex;
        align-items: center;
        gap: 7px;
      }
      [data-slide="12"] .legend i {
        display: inline-block;
        width: 14px;
        height: 14px;
        border-radius: 4px;
      }
      [data-slide="12"] .legend .lg-eff { background: var(--blue); }
      [data-slide="12"] .legend .lg-cyan { background: var(--cyan); }
      [data-slide="12"] .legend .lg-waste { background: #DCE2EC; }
      [data-slide="12"] .legend .lg-gold { background: #F2B24C; box-shadow: 0 0 0 2px #FFF3DC; }
      [data-slide="12"] .wf-row {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 26px;
      }
      [data-slide="12"] .wf-panel {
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
      [data-slide="12"] .wf-panel::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        height: 4px;
        background: var(--blue);
      }
      [data-slide="12"] .wf-panel.right::before {
        background: var(--cyan);
      }
      [data-slide="12"] .panel-top {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 16px;
        min-width: 0;
      }
      [data-slide="12"] .kpi-badge {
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
      [data-slide="12"] .kpi-badge.b50 {
        background: linear-gradient(135deg, #0E8F9C, #25B6B8);
        box-shadow: 0 10px 22px rgba(14, 143, 156, .24);
      }
      [data-slide="12"] .kpi-badge .num {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 32px;
        line-height: 1;
        letter-spacing: -.02em;
      }
      [data-slide="12"] .kpi-badge .lbl {
        margin-top: 5px;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .03em;
        line-height: 1;
        opacity: .92;
      }
      [data-slide="12"] .panel-meta {
        min-width: 0;
      }
      [data-slide="12"] .panel-name {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="12"] .panel-sub {
        margin-top: 5px;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="12"] .panel-stats {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 15px;
      }
      [data-slide="12"] .stat {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        line-height: 1.15;
        white-space: nowrap;
      }
      [data-slide="12"] .stat b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 21px;
        color: var(--ink);
      }
      [data-slide="12"] .stat b.blue { color: var(--blue); }
      [data-slide="12"] .stat b.cyan { color: var(--cyan); }
      [data-slide="12"] .stat span {
        margin-top: 4px;
        font-size: 11.5px;
        color: var(--gray-2);
      }
      [data-slide="12"] .wf-body {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 14px;
        display: flex;
        align-items: stretch;
        gap: 16px;
      }
      [data-slide="12"] .wf-shared-wrap {
        flex: 0 0 auto;
        align-self: flex-start;
        padding: 10px;
        border-radius: 14px;
        border: 1.5px solid var(--blue-line);
        background: linear-gradient(160deg, #F4F8FF, #FFFFFF);
      }
      [data-slide="12"] .wf-grid-wrap {
        flex: 0 0 auto;
        align-self: flex-start;
        padding: 10px;
        border-radius: 14px;
        border: 1.5px solid #CBE7E3;
        background: linear-gradient(160deg, #F2FBFA, #FFFFFF);
      }
      [data-slide="12"] .wf-grid {
        display: grid;
        grid-template-columns: repeat(10, 44px);
        grid-template-rows: repeat(10, 44px);
        gap: 5px;
      }
      [data-slide="12"] .wf-cell {
        width: 44px;
        height: 44px;
        border-radius: 7px;
      }
      [data-slide="12"] .wf-cell.eff {
        background: linear-gradient(145deg, #0B6AE9, #3A8EFF);
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .12), 0 3px 8px rgba(11, 106, 233, .16);
      }
      [data-slide="12"] .wf-cell.eff-cyan {
        background: linear-gradient(145deg, #0E8F9C, #25B6B8);
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .12), 0 3px 8px rgba(14, 143, 156, .16);
      }
      [data-slide="12"] .wf-cell.waste {
        background: #E9EDF4;
        box-shadow: inset 0 0 0 1px rgba(138, 147, 166, .12);
      }
      [data-slide="12"] .wf-cell.gold {
        background: linear-gradient(145deg, #E09612, #FFD36A);
        box-shadow: inset 0 -3px 0 rgba(120, 70, 0, .18), 0 0 14px rgba(242, 178, 76, .65);
        position: relative;
        z-index: 2;
      }
      [data-slide="12"] .grid-cap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        font-size: 11px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="12"] .grid-cap b { color: var(--blue); font-weight: 600; }
      [data-slide="12"] .grid-cap.cyan b { color: var(--cyan); }
      [data-slide="12"] .wf-side {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 12px;
        padding-top: 2px;
      }
      [data-slide="12"] .side-quote {
        padding: 12px 14px;
        border-radius: 12px;
        border: 1px dashed #C9DBFC;
        background: #F7FAFF;
        font-size: 12.5px;
        line-height: 1.45;
        color: #35415C;
      }
      [data-slide="12"] .side-quote b { color: var(--ink); font-weight: 600; }
      [data-slide="12"] .side-stat {
        padding: 14px 15px 13px;
        border-radius: 14px;
        background: var(--soft);
        border: 1px solid var(--line);
      }
      [data-slide="12"] .big-waste {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 48px;
        line-height: 1;
        letter-spacing: -.03em;
        color: #7C879B;
      }
      [data-slide="12"] .big-waste small {
        margin-left: 2px;
        font-size: 20px;
        font-weight: 600;
        letter-spacing: 0;
      }
      [data-slide="12"] .side-stat p {
        margin: 8px 0 0;
        font-size: 13px;
        line-height: 1.45;
        color: var(--gray);
      }
      [data-slide="12"] .side-stat p b {
        color: var(--ink);
        font-weight: 600;
      }
      [data-slide="12"] .evo-callout {
        position: relative;
        padding: 13px 14px 12px 16px;
        border-radius: 12px;
        background: linear-gradient(180deg, #FFF9EC, #FDF3E3);
        border: 1.5px solid #ECC98A;
        box-shadow: 0 8px 18px rgba(184, 106, 5, .10);
      }
      [data-slide="12"] .evo-callout::before {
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
      [data-slide="12"] .evo-line {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.3;
        color: #7A4A06;
        white-space: nowrap;
      }
      [data-slide="12"] .evo-line b {
        font-family: 'Inter', var(--sans);
        font-size: 16px;
        font-weight: 700;
        color: #9A5600;
        letter-spacing: .01em;
      }
      [data-slide="12"] .evo-callout p {
        margin: 7px 0 0;
        font-size: 12.5px;
        line-height: 1.45;
        color: #7B5C2A;
        font-weight: 400;
      }
      [data-slide="12"] .judge-note {
        padding: 12px 14px;
        border-radius: 12px;
        background: #fff;
        border: 1px solid var(--line);
        font-size: 12.5px;
        line-height: 1.45;
        color: var(--gray);
      }
      [data-slide="12"] .judge-note b { color: var(--ink); font-weight: 600; }
      [data-slide="12"] .takeaway {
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
      [data-slide="12"] .takeaway .mark {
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
      [data-slide="12"] .takeaway b {
        color: #FFD36A;
        font-weight: 700;
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 我们的判断 · 筛选后比例</div>
          <h1 class="slide-title">17% 和 50% 是筛选后的有效比例，<span class="hl">不是生成成功率</span></h1>
          <div class="premise">
            <b>论文事实：</b>抗 CRISPR 的 <b>84 个已测候选</b>中约 17% 有效；抗毒素的 <b>10 个已测候选</b>中约 50% 救活。<b>我们的判断：</b>分母是送筛并测试的候选，不能把这两个数当成模型生成成功率，也不能直接互比高低。
          </div>
        </div>

        <div class="content">
          <div class="top-row">
            <div class="topic-chip">
              <span class="topic-kicker">支线 · 我们的判断</span>
              <span class="topic-name">先看分母</span>
              <span class="topic-sub">筛选后比例 ≠ 生成成功率</span>
            </div>
            <div class="legend">
              <span><i class="lg-eff"></i>抗 CRISPR 有效 17 格示意</span>
              <span><i class="lg-cyan"></i>解毒有效 50 格示意</span>
              <span><i class="lg-waste"></i>未显示效果</span>
            </div>
          </div>

          <div class="wf-row">
            <div class="wf-panel left">
              <div class="panel-top">
                <div class="kpi-badge b17">
                  <span class="num">17%</span>
                  <span class="lbl">抗 CRISPR 筛选后有效</span>
                </div>
                <div class="panel-meta">
                  <div class="panel-name">左阵 · 抗 CRISPR</div>
                  <div class="panel-sub">分母：84 个已测候选（约 14 个有效）</div>
                </div>
                <div class="panel-stats">
                  <div class="stat"><b class="blue">17%</b><span>筛选后有效（约 14 / 84）</span></div>
                  <div class="stat"><b>83%</b><span>未显示效果</span></div>
                </div>
              </div>
              <div class="wf-body">
                <div class="wf-shared-wrap" data-shared-id="shared-17pct">
                  <div class="wf-grid">${leftCells}</div>
                  <div class="grid-cap"><span><b>17%</b> 有效 · 示意</span><span>非实际候选计数</span></div>
                </div>
                <div class="wf-side">
                  <div class="side-stat">
                    <div class="big-waste">83<small>%</small></div>
                    <p>约 <b>83% 的已测候选未显示效果</b>；这是筛选后的结果，不是模型“每次生成都失败”的比例。</p>
                  </div>
                  <div class="judge-note">
                    <b>分母口径：</b>17% ≈ 14 / 84，是合成并测试后的有效比例，不是模型一次生成的全部序列。
                  </div>
                  <div class="side-quote">
                    <b>判断：</b>高恢复率或低候选数都不能直接换算成“生成成功率”；必须先问清分母与筛选步骤。
                  </div>
                </div>
              </div>
            </div>

            <div class="wf-panel right">
              <div class="panel-top">
                <div class="kpi-badge b50">
                  <span class="num">50%</span>
                  <span class="lbl">抗毒素筛选后救活</span>
                </div>
                <div class="panel-meta">
                  <div class="panel-name">右阵 · 抗毒素解毒</div>
                  <div class="panel-sub">分母：10 个已测抗毒素候选（5 个救活）</div>
                </div>
                <div class="panel-stats">
                  <div class="stat"><b class="cyan">50%</b><span>筛选后救活（5 / 10）</span></div>
                  <div class="stat"><b>50%</b><span>未显示救活</span></div>
                </div>
              </div>
              <div class="wf-body">
                <div class="wf-grid-wrap">
                  <div class="wf-grid">${rightCells}</div>
                  <div class="grid-cap cyan"><span><b>50%</b> 救活 · 示意</span><span>非实际候选计数</span></div>
                </div>
                <div class="wf-side">
                  <div class="evo-callout">
                    <div class="evo-line"><b>10 个候选 → 5 个救活</b></div>
                    <p>论文报告的 <b>50%</b> 来自 <b>10 个已测抗毒素候选</b>；样本量很小，不能外推成稳定产率。</p>
                  </div>
                  <div class="side-stat">
                    <div class="big-waste">50<small>%</small></div>
                    <p><b>10 个里 5 个未显示救活</b>；这只描述本次已测候选，不代表模型生成成功率是 50%。</p>
                  </div>
                  <div class="side-quote">
                    <b>判断：</b>17% 与 50% 的任务、分母、候选池都不同，不能直接拿来比较“哪个更强”。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="takeaway">
            <span class="mark">!</span>
            <span>17% 与 50% 都是<b>送筛后的有效比例</b>：分母不同、任务不同，<b>不能当生成成功率，也不能直接互比</b></span>
          </div>
        </div>
      </div>
    `
  });
})();
