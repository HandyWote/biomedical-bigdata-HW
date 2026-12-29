/* ============================================================
   Slide 10 · 主线 Result 2.2：T3TA / 非编码 RNA（论文事实）
   ============================================================ */
(() => {
  const HAIRPIN = `
    <svg viewBox="0 0 120 112" aria-hidden="true">
      <path d="M20 98 C20 74 44 76 44 50 C44 24 76 24 76 50 C76 76 100 74 100 98"
            fill="none" stroke="#0E8F62" stroke-width="5" stroke-linecap="round"/>
      <path d="M30 95 C30 80 52 78 52 50" fill="none" stroke="#0B6AE9" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <path d="M90 95 C90 80 68 78 68 50" fill="none" stroke="#0B6AE9" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <g stroke="#0B6AE9" stroke-width="2.4" opacity=".55">
        <line x1="53" y1="42" x2="67" y2="42"/>
        <line x1="53" y1="51" x2="67" y2="51"/>
        <line x1="53" y1="60" x2="67" y2="60"/>
        <line x1="53" y1="69" x2="67" y2="69"/>
        <line x1="53" y1="78" x2="67" y2="78"/>
      </g>
      <circle cx="20" cy="98" r="5" fill="#0E8F62"/>
      <circle cx="100" cy="98" r="5" fill="#0E8F62"/>
    </svg>`;

  DECK.define({
    id: 10,
    section: '主线 · Result 2.2 · T3TA RNA 功能验证（已发表观察）',
    title: 'RNA 功能验证：EvoAT6 让 ToxN 中毒细菌恢复到 88% 相对存活',
    steps: 0,
    css: `
      [data-slide="10"] .content {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 342px;
        gap: 18px;
        min-height: 0;
      }
      [data-slide="10"] .main-col {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="10"] .switch-card {
        flex: 0 0 auto;
        padding: 15px 20px 16px;
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      [data-slide="10"] .card-head {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      [data-slide="10"] .head-mark {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 11px;
        border-radius: 8px;
        background: var(--green);
        color: #fff;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="10"] .head-mark.blue { background: var(--blue); }
      [data-slide="10"] .card-title {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 22px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="10"] .card-note {
        margin-left: auto;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="10"] .card-note b { color: var(--green); font-weight: 600; }
      [data-slide="10"] .compare-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      [data-slide="10"] .type-panel {
        padding: 12px 15px;
        border-radius: 12px;
        border: 1.5px solid var(--line);
        background: var(--soft);
        display: flex;
        align-items: center;
        gap: 13px;
        min-width: 0;
      }
      [data-slide="10"] .type-panel.rna {
        border-color: #BFE3D1;
        background: linear-gradient(120deg, #F0FBF5, #FFFFFF 72%);
      }
      [data-slide="10"] .type-icon {
        flex: 0 0 auto;
        width: 58px;
        height: 58px;
        border-radius: 12px;
        background: #fff;
        border: 1px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--sans);
        font-weight: 700;
        font-size: 21px;
        color: var(--blue);
      }
      [data-slide="10"] .type-panel.rna .type-icon {
        border-color: #BFE3D1;
        padding: 4px;
      }
      [data-slide="10"] .type-icon svg { width: 48px; height: 46px; display: block; }
      [data-slide="10"] .type-text {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      [data-slide="10"] .type-kicker {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .08em;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="10"] .type-name {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 21px;
        line-height: 1.12;
        color: var(--ink);
      }
      [data-slide="10"] .type-desc {
        font-size: 12px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="10"] .type-panel.rna .type-name { color: #0B5E41; }
      [data-slide="10"] .type-panel.rna .type-desc b { color: var(--green); font-weight: 600; }

      [data-slide="10"] .survival-card {
        flex: 1 1 auto;
        min-height: 0;
        padding: 16px 22px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow: hidden;
      }
      [data-slide="10"] .chart-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 14px;
      }
      [data-slide="10"] .chart-title {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 21px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="10"] .chart-title span {
        font-family: var(--sans);
        font-size: 13px;
        font-weight: 400;
        color: var(--gray);
        margin-left: 8px;
      }
      [data-slide="10"] .axis-note {
        font-size: 12px;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="10"] .bars {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        gap: 0;
        margin: 2px 0;
      }
      [data-slide="10"] .chart-insight {
        margin-top: 0;
        padding: 10px 13px;
        border-radius: 10px;
        border: 1px solid var(--blue-line);
        background: var(--blue-soft);
        font-size: 13px;
        line-height: 1.45;
        color: #2B3856;
      }
      [data-slide="10"] .chart-insight b { color: var(--ink); font-weight: 600; }
      [data-slide="10"] .bar-row {
        display: grid;
        grid-template-columns: 190px minmax(0, 1fr) 86px;
        gap: 14px;
        align-items: center;
      }
      [data-slide="10"] .bar-label {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      [data-slide="10"] .bar-label b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 17px;
        line-height: 1.1;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="10"] .bar-label span {
        font-size: 11.5px;
        line-height: 1.25;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="10"] .surv-track {
        height: 40px;
        border-radius: 10px;
        background: #EDF1F7;
        border: 1.5px solid var(--line);
        overflow: hidden;
        position: relative;
      }
      [data-slide="10"] .surv-fill {
        height: 100%;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 10px;
        color: #fff;
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="10"] .surv-fill.ref { background: linear-gradient(90deg, #B8C2D4, #D3DBE8); color: #44506A; }
      [data-slide="10"] .surv-fill.green { background: linear-gradient(90deg, #0E8F62, #3FBD8C); }
      [data-slide="10"] .surv-fill.red { background: linear-gradient(90deg, #B86A05, #DC9540); }
      [data-slide="10"] .bar-val {
        text-align: right;
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 26px;
        line-height: 1;
        letter-spacing: -.01em;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="10"] .bar-val.green { color: var(--green); }
      [data-slide="10"] .bar-val.amber { color: var(--amber); }
      [data-slide="10"] .chart-foot {
        flex: 0 0 auto;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      [data-slide="10"] .foot-fact {
        padding: 10px 13px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 12.5px;
        line-height: 1.4;
        color: #35415C;
      }
      [data-slide="10"] .foot-fact b { color: var(--ink); font-weight: 600; }
      [data-slide="10"] .foot-fact.green {
        background: #F2FBF7;
        border-color: #BFE3D1;
      }
      [data-slide="10"] .foot-fact.green b { color: var(--green); }

      /* right column */
      [data-slide="10"] .side-col {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="10"] .rna-hero {
        flex: 0 0 236px;
        position: relative;
        padding: 16px 18px 14px;
        border-radius: 16px;
        border: 1.5px solid #BFE3D1;
        background:
          radial-gradient(circle at 50% 38%, rgba(14, 143, 98, .10), transparent 62%),
          linear-gradient(160deg, #F4FCF8, #FFFFFF);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        overflow: hidden;
      }
      [data-slide="10"] .rna-hero .kicker {
        align-self: flex-start;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--green);
        line-height: 1;
      }
      [data-slide="10"] .rna-hero svg {
        width: 132px;
        height: 122px;
        display: block;
        margin-top: 2px;
      }
      [data-slide="10"] .rna-hero .name-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="10"] .rna-hero .name-row b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 23px;
        line-height: 1;
        color: #0B5E41;
        letter-spacing: .01em;
      }
      [data-slide="10"] .rna-hero .name-row span {
        font-size: 12px;
        color: var(--green);
        font-weight: 600;
      }
      [data-slide="10"] .rna-hero .sub {
        font-size: 12px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="10"] .kpi-panel {
        flex: 1 1 auto;
        min-height: 0;
        padding: 14px 17px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        overflow: hidden;
      }
      [data-slide="10"] .panel-kicker {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--green);
        line-height: 1;
      }
      [data-slide="10"] .kpi-row {
        flex: 1 1 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        padding: 8px 0 7px;
        border-bottom: 1px solid var(--line);
      }
      [data-slide="10"] .kpi-row:last-child { border-bottom: none; }
      [data-slide="10"] .kpi-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }
      [data-slide="10"] .kpi-top b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 24px;
        line-height: 1;
        color: var(--ink);
      }
      [data-slide="10"] .kpi-top b.green { color: var(--green); }
      [data-slide="10"] .kpi-top b.amber { color: var(--amber); }
      [data-slide="10"] .kpi-top span {
        font-size: 11.5px;
        color: var(--gray);
        text-align: right;
        line-height: 1.25;
      }
      [data-slide="10"] .kpi-row p {
        margin: 0;
        font-size: 12.5px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="10"] .kpi-row p b { color: var(--ink); font-weight: 600; }
      [data-slide="10"] .conclusion-card {
        flex: 0 0 auto;
        padding: 13px 16px;
        border-radius: 14px;
        background: linear-gradient(150deg, #0B3F32, #11684F);
        color: #fff;
      }
      [data-slide="10"] .conclusion-card .tag {
        display: inline-flex;
        padding: 4px 9px;
        border-radius: 6px;
        background: rgba(255, 255, 255, .14);
        border: 1px solid rgba(255, 255, 255, .28);
        color: #B8F3D9;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .05em;
        line-height: 1.2;
      }
      [data-slide="10"] .conclusion-card p {
        margin: 8px 0 0;
        font-size: 13.5px;
        line-height: 1.45;
        color: #DDFBF0;
      }
      [data-slide="10"] .conclusion-card p b { color: #FFE28A; font-weight: 600; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">主线 · Result 2.2 · T3TA RNA 功能验证（已发表观察）</div>
          <h1 class="slide-title">RNA 功能验证：EvoAT6 让 ToxN 中毒细菌恢复到 <span class="hl-green">88% 相对存活</span></h1>
          <div class="premise">
            上一项实验验证了蛋白质抗毒素。这一次，研究团队检验的是非编码 RNA 能否发挥抗毒素作用。
          </div>
        </div>

        <div class="content">
          <div class="main-col">
            <div class="card switch-card">
              <div class="card-head">
                <span class="head-mark blue">T2TA</span>
                <span class="card-title" style="font-size:20px">蛋白抗毒素</span>
                <span class="card-note">论文图 2 · 相对存活率</span>
              </div>
              <div class="compare-row">
                <div class="type-panel">
                  <div class="type-icon">Aa</div>
                  <div class="type-text">
                    <span class="type-kicker">T2TA · 蛋白抗毒素（前页已列）</span>
                    <span class="type-name">毒素蛋白 + 抗毒素蛋白</span>
                    <span class="type-desc">观察：EvoAT1/2 把中毒细菌的生长恢复到未中毒水平的 95–100%。</span>
                  </div>
                </div>
                <div class="type-panel rna">
                  <div class="type-icon">${HAIRPIN}</div>
                  <div class="type-text">
                    <span class="type-kicker">T3TA · 重复 RNA 抗毒素（本页）</span>
                    <span class="type-name">ToxN 毒素 + 重复 RNA 抗毒素</span>
                    <span class="type-desc">观察：AI 生成的 <b>EvoAT6</b> 让 ToxN 中毒细菌恢复到 <b>88% 相对存活</b>。</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="card survival-card">
              <div class="chart-head">
                <div class="chart-title">相对存活率<span>T3TA 湿实验读出 · 越高表示毒素被解除越多</span></div>
                <div class="axis-note">论文已发表读出 · 天然 ToxI 参考设为 100%</div>
              </div>
              <div class="bars">
                <div class="bar-row">
                  <div class="bar-label">
                    <b>天然 ToxI（参考）</b>
                    <span>天然重复 RNA 抗毒素 · 对照</span>
                  </div>
                  <div class="surv-track">
                    <div class="surv-fill ref" data-anim="growX" style="width:100%;--d:.05s">参考满值</div>
                  </div>
                  <div class="bar-val">100%</div>
                </div>
                <div class="bar-row">
                  <div class="bar-label">
                    <b>EvoAT6 + ToxN</b>
                    <span>AI 生成的重复 RNA 抗毒素</span>
                  </div>
                  <div class="surv-track">
                    <div class="surv-fill green" data-anim="growX" style="width:88%;--d:.18s">成功解毒</div>
                  </div>
                  <div class="bar-val green">88%</div>
                </div>
                <div class="bar-row">
                  <div class="bar-label">
                    <b>EvoT1</b>
                    <span>AI 生成的新毒素 · 表达后存活</span>
                  </div>
                  <div class="surv-track">
                    <div class="surv-fill red" data-anim="growX" style="width:33%;--d:.31s">生长受抑</div>
                  </div>
                  <div class="bar-val amber">33%</div>
                </div>
              </div>
              <div class="chart-insight">
                <b>读出说明：</b>“相对存活率”越高，表示细菌受毒素抑制越少；这里是 EvoAT6 与天然 ToxI 的单条观察对照，不是对所有 RNA 的统计结论。
              </div>
              <div class="chart-foot">
                <div class="foot-fact green">
                  <b>论文报告：EvoAT6 与天然 ToxI 约 78% 同一性</b>；同时相对存活为 88%。
                </div>
                <div class="foot-fact">
                  <b>论文报告：EvoT1 表达后仅 33% 存活</b>；无强序列相似，也无强结构相似。
                </div>
              </div>
            </div>
          </div>

          <div class="side-col">
            <div class="rna-hero">
              <span class="kicker">T3TA · 非编码 RNA 抗毒素</span>
              ${HAIRPIN}
              <div class="name-row">
                <b>EvoAT6</b>
                <span>AI 生成</span>
              </div>
              <div class="sub">重复 RNA 抗毒素 · 示意图，非序列</div>
            </div>

            <div class="card kpi-panel">
              <div class="panel-kicker">T3TA · 已发表观察速览</div>
              <div class="kpi-row">
                <div class="kpi-top">
                  <b class="green">88%</b>
                  <span>EvoAT6 对 ToxN 相对存活</span>
                </div>
                <p>论文报告：面对毒素 <b>ToxN</b>，EvoAT6 让细菌恢复到 <b>88% 相对存活</b>。</p>
              </div>
              <div class="kpi-row">
                <div class="kpi-top">
                  <b>约 78%</b>
                  <span>EvoAT6 与 ToxI 同一性</span>
                </div>
                <p>论文报告：与天然重复 RNA 抗毒素 <b>ToxI</b> 序列接近。</p>
              </div>
              <div class="kpi-row">
                <div class="kpi-top">
                  <b class="amber">33%</b>
                  <span>新毒素 EvoT1 表达后存活</span>
                </div>
                <p>论文报告：<b>无强序列 / 结构相似</b>；仅凭这一条不能外推机制全新。</p>
              </div>
            </div>

            <div class="conclusion-card">
              <span class="tag">事实边界</span>
              <p>以上是论文报告的<b>单条 RNA 抗毒素 / 新毒素观察</b>；<b>不能据此推断对所有 RNA 都通用</b>。</p>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
