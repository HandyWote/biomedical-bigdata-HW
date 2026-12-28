/* ============================================================
   Slide 14 · 主线 Result 3：抗 CRISPR（论文事实）
   ============================================================ */
(() => {
  const cells = Array.from({ length: 100 }, (_, i) => {
    const active = i < 17;
    return `<span class="wf-cell ${active ? 'on' : 'off'}"></span>`;
  }).join('');

  const acrChips = [1, 2, 3, 4, 5].map(n => `<span class="pill pill-blue">EvoAcr${n}</span>`).join('');

  const fragRow = (count, label, color) => {
    const dots = Array.from({ length: count }, (_, i) =>
      `<i class="frag-dot" style="background:${color};opacity:${(0.55 + (i % 5) * 0.1).toFixed(2)}"></i>`
    ).join('');
    return `
      <div class="frag-row">
        <span class="frag-name">${label}</span>
        <span class="frag-dots">${dots}</span>
        <b>${count} 个来源</b>
      </div>`;
  };

  DECK.define({
    id: 14,
    section: 'PART 02 · Result 3 · 抗 CRISPR',
    title: '抗 CRISPR：84 个候选约 17% 有效，EvoAcr1/2 序列新颖',
    steps: 0,
    css: `
      [data-slide="14"] .content {
        display: grid;
        grid-template-columns: 530px minmax(0, 1fr);
        gap: 20px;
        min-height: 0;
      }
      [data-slide="14"] .grid-card {
        padding: 17px 20px 15px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-height: 0;
        overflow: hidden;
      }
      [data-slide="14"] .card-head {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      [data-slide="14"] .head-mark {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 11px;
        border-radius: 8px;
        background: var(--blue);
        color: #fff;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="14"] .head-mark.red { background: var(--red); }
      [data-slide="14"] .head-mark.ink { background: var(--ink); }
      [data-slide="14"] .card-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 22px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="14"] .head-note {
        margin-left: auto;
        font-size: 12.5px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="14"] .head-note b { color: var(--blue); font-weight: 600; }
      [data-slide="14"] .pct-wrap {
        display: flex;
        flex-direction: column;
        gap: 11px;
        padding: 13px 14px 12px;
        border-radius: 14px;
        border: 1.5px solid var(--blue-line);
        background: linear-gradient(160deg, #F4F8FF, #FFFFFF);
      }
      [data-slide="14"] .pct-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
      }
      [data-slide="14"] .pct-big {
        display: flex;
        align-items: baseline;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="14"] .pct-big b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 42px;
        line-height: .95;
        letter-spacing: -.03em;
        color: var(--blue);
      }
      [data-slide="14"] .pct-big span {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 21px;
        color: var(--ink);
      }
      [data-slide="14"] .pct-meta {
        font-size: 12.5px;
        line-height: 1.3;
        color: var(--gray);
        text-align: right;
      }
      [data-slide="14"] .pct-meta b { color: var(--ink); font-weight: 600; }
      [data-slide="14"] .wf-grid {
        display: grid;
        grid-template-columns: repeat(10, 43px);
        grid-template-rows: repeat(10, 43px);
        gap: 5px;
        align-self: center;
      }
      [data-slide="14"] .wf-cell {
        width: 43px;
        height: 43px;
        border-radius: 7px;
      }
      [data-slide="14"] .wf-cell.on {
        background: linear-gradient(145deg, #0B6AE9, #3A8EFF);
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .12), 0 3px 8px rgba(11, 106, 233, .18);
      }
      [data-slide="14"] .wf-cell.off {
        background: #E9EDF4;
        box-shadow: inset 0 0 0 1px rgba(138, 147, 166, .12);
      }
      [data-slide="14"] .grid-legend {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-size: 12px;
        color: var(--gray);
      }
      [data-slide="14"] .grid-legend span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
      }
      [data-slide="14"] .grid-legend i {
        display: inline-block;
        width: 12px;
        height: 12px;
        border-radius: 3px;
      }
      [data-slide="14"] .lg-on { background: var(--blue); }
      [data-slide="14"] .lg-off { background: #DCE2EC; }
      [data-slide="14"] .grid-legend .ratio { color: var(--gray-2); }
      [data-slide="14"] .funnel {
        display: grid;
        grid-template-columns: 1fr 34px 1fr 34px 1.15fr;
        align-items: center;
        gap: 6px;
        padding-top: 2px;
      }
      [data-slide="14"] .funnel-node {
        padding: 9px 10px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        text-align: center;
      }
      [data-slide="14"] .funnel-node b {
        display: block;
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 20px;
        line-height: 1;
        color: var(--ink);
      }
      [data-slide="14"] .funnel-node span {
        display: block;
        margin-top: 4px;
        font-size: 11px;
        color: var(--gray);
        line-height: 1.2;
        white-space: nowrap;
      }
      [data-slide="14"] .funnel-node.hot {
        background: var(--blue-soft);
        border-color: var(--blue-line);
      }
      [data-slide="14"] .funnel-node.hot b { color: var(--blue); }
      [data-slide="14"] .f-arrow {
        text-align: center;
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 18px;
        color: #9AA6BA;
      }
      [data-slide="14"] .grid-foot {
        margin-top: auto;
        font-size: 12px;
        line-height: 1.35;
        color: var(--gray);
        padding: 8px 11px;
        border-radius: 9px;
        background: #F7F9FD;
        border: 1px solid var(--line);
      }
      [data-slide="14"] .grid-foot b { color: var(--ink); font-weight: 600; }

      /* right column */
      [data-slide="14"] .right-col {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="14"] .protect-card {
        flex: 0 0 auto;
        padding: 15px 20px 16px;
        display: flex;
        flex-direction: column;
        gap: 11px;
      }
      [data-slide="14"] .protect-flow {
        display: grid;
        grid-template-columns: 1fr 40px 1fr;
        gap: 8px;
        align-items: stretch;
      }
      [data-slide="14"] .assay-box {
        padding: 11px 14px;
        border-radius: 12px;
        border: 1.5px solid #CBE7D9;
        background: linear-gradient(120deg, #F4FCF8, #FFFFFF 72%);
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      [data-slide="14"] .assay-icon {
        flex: 0 0 46px;
        width: 46px;
        height: 46px;
        border-radius: 11px;
        background: #fff;
        border: 1px solid #BFE3D1;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 21px;
        font-weight: 700;
        color: var(--green);
        line-height: 1;
      }
      [data-slide="14"] .assay-text {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      [data-slide="14"] .assay-text b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 19px;
        line-height: 1.12;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="14"] .assay-text span {
        font-size: 12px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="14"] .protect-arrow {
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 20px;
        color: #9AA6BA;
      }
      [data-slide="14"] .acr-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: nowrap;
      }
      [data-slide="14"] .acr-row .lead {
        font-size: 12.5px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="14"] .acr-row .pill {
        font-size: 12px;
        padding: 5px 10px;
      }
      [data-slide="14"] .acr-row .verdict {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--green);
        white-space: nowrap;
      }
      [data-slide="14"] .novel-card {
        flex: 1 1 auto;
        min-height: 0;
        padding: 15px 20px 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 11px;
        overflow: hidden;
      }
      [data-slide="14"] .novel-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      [data-slide="14"] .novel-fact {
        padding: 11px 13px;
        border-radius: 11px;
        background: var(--soft);
        border: 1px solid var(--line);
      }
      [data-slide="14"] .novel-fact .k {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .08em;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="14"] .novel-fact b {
        display: block;
        margin-top: 5px;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 20px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="14"] .novel-fact span {
        display: block;
        margin-top: 4px;
        font-size: 12px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="14"] .novel-fact.warn {
        background: #FFF7F5;
        border-color: #F0CFC9;
      }
      [data-slide="14"] .novel-fact.warn b { color: var(--red); }
      [data-slide="14"] .frag-box {
        padding: 11px 13px 10px;
        border-radius: 11px;
        border: 1px solid var(--blue-line);
        background: linear-gradient(120deg, #F5F9FF, #FFFFFF);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      [data-slide="14"] .frag-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }
      [data-slide="14"] .frag-head b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 17px;
        color: var(--ink);
        line-height: 1.15;
      }
      [data-slide="14"] .frag-head span {
        font-size: 11.5px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="14"] .frag-row {
        display: grid;
        grid-template-columns: 78px minmax(0, 1fr) 68px;
        gap: 8px;
        align-items: center;
      }
      [data-slide="14"] .frag-name {
        font-family: 'Inter', var(--sans);
        font-weight: 600;
        font-size: 13px;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="14"] .frag-dots {
        display: flex;
        align-items: center;
        gap: 2px;
        min-width: 0;
        overflow: hidden;
      }
      [data-slide="14"] .frag-dot {
        flex: 1 1 0;
        max-width: 8px;
        height: 16px;
        border-radius: 2px;
        display: block;
      }
      [data-slide="14"] .frag-row b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 13px;
        color: var(--blue);
        text-align: right;
        white-space: nowrap;
      }
      [data-slide="14"] .rule-compare {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      [data-slide="14"] .rule-box {
        padding: 10px 12px;
        border-radius: 11px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      [data-slide="14"] .rule-box.old {
        background: #FFF7F5;
        border: 1px solid #F0CFC9;
      }
      [data-slide="14"] .rule-box.new {
        background: #F4FCF8;
        border: 1px solid #CBE7D9;
      }
      [data-slide="14"] .rule-box .rk {
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: .08em;
        line-height: 1.2;
      }
      [data-slide="14"] .rule-box.old .rk { color: var(--red); }
      [data-slide="14"] .rule-box.new .rk { color: var(--green); }
      [data-slide="14"] .rule-box b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 16px;
        line-height: 1.2;
        color: var(--ink);
      }
      [data-slide="14"] .rule-box span {
        font-size: 11.5px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="14"] .novel-note {
        margin-top: 0;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--amber-soft);
        border: 1px solid #F0D6A8;
        font-size: 12.5px;
        line-height: 1.4;
        color: #6E470F;
      }
      [data-slide="14"] .novel-note b { color: #9A5B00; font-weight: 600; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">主线 · PART 02 · Result 3 · 抗 CRISPR</div>
          <h1 class="slide-title">84 个候选约 <span class="hl">17% 有效</span>：EvoAcr1/2 序列很新，却真能保护细菌</h1>
          <div class="premise">
            Result 3 给模型抗 CRISPR 相关上下文，让它生成一批候选：<b>84 个候选里约 17% 真能拦住 Cas9</b>，并挑出 <b>EvoAcr1–5</b>；最反直觉的是 EvoAcr1/2 与已知蛋白对不上号。
          </div>
        </div>

        <div class="content">
          <div class="card grid-card">
            <div class="card-head">
              <span class="head-mark">Result 3</span>
              <div class="card-title">84 个候选 → 约 17% 有效</div>
            </div>

            <div class="pct-wrap" data-shared-id="shared-17pct">
              <div class="pct-top">
                <div class="pct-big"><b>17%</b><span>抗 CRISPR 有效率</span></div>
                <div class="pct-meta">实测对象：<b>84 个 AI 候选蛋白</b><br>约 14 个能拦住 Cas9</div>
              </div>
              <div class="wf-grid">${cells}</div>
              <div class="grid-legend">
                <span><i class="lg-on"></i>有效：能拦住 Cas9（17 格示意）</span>
                <span><i class="lg-off"></i>无效候选</span>
              </div>
            </div>

            <div class="funnel">
              <div class="funnel-node">
                <b>84</b>
                <span>AI 候选蛋白</span>
              </div>
              <div class="f-arrow">→</div>
              <div class="funnel-node hot">
                <b>约 17%</b>
                <span>真能拦住 Cas9</span>
              </div>
              <div class="f-arrow">→</div>
              <div class="funnel-node hot">
                <b>EvoAcr1–5</b>
                <span>挑出 5 个最好用的</span>
              </div>
            </div>

            <div class="grid-foot">
              <b>不是指哪打哪：</b>约 83% 的候选在活菌里没有效果；有效候选是“提高赔率后再筛出来”的少数。
            </div>
          </div>

          <div class="right-col">
            <div class="card protect-card">
              <div class="card-head">
                <span class="head-mark ink">保护实验</span>
                <div class="card-title">EvoAcr1–5：两种场景下都能保护细菌</div>
                <div class="head-note">液体培养 + 噬菌体挑战</div>
              </div>
              <div class="protect-flow">
                <div class="assay-box">
                  <div class="assay-icon">液</div>
                  <div class="assay-text">
                    <b>液体培养保护</b>
                    <span>Cas9 被抑制，细菌正常生长 ✔</span>
                  </div>
                </div>
                <div class="protect-arrow">+</div>
                <div class="assay-box">
                  <div class="assay-icon">噬</div>
                  <div class="assay-text">
                    <b>噬菌体挑战保护</b>
                    <span>面对噬菌体感染仍能存活 ✔</span>
                  </div>
                </div>
              </div>
              <div class="acr-row">
                <span class="lead">最优候选：</span>
                ${acrChips}
                <span class="verdict">两种场景均有效 ✔</span>
              </div>
            </div>

            <div class="card novel-card">
              <div class="card-head">
                <span class="head-mark red">最反直觉</span>
                <div class="card-title">EvoAcr1 / EvoAcr2：查无此物，却照样管用</div>
                <div class="head-note">序列与结构都对不上已知蛋白</div>
              </div>
              <div class="novel-grid">
                <div class="novel-fact">
                  <div class="k">序列比对</div>
                  <b>无显著同一性</b>
                  <span>与已知蛋白库比对，序列层面找不到近亲。</span>
                </div>
                <div class="novel-fact">
                  <div class="k">结构比对</div>
                  <b>无强结构匹配</b>
                  <span>AlphaFold 预测结构置信度低、比对不上天然结构，按旧规矩可能被扔掉。</span>
                </div>
              </div>

              <div class="frag-box">
                <div class="frag-head">
                  <b>但它的片段并非凭空出现</b>
                  <span>片段分别对应多个天然蛋白</span>
                </div>
                ${fragRow(28, 'EvoAcr1', '#0B6AE9')}
                ${fragRow(31, 'EvoAcr2', '#0E8F9C')}
              </div>

              <div class="rule-compare">
                <div class="rule-box old">
                  <span class="rk">旧规矩 · 先看 3D 结构</span>
                  <b>AlphaFold 判“折叠不起来”</b>
                  <span>按传统流程，EvoAcr1/2 会被直接扔进垃圾桶。</span>
                </div>
                <div class="rule-box new">
                  <span class="rk">活菌实测 · 直接看功能</span>
                  <b>Cas9 真被按住 ✔</b>
                  <span>序列和结构都对不上号，活菌里却照样保护细胞。</span>
                </div>
              </div>

              <div class="novel-note">
                <b>结论：</b>序列新、结构陌生，不等于没用。EvoAcr1/2 塞进活细菌后仍能保护细胞，这是 Result 3 最打破“先看 3D 结构”惯例的一点。
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
