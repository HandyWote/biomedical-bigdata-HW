/* ============================================================
   Slide 16 · 主线 Result 4：SynGenome（论文事实）
   ============================================================ */
(() => {
  const SEGMENTS = [
    { aa: 'MKAV', c: 1 }, { aa: 'LQST', c: 2 }, { aa: 'VGEK', c: 3 }, { aa: 'PTHR', c: 4 },
    { aa: 'DNFL', c: 5 }, { aa: 'SYIM', c: 6 }, { aa: 'WQCG', c: 7 }, { aa: 'EDKR', c: 8 },
    { aa: 'TVAL', c: 9 }, { aa: 'HNPY', c: 10 }, { aa: 'FISW', c: 11 }, { aa: 'CGTM', c: 12 }
  ];
  const chainHtml = SEGMENTS.map((s, i) =>
    `<div class="chain-seg c${s.c}">` +
      `<span class="seg-no">${String(i + 1).padStart(2, '0')}</span>` +
      `<span class="seg-aa">${s.aa}</span>` +
    `</div>`
  ).join('');

  DECK.define({
    id: 16,
    section: 'PART 02 · Result 4 · SynGenome',
    title: 'SynGenome：170 万基因 × 6 种提示，生成 1200 亿碱基数据库',
    steps: 0,
    css: `
      [data-slide="16"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="16"] .kpi-row {
        flex: 0 0 auto;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 14px;
      }
      [data-slide="16"] .kpi-card {
        position: relative;
        padding: 13px 17px 13px 20px;
        border-radius: 14px;
        border: 1px solid var(--line);
        background: #fff;
        box-shadow: var(--shadow-sm);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      [data-slide="16"] .kpi-card::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 5px;
        background: var(--blue);
      }
      [data-slide="16"] .kpi-card:nth-child(2)::before { background: var(--cyan); }
      [data-slide="16"] .kpi-card:nth-child(3)::before { background: var(--green); }
      [data-slide="16"] .kpi-card:nth-child(4)::before { background: var(--amber); }
      [data-slide="16"] .kpi-card .k {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .09em;
        text-transform: uppercase;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="16"] .kpi-card b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 33px;
        line-height: 1;
        letter-spacing: -.02em;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="16"] .kpi-card b.blue { color: var(--blue); }
      [data-slide="16"] .kpi-card b.cyan { color: var(--cyan); }
      [data-slide="16"] .kpi-card b.green { color: var(--green); }
      [data-slide="16"] .kpi-card b.amber { color: var(--amber); }
      [data-slide="16"] .kpi-card span {
        font-size: 12.5px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="16"] .main-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, 1.32fr) minmax(0, .88fr);
        gap: 18px;
      }
      [data-slide="16"] .card-panel {
        padding: 16px 20px 15px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-height: 0;
        overflow: hidden;
      }
      [data-slide="16"] .card-head {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      [data-slide="16"] .head-mark {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 11px;
        border-radius: 8px;
        background: var(--blue);
        color: #fff;
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: .04em;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="16"] .head-mark.cyan { background: var(--cyan); }
      [data-slide="16"] .card-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 22px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="16"] .head-note {
        margin-left: auto;
        font-size: 12.5px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="16"] .head-note b { color: var(--blue); font-weight: 600; }

      /* left flow */
      [data-slide="16"] .flow-panel {
        display: grid;
        grid-template-columns: 1fr;
        gap: 11px;
      }
      [data-slide="16"] .prompt-row {
        display: grid;
        grid-template-columns: 1.05fr 34px 1.15fr 34px 1.05fr;
        gap: 6px;
        align-items: stretch;
      }
      [data-slide="16"] .prompt-block {
        padding: 11px 12px;
        border-radius: 12px;
        border: 1px solid var(--line);
        background: var(--soft);
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
      }
      [data-slide="16"] .prompt-block .k {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .08em;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="16"] .prompt-block b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 19px;
        line-height: 1.1;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="16"] .prompt-chips {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-wrap: nowrap;
      }
      [data-slide="16"] .prompt-chips .pill {
        font-size: 11px;
        padding: 5px 8px;
      }
      [data-slide="16"] .flow-mini-arrow {
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 20px;
        color: #9AA6BA;
      }
      [data-slide="16"] .prompt-end {
        padding: 11px 12px;
        border-radius: 12px;
        background: linear-gradient(135deg, #0F1A38, #1B2B74);
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        min-width: 0;
      }
      [data-slide="16"] .prompt-end .k {
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: .08em;
        color: #9DB9FF;
        line-height: 1.2;
      }
      [data-slide="16"] .prompt-end b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 20px;
        line-height: 1.1;
        color: #fff;
        white-space: nowrap;
      }
      [data-slide="16"] .prompt-end span {
        font-size: 11px;
        line-height: 1.3;
        color: #C7D7FF;
        white-space: nowrap;
      }
      [data-slide="16"] .gene-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 11px 14px;
        border-radius: 12px;
        border: 1.5px solid #C9DBFC;
        background: linear-gradient(120deg, #F2F7FF, #FFFFFF 75%);
      }
      [data-slide="16"] .gene-pill {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: baseline;
        gap: 7px;
        padding: 7px 12px;
        border-radius: 9px;
        background: #fff;
        border: 1px solid var(--blue-line);
        white-space: nowrap;
      }
      [data-slide="16"] .gene-pill b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        color: var(--blue);
      }
      [data-slide="16"] .gene-pill span {
        font-size: 12px;
        color: var(--gray);
      }
      [data-slide="16"] .gene-desc {
        font-size: 13px;
        line-height: 1.4;
        color: #35415C;
        min-width: 0;
      }
      [data-slide="16"] .gene-desc b { color: var(--ink); font-weight: 600; }
      [data-slide="16"] .quality-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      [data-slide="16"] .quality-card {
        padding: 10px 12px;
        border-radius: 11px;
        border: 1px solid #CBE7D9;
        background: linear-gradient(120deg, #F4FCF8, #FFFFFF 72%);
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }
      [data-slide="16"] .quality-card .q {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      [data-slide="16"] .quality-card b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 16px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="16"] .quality-card span {
        font-size: 11px;
        color: var(--green);
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="16"] .cmp-bar {
        height: 7px;
        border-radius: 4px;
        background: #EDF1F7;
        overflow: hidden;
      }
      [data-slide="16"] .cmp-bar i {
        display: block;
        height: 100%;
        border-radius: 4px;
        background: linear-gradient(90deg, #0E8F62, #56C99C);
      }
      [data-slide="16"] .quality-card p {
        margin: 0;
        font-size: 11.5px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="16"] .flow-foot {
        margin-top: auto;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 12.5px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="16"] .flow-foot b { color: var(--ink); font-weight: 600; }

      /* right column */
      [data-slide="16"] .right-col {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="16"] .chimera-card {
        flex: 1 1 auto;
        min-height: 0;
        padding: 15px 18px 14px;
        display: flex;
        flex-direction: column;
        gap: 11px;
        overflow: hidden;
      }
      [data-slide="16"] .chimera-chain {
        position: relative;
        padding: 10px;
        display: flex;
        align-items: stretch;
        gap: 3px;
        border-radius: 13px;
        border: 1.5px solid var(--blue-line);
        background: linear-gradient(180deg, #F7FAFF, #EDF3FE);
        box-shadow: inset 0 1px 0 #fff;
        min-height: 104px;
      }
      [data-slide="16"] .chain-seg {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        border-radius: 7px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: #fff;
        box-shadow: inset 0 -2px 0 rgba(0, 0, 0, .14), 0 2px 5px rgba(15, 26, 56, .11);
        overflow: hidden;
      }
      [data-slide="16"] .chain-seg.c1 { background: linear-gradient(160deg, #0B6AE9, #358BFF); }
      [data-slide="16"] .chain-seg.c2 { background: linear-gradient(160deg, #0E8F9C, #22AEAF); }
      [data-slide="16"] .chain-seg.c3 { background: linear-gradient(160deg, #0E8F62, #37AB7E); }
      [data-slide="16"] .chain-seg.c4 { background: linear-gradient(160deg, #B86A05, #DB8C1F); }
      [data-slide="16"] .chain-seg.c5 { background: linear-gradient(160deg, #6F45C9, #9068E2); }
      [data-slide="16"] .chain-seg.c6 { background: linear-gradient(160deg, #BC3325, #D85749); }
      [data-slide="16"] .chain-seg.c7 { background: linear-gradient(160deg, #2F78D6, #5A9BF0); }
      [data-slide="16"] .chain-seg.c8 { background: linear-gradient(160deg, #0F8C86, #2FB8AE); }
      [data-slide="16"] .chain-seg.c9 { background: linear-gradient(160deg, #5C8F2E, #82B451); }
      [data-slide="16"] .chain-seg.c10 { background: linear-gradient(160deg, #C26A2E, #E08B4D); }
      [data-slide="16"] .chain-seg.c11 { background: linear-gradient(160deg, #5244AD, #7669CE); }
      [data-slide="16"] .chain-seg.c12 { background: linear-gradient(160deg, #A33B78, #C45E99); }
      [data-slide="16"] .seg-no {
        font-family: 'Inter', var(--sans);
        font-size: 9.5px;
        font-weight: 700;
        line-height: 1;
        opacity: .86;
        white-space: nowrap;
      }
      [data-slide="16"] .seg-aa {
        font-family: 'DejaVu Sans Mono', 'Consolas', monospace;
        font-size: 11px;
        font-weight: 600;
        line-height: 1;
        color: rgba(255, 255, 255, .96);
      }
      [data-slide="16"] .chimera-cap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 11.5px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="16"] .chimera-cap b { color: var(--blue); font-weight: 600; }
      [data-slide="16"] .chimera-facts {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 9px;
      }
      [data-slide="16"] .c-fact {
        padding: 9px 11px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 12px;
        line-height: 1.35;
        color: #35415C;
      }
      [data-slide="16"] .c-fact b { color: var(--ink); font-weight: 600; }
      [data-slide="16"] .c-fact .ico {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        margin-bottom: 4px;
        border-radius: 6px;
        background: #fff;
        border: 1px solid var(--line);
        color: var(--blue);
        font-size: 12px;
        font-weight: 700;
      }
      [data-slide="16"] .chimera-extra {
        flex: 1 1 auto;
        min-height: 0;
        padding: 11px 13px;
        border-radius: 11px;
        background: var(--soft);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        gap: 6px;
      }
      [data-slide="16"] .ce-title {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .08em;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="16"] .ce-row {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        font-size: 12.5px;
        line-height: 1.4;
        color: #35415C;
      }
      [data-slide="16"] .ce-n {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 22px;
        border-radius: 6px;
        background: #fff;
        border: 1px solid var(--line);
        color: var(--blue);
        font-family: 'Inter', var(--sans);
        font-size: 11px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="16"] .ce-row b { color: var(--ink); font-weight: 600; }
      [data-slide="16"] .conclusion-card {
        flex: 0 0 auto;
        padding: 14px 16px;
        border-radius: 14px;
        background: linear-gradient(150deg, #0F1A38, #1B2B74);
        color: #fff;
      }
      [data-slide="16"] .conclusion-card .tag {
        display: inline-flex;
        padding: 4px 9px;
        border-radius: 6px;
        background: rgba(141, 183, 255, .2);
        border: 1px solid rgba(141, 183, 255, .38);
        color: #9DC2FF;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .05em;
        line-height: 1.2;
      }
      [data-slide="16"] .conclusion-card p {
        margin: 8px 0 0;
        font-size: 14px;
        line-height: 1.5;
        color: #DCE6FF;
      }
      [data-slide="16"] .conclusion-card p b { color: #FFD36A; font-weight: 600; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">主线 · PART 02 · Result 4 · SynGenome</div>
          <h1 class="slide-title">170 万基因 × 6 种提示：生成 <span class="hl">1200 亿碱基</span>的合成基因组数据库</h1>
          <div class="premise">
            SynGenome 把“上下文设计”批量放大：<b>170 万条原核 / 噬菌体基因</b>，用 <b>6 种提示</b>驱动模型生成，累计 <b>120B+ bp</b> 合成序列，并用 ESMFold 预测 <b>370 万个结构</b>。
          </div>
        </div>

        <div class="content">
          <div class="kpi-row">
            <div class="kpi-card">
              <div class="k">输入基因</div>
              <b class="blue">1.7M</b>
              <span>原核 / 噬菌体基因</span>
            </div>
            <div class="kpi-card">
              <div class="k">提示类型</div>
              <b class="cyan">6 种</b>
              <span>3 种位置 × 正向 / 反向互补</span>
            </div>
            <div class="kpi-card">
              <div class="k">合成规模</div>
              <b class="green">120B+</b>
              <span>碱基对（bp）合成基因组</span>
            </div>
            <div class="kpi-card">
              <div class="k">结构预测</div>
              <b class="amber">3.7M</b>
              <span>ESMFold 预测结构</span>
            </div>
          </div>

          <div class="main-grid">
            <div class="card card-panel flow-panel">
              <div class="card-head">
                <span class="head-mark">生成管线</span>
                <div class="card-title">从 170 万条基因到 1200 亿碱基</div>
                <div class="head-note">大规模批量生成 · <b>开源数据库</b></div>
              </div>

              <div class="gene-row">
                <div class="gene-pill"><b>1.7M</b><span>条基因</span></div>
                <div class="gene-desc">以原核 / 噬菌体基因为“题干”，分别从 <b>上游、CDS、下游</b> 三个位置提取上下文，再各做<b>正向与反向互补</b>，共 6 种提示。</div>
              </div>

              <div class="prompt-row">
                <div class="prompt-block">
                  <span class="k">位置 1 · 基因上游</span>
                  <b>Upstream</b>
                  <div class="prompt-chips">
                    <span class="pill pill-blue">正向</span>
                    <span class="pill pill-cyan">反向互补</span>
                  </div>
                </div>
                <div class="flow-mini-arrow">+</div>
                <div class="prompt-block">
                  <span class="k">位置 2 · 编码区</span>
                  <b>CDS</b>
                  <div class="prompt-chips">
                    <span class="pill pill-blue">正向</span>
                    <span class="pill pill-cyan">反向互补</span>
                  </div>
                </div>
                <div class="flow-mini-arrow">+</div>
                <div class="prompt-block">
                  <span class="k">位置 3 · 基因下游</span>
                  <b>Downstream</b>
                  <div class="prompt-chips">
                    <span class="pill pill-blue">正向</span>
                    <span class="pill pill-cyan">反向互补</span>
                  </div>
                </div>
              </div>

              <div class="gene-row" style="border-color:#CBE7D9;background:linear-gradient(120deg,#F2FBF7,#FFFFFF 75%)">
                <div class="gene-pill" style="border-color:#BFE3D1"><b style="color:var(--green)">3×2</b><span>6 种提示</span></div>
                <div class="gene-desc">输入 <b>Evo 1.5</b> 批量续写 → 得到 <b>SynGenome：120B+ bp</b> 合成序列；再送 <b>ESMFold</b> 预测 <b>3.7M</b> 个结构。</div>
              </div>

              <div class="quality-grid">
                <div class="quality-card">
                  <div class="q"><b>ORF 长度</b><span>≈ 天然</span></div>
                  <div class="cmp-bar"><i style="width:92%"></i></div>
                  <p>合成 ORF 长度分布接近天然</p>
                </div>
                <div class="quality-card">
                  <div class="q"><b>密码子偏好</b><span>≈ 天然</span></div>
                  <div class="cmp-bar"><i style="width:88%"></i></div>
                  <p>密码子使用与天然基因组相似</p>
                </div>
                <div class="quality-card">
                  <div class="q"><b>Pfam 频率</b><span>≈ 天然</span></div>
                  <div class="cmp-bar"><i style="width:90%"></i></div>
                  <p>蛋白家族出现频率接近天然</p>
                </div>
              </div>

              <div class="flow-foot">
                <b>质量对照结论：</b>ORF 长度、密码子偏好、Pfam 频率三项指标都与天然序列相似；同时数据库中包含 <b>chimeric proteins</b>。
              </div>
            </div>

            <div class="right-col">
              <div class="card chimera-card">
                <div class="card-head">
                  <span class="head-mark cyan">包含混血蛋白</span>
                  <div class="card-title">SynGenome 中的 chimeric proteins</div>
                  <div class="head-note">片段来自多个天然蛋白</div>
                </div>
                <div class="chimera-chain" data-shared-id="shared-chimera-chain">
                  ${chainHtml}
                </div>
                <div class="chimera-cap">
                  <span><b>12 段示意</b> · 不同颜色代表不同天然来源片段</span>
                  <span>示意图，非具体序列计数</span>
                </div>
                <div class="chimera-facts">
                  <div class="c-fact">
                    <span class="ico">?</span><br>
                    <b>成分嵌合性：</b>单个生成蛋白的片段可对应多个不同天然蛋白。
                  </div>
                  <div class="c-fact">
                    <span class="ico">✓</span><br>
                    <b>不止看序列：</b>3.7M 个 ESMFold 结构供后续功能与结构研究。
                  </div>
                </div>
                <div class="chimera-extra">
                  <div class="ce-title">读 SynGenome 的三条线索</div>
                  <div class="ce-row"><span class="ce-n">01</span><span><b>规模：</b>170 万条基因 × 6 种提示 → 120B+ bp 合成基因组。</span></div>
                  <div class="ce-row"><span class="ce-n">02</span><span><b>结构：</b>3.7M 个 ESMFold 预测结构，可直接用于后续研究。</span></div>
                  <div class="ce-row"><span class="ce-n">03</span><span><b>质量：</b>ORF 长度、密码子偏好、Pfam 频率与天然相似，且包含 chimeric proteins。</span></div>
                </div>
              </div>

              <div class="conclusion-card">
                <span class="tag">Result 4 · 数据库产出</span>
                <p>SynGenome 不是单个基因的胜利，而是把上下文设计变成<b>可批量检索的合成基因组资源</b>：120B+ bp、3.7M 个预测结构。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
