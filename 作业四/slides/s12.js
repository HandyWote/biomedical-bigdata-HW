/* ============================================================
   Slide 12 · 主线 Result 2.1：T2TA 毒素-抗毒素（论文事实）
   ============================================================ */
(() => {
  const toxinChips = Array.from({ length: 10 }, (_, i) => {
    const active = i === 2 || i === 7;
    return `<span class="cand-chip ${active ? 'active' : ''}">${active ? '毒' : '—'}</span>`;
  }).join('');

  const atoChips = Array.from({ length: 10 }, (_, i) => {
    const active = i < 5;
    return `<span class="cand-chip ${active ? 'ok' : ''}">${active ? '救' : '—'}</span>`;
  }).join('');

  DECK.define({
    id: 12,
    section: 'PART 02 · Result 2.1 · T2TA',
    title: 'T2TA：先造毒素，再用它当提示生成抗毒素',
    steps: 0,
    css: `
      [data-slide="12"] .content {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 336px;
        gap: 18px;
        min-height: 0;
      }
      [data-slide="12"] .main-col {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="12"] .stage-card {
        position: relative;
        padding: 15px 20px 16px;
        display: flex;
        flex-direction: column;
        gap: 11px;
        overflow: hidden;
      }
      [data-slide="12"] .stage-card.s1 { flex: 0 0 232px; }
      [data-slide="12"] .stage-card.s2 { flex: 1 1 auto; min-height: 0; }
      [data-slide="12"] .stage-head {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      [data-slide="12"] .stage-no {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 30px;
        border-radius: 8px;
        background: var(--ink);
        color: #fff;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 18px;
        line-height: 1;
      }
      [data-slide="12"] .stage-card.s1 .stage-no { background: var(--red); }
      [data-slide="12"] .stage-card.s2 .stage-no { background: var(--green); }
      [data-slide="12"] .stage-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 22px;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="12"] .stage-tag {
        margin-left: auto;
        flex: 0 0 auto;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="12"] .stage-tag b { color: var(--red); font-weight: 600; }
      [data-slide="12"] .stage-tag.ok b { color: var(--green); }
      [data-slide="12"] .s1-body {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 250px 62px minmax(0, 1fr);
        gap: 10px;
        align-items: stretch;
      }
      [data-slide="12"] .cand-box {
        align-self: stretch;
        padding: 12px 14px;
        border-radius: 12px;
        background: var(--soft);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      [data-slide="12"] .cand-label {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .06em;
        color: var(--gray);
        line-height: 1.2;
      }
      [data-slide="12"] .cand-row {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
      }
      [data-slide="12"] .cand-chip {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        border-radius: 7px;
        background: #E9EDF4;
        color: #9AA4B6;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
      }
      [data-slide="12"] .cand-chip.active {
        background: linear-gradient(145deg, #BC3325, #DC5A4A);
        color: #fff;
        box-shadow: 0 4px 10px rgba(188, 51, 37, .25);
      }
      [data-slide="12"] .cand-chip.ok {
        background: linear-gradient(145deg, #0E8F62, #35B385);
        color: #fff;
        box-shadow: 0 4px 10px rgba(14, 143, 98, .22);
      }
      [data-slide="12"] .cand-foot {
        font-size: 12.5px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="12"] .cand-foot b { color: var(--red); font-weight: 600; }
      [data-slide="12"] .flow-arrow {
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', var(--sans);
        font-size: 26px;
        font-weight: 700;
        color: #9AA6BA;
      }
      [data-slide="12"] .toxin-hit {
        position: relative;
        padding: 11px 16px;
        border-radius: 12px;
        border: 1.5px solid #F0B9B1;
        background: linear-gradient(120deg, #FFF5F3, #FFFFFF 70%);
        display: flex;
        align-items: center;
        gap: 18px;
        min-width: 0;
      }
      [data-slide="12"] .toxin-name {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      [data-slide="12"] .toxin-name b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 21px;
        line-height: 1;
        color: var(--red);
        letter-spacing: .01em;
      }
      [data-slide="12"] .toxin-name span {
        font-size: 12px;
        color: var(--gray);
        line-height: 1.25;
      }
      [data-slide="12"] .hit-metric {
        flex: 1 1 auto;
        min-width: 0;
      }
      [data-slide="12"] .metric-line {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 6px;
      }
      [data-slide="12"] .metric-line span {
        font-size: 13px;
        color: var(--gray);
        line-height: 1.2;
      }
      [data-slide="12"] .metric-line b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 22px;
        line-height: 1;
        color: var(--ink);
      }
      [data-slide="12"] .metric-line b.red { color: var(--red); }
      [data-slide="12"] .bar-track {
        height: 12px;
        border-radius: 6px;
        background: #EDF1F7;
        border: 1px solid var(--line);
        overflow: hidden;
      }
      [data-slide="12"] .bar-fill {
        height: 100%;
        border-radius: 5px;
        background: linear-gradient(90deg, #BC3325, #DC5A4A);
      }
      [data-slide="12"] .bar-fill.green { background: linear-gradient(90deg, #0E8F62, #42BE91); }
      [data-slide="12"] .bar-fill.blue { background: linear-gradient(90deg, #0B6AE9, #4F97F7); }
      [data-slide="12"] .identity {
        flex: 0 0 auto;
        padding-left: 16px;
        border-left: 1px solid #F0D2CD;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
        white-space: nowrap;
      }
      [data-slide="12"] .identity b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 24px;
        line-height: 1;
        color: var(--ink);
      }
      [data-slide="12"] .identity span {
        font-size: 11.5px;
        color: var(--gray);
        line-height: 1.25;
      }

      /* stage 2 */
      [data-slide="12"] .s2-flow {
        display: grid;
        grid-template-columns: 1.02fr 40px 1.02fr 40px 0.95fr;
        gap: 8px;
        align-items: stretch;
        min-height: 0;
      }
      [data-slide="12"] .prompt-box {
        padding: 11px 14px;
        border-radius: 12px;
        border: 1.5px solid #F0B9B1;
        background: #FFF7F5;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        min-width: 0;
      }
      [data-slide="12"] .prompt-box .k {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .07em;
        color: var(--red);
        line-height: 1.2;
      }
      [data-slide="12"] .prompt-box b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 19px;
        line-height: 1.1;
        color: var(--ink);
      }
      [data-slide="12"] .prompt-box .seq {
        font-family: 'DejaVu Sans Mono', 'Consolas', monospace;
        font-size: 11.5px;
        color: #7A5A55;
        letter-spacing: .04em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      [data-slide="12"] .ato-box {
        padding: 10px 13px;
        border-radius: 12px;
        border: 1.5px solid var(--line);
        background: var(--soft);
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 7px;
        min-width: 0;
      }
      [data-slide="12"] .ato-box .k {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .06em;
        color: var(--gray);
        line-height: 1.2;
      }
      [data-slide="12"] .ato-row {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 5px;
      }
      [data-slide="12"] .ato-box .cand-chip { height: 25px; font-size: 11px; }
      [data-slide="12"] .ato-box .cand-foot b { color: var(--green); }
      [data-slide="12"] .result-box {
        padding: 10px 13px;
        border-radius: 12px;
        background: linear-gradient(135deg, #0E8F62, #16A874);
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
        min-width: 0;
        box-shadow: 0 8px 18px rgba(14, 143, 98, .2);
      }
      [data-slide="12"] .result-box .k {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .06em;
        opacity: .86;
        line-height: 1.2;
      }
      [data-slide="12"] .result-box b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 27px;
        line-height: 1;
      }
      [data-slide="12"] .result-box span {
        font-size: 12px;
        line-height: 1.3;
        opacity: .92;
        white-space: nowrap;
      }
      [data-slide="12"] .restore-row {
        flex: 0 0 150px;
        min-height: 0;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      [data-slide="12"] .stage2-foot {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      [data-slide="12"] .mini-insight {
        padding: 10px 12px;
        border-radius: 11px;
        background: var(--soft);
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
        min-width: 0;
      }
      [data-slide="12"] .mini-insight .k {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .08em;
        color: var(--gray-2);
        line-height: 1.2;
      }
      [data-slide="12"] .mini-insight b {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 17px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="12"] .mini-insight span {
        font-size: 12px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="12"] .mini-insight.blue { border-left: 3px solid var(--blue); }
      [data-slide="12"] .mini-insight.green { border-left: 3px solid var(--green); }
      [data-slide="12"] .mini-insight.red { border-left: 3px solid var(--red); }
      [data-slide="12"] .restore-card {
        padding: 11px 14px;
        border-radius: 12px;
        border: 1px solid #CBE7D9;
        background: linear-gradient(120deg, #F4FCF8, #FFFFFF 72%);
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      [data-slide="12"] .restore-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }
      [data-slide="12"] .restore-head b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 17px;
        color: var(--ink);
        line-height: 1;
      }
      [data-slide="12"] .restore-head b span {
        margin-left: 7px;
        font-family: var(--sans);
        font-size: 11.5px;
        font-weight: 600;
        color: var(--green);
      }
      [data-slide="12"] .restore-head .val {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 20px;
        color: var(--green);
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="12"] .restore-card .bar-track { height: 11px; }
      [data-slide="12"] .restore-note {
        font-size: 12px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="12"] .restore-note b { color: var(--ink); font-weight: 600; }
      [data-slide="12"] .broad-chips {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: nowrap;
      }
      [data-slide="12"] .broad-chips .pill {
        font-size: 11.5px;
        padding: 5px 9px;
      }
      [data-slide="12"] .broad-chips .lead {
        font-size: 11.5px;
        color: var(--gray);
        white-space: nowrap;
      }

      /* right column */
      [data-slide="12"] .side-col {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="12"] .kpi-panel {
        flex: 1 1 auto;
        min-height: 0;
        padding: 16px 18px 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="12"] .panel-kicker {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--blue);
        line-height: 1;
      }
      [data-slide="12"] .kpi-row {
        flex: 1 1 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 4px;
        padding: 9px 0 8px;
        border-bottom: 1px solid var(--line);
      }
      [data-slide="12"] .kpi-row:last-child { border-bottom: none; }
      [data-slide="12"] .kpi-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }
      [data-slide="12"] .kpi-top b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 25px;
        line-height: 1;
        color: var(--ink);
        letter-spacing: -.01em;
      }
      [data-slide="12"] .kpi-top b.red { color: var(--red); }
      [data-slide="12"] .kpi-top b.green { color: var(--green); }
      [data-slide="12"] .kpi-top b.blue { color: var(--blue); }
      [data-slide="12"] .kpi-top span {
        font-size: 11.5px;
        color: var(--gray);
        text-align: right;
        line-height: 1.25;
      }
      [data-slide="12"] .kpi-row p {
        margin: 0;
        font-size: 12.5px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="12"] .kpi-row p b { color: var(--ink); font-weight: 600; }
      [data-slide="12"] .conclusion-card {
        flex: 0 0 auto;
        padding: 14px 16px;
        border-radius: 14px;
        background: linear-gradient(150deg, #0F1A38, #1B2B74);
        color: #fff;
      }
      [data-slide="12"] .conclusion-card .tag {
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
      [data-slide="12"] .conclusion-card p {
        margin: 9px 0 0;
        font-size: 14px;
        line-height: 1.5;
        color: #DCE6FF;
      }
      [data-slide="12"] .conclusion-card p b { color: #FFD36A; font-weight: 600; }
      [data-slide="12"] .src-line {
        flex: 0 0 auto;
        font-size: 11.5px;
        line-height: 1.35;
        color: var(--gray-2);
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">主线 · PART 02 · Result 2.1 · T2TA 毒素-抗毒素</div>
          <h1 class="slide-title">先造毒素、再拿它当提示：AI 套娃造出能<span class="hl-green">救活细菌的抗毒素</span></h1>
          <div class="premise">
            Result 1 已验证上下文能补全单个基因；Result 2 推进到多组分系统：<b>T2TA（毒素-抗毒素）</b>先用上下文生成毒蛋白 <b>EvoRelE1</b>，再把这段 AI 序列当新提示生成抗毒素。
          </div>
        </div>

        <div class="content">
          <div class="main-col">
            <!-- Step 1 -->
            <div class="card stage-card s1">
              <div class="stage-head">
                <span class="stage-no">01</span>
                <div class="stage-title">上下文生成毒素候选</div>
                <div class="stage-tag">10 个 AI 毒蛋白候选 → <b>2 个真能抑制生长</b></div>
              </div>
              <div class="s1-body">
                <div class="cand-box">
                  <div class="cand-label">10 个毒素候选 · 湿实验测活</div>
                  <div class="cand-row">${toxinChips}</div>
                  <div class="cand-foot">最强候选 <b>EvoRelE1</b>；其余 8 个未显示明显毒性。</div>
                </div>
                <div class="flow-arrow">→</div>
                <div class="toxin-hit">
                  <div class="toxin-name">
                    <b>EvoRelE1</b>
                    <span>AI 生成的新毒素</span>
                  </div>
                  <div class="hit-metric">
                    <div class="metric-line">
                      <span>细菌生长抑制</span>
                      <b class="red">约 70%</b>
                    </div>
                    <div class="bar-track"><div class="bar-fill" data-anim="growX" style="width:70%;--d:.12s"></div></div>
                  </div>
                  <div class="identity">
                    <b>71%</b>
                    <span>与已知 RelE 同一性</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Step 2 -->
            <div class="card stage-card s2">
              <div class="stage-head">
                <span class="stage-no">02</span>
                <div class="stage-title">把 EvoRelE1 当“上文”，再生成抗毒素</div>
                <div class="stage-tag ok">10 个抗毒素候选 → <b>约 50% 救活细菌</b></div>
              </div>
              <div class="s2-flow">
                <div class="prompt-box">
                  <span class="k">新提示 · AI 自己造的毒素序列</span>
                  <b>EvoRelE1</b>
                  <span class="seq">ATGAAAAAG…（AI 生成序列）</span>
                </div>
                <div class="flow-arrow">→</div>
                <div class="ato-box">
                  <div class="k">10 个抗毒素候选 · 测试解毒</div>
                  <div class="ato-row">${atoChips}</div>
                  <div class="cand-foot"><b>5 个救活</b> → EvoAT1–4 等</div>
                </div>
                <div class="flow-arrow">→</div>
                <div class="result-box">
                  <span class="k">候选救活率</span>
                  <b>约 50%</b>
                  <span>不含指令微调，仅靠上下文</span>
                </div>
              </div>

              <div class="restore-row">
                <div class="restore-card">
                  <div class="restore-head">
                    <b>EvoAT1 / EvoAT2<span>解毒恢复</span></b>
                    <span class="val">95–100%</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill green" data-anim="growX" style="width:97%;--d:.22s"></div></div>
                  <div class="restore-note">细胞生长恢复到接近<b>未中毒水平</b>，说明 AI 抗毒素在活菌里真能干活。</div>
                </div>
                <div class="restore-card">
                  <div class="restore-head">
                    <b>EvoAT2<span>广谱活性</span></b>
                    <span class="val">3 种毒素</span>
                  </div>
                  <div class="broad-chips">
                    <span class="lead">可解：</span>
                    <span class="pill pill-blue">RelE</span>
                    <span class="pill pill-cyan">MazF</span>
                    <span class="pill pill-amber">YoeB</span>
                  </div>
                  <div class="restore-note">不只解 AI 造的 EvoRelE1，也能解<b>多种天然毒素</b>。</div>
                </div>
              </div>
              <div class="stage2-foot">
                <div class="mini-insight blue">
                  <span class="k">闭环关键</span>
                  <b>AI 毒素直接当提示</b>
                  <span>不需要天然毒素，EvoRelE1 的序列自己就能当“上文”。</span>
                </div>
                <div class="mini-insight green">
                  <span class="k">实测读出</span>
                  <b>救活 + 恢复生长</b>
                  <span>EvoAT1/2 把生长恢复到未中毒水平的 95–100%。</span>
                </div>
                <div class="mini-insight red">
                  <span class="k">新颖性</span>
                  <b>21–27% 序列同一性</b>
                  <span>与天然抗毒素差异很大，不是照抄已知序列。</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right column -->
          <div class="side-col">
            <div class="card kpi-panel">
              <div class="panel-kicker">T2TA · 关键事实速览</div>
              <div class="kpi-row">
                <div class="kpi-top">
                  <b class="red">70%</b>
                  <span>EvoRelE1 生长抑制</span>
                </div>
                <p><b>10 个毒素候选</b>里 2 个真有毒，最强的是 EvoRelE1。</p>
              </div>
              <div class="kpi-row">
                <div class="kpi-top">
                  <b>71%</b>
                  <span>与已知 RelE 序列同一性</span>
                </div>
                <p>说明它落在 RelE 家族附近，<b>但由模型从头生成</b>。</p>
              </div>
              <div class="kpi-row">
                <div class="kpi-top">
                  <b class="green">约 50%</b>
                  <span>10 个抗毒素候选救活率</span>
                </div>
                <p>得到 <b>EvoAT1–EvoAT4</b>；EvoAT1/2 恢复 <b>95–100%</b>。</p>
              </div>
              <div class="kpi-row">
                <div class="kpi-top">
                  <b class="blue">21–27%</b>
                  <span>与天然抗毒素序列同一性</span>
                </div>
                <p>序列上<b>高度新颖</b>，并非照抄已知天然蛋白。</p>
              </div>
            </div>

            <div class="conclusion-card">
              <span class="tag">套娃闭环</span>
              <p>AI 造毒 <b>EvoRelE1</b> → 再把它的序列喂回模型 → 模型接出解药 <b>EvoAT1–4</b>。这是上下文设计在<b>多组分系统</b>上的直接验证。</p>
            </div>
            <div class="src-line">数据与事实依据：论文 Result 2 · T2TA 实验；数值见大纲第 12 页。</div>
          </div>
        </div>
      </div>
    `
  });
})();
