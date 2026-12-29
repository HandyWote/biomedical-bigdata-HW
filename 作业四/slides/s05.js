/* ============================================================
   Slide 05 · Evo 1.0：逐碱基预测 + 8K / 131K 双版本
   ============================================================ */
DECK.define({
  id: 5,
  section: 'PART 01 · Evo 1.0',
  title: 'Evo 1.0：逐碱基预测，发布 8K 与 131K 两个版本',
  steps: 0,
  css: `
    [data-slide="5"] .content {
      display: grid;
      grid-template-columns: 1fr 1.08fr;
      gap: 18px;
    }
    [data-slide="5"] .panel {
      min-width: 0;
      min-height: 0;
      padding: 24px 26px 22px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow: hidden;
    }
    [data-slide="5"] .panel-kicker {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 12.5px;
      font-weight: 700;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--blue);
    }
    [data-slide="5"] .panel-kicker::before {
      content: '';
      width: 20px;
      height: 3px;
      border-radius: 2px;
      background: var(--blue);
    }
    [data-slide="5"] .panel-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 30px;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="5"] .panel-title .cy { color: var(--cyan); }
    [data-slide="5"] .panel-title .gr { color: var(--green); }
    [data-slide="5"] .panel-text {
      font-size: 15.5px;
      line-height: 1.55;
      color: #35415C;
    }
    [data-slide="5"] .panel-text b { color: var(--ink); font-weight: 600; }

    /* per-base prediction visual */
    [data-slide="5"] .predict-stage {
      flex: 1 1 auto;
      min-height: 0;
      border-radius: 14px;
      border: 1.5px solid var(--blue-line);
      background: linear-gradient(140deg, #F8FAFF, #EEF4FF);
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 22px;
      padding: 24px 24px 20px;
      overflow: hidden;
    }
    [data-slide="5"] .predict-label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: var(--gray-2);
    }
    [data-slide="5"] .predict-label b { color: var(--blue); }
    [data-slide="5"] .base-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    [data-slide="5"] .base {
      flex: 1 1 0;
      min-width: 0;
      height: 64px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Inter', monospace;
      font-weight: 700;
      font-size: 30px;
      border: 1.5px solid var(--line);
      background: #fff;
    }
    [data-slide="5"] .base.a { color: #0B6AE9; border-color: #C9DBFC; background: #EAF1FE; }
    [data-slide="5"] .base.t { color: #0E8F62; border-color: #BFE3D1; background: #E6F5EE; }
    [data-slide="5"] .base.g { color: #B86A05; border-color: #F3DFC0; background: #FDF3E3; }
    [data-slide="5"] .base.c { color: #BC3325; border-color: #F0CFC9; background: #FBEBE8; }
    [data-slide="5"] .base.next {
      color: #fff;
      background: linear-gradient(145deg, #0B6AE9, #2E8BFF);
      border-color: #0B6AE9;
      box-shadow: 0 8px 20px rgba(11, 106, 233, .24);
      font-size: 34px;
      animation: s5-next-pulse 1.8s ease-in-out infinite;
    }
    @keyframes s5-next-pulse {
      0%, 100% { transform: translateY(0); box-shadow: 0 8px 20px rgba(11, 106, 233, .22); }
      50% { transform: translateY(-4px); box-shadow: 0 14px 26px rgba(11, 106, 233, .34); }
    }
    [data-slide="5"] .predict-arrow {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 15px;
      font-weight: 600;
      color: #35415C;
    }
    [data-slide="5"] .predict-arrow .line {
      flex: 1 1 auto;
      height: 2px;
      border-radius: 2px;
      background: linear-gradient(90deg, #0B6AE9, #6EA8FF);
      position: relative;
    }
    [data-slide="5"] .predict-arrow .line::after {
      content: '';
      position: absolute;
      right: -1px;
      top: -5px;
      border-left: 9px solid #6EA8FF;
      border-top: 6px solid transparent;
      border-bottom: 6px solid transparent;
    }
    [data-slide="5"] .predict-step {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-radius: 10px;
      background: #fff;
      border: 1px solid var(--line);
      font-size: 13.5px;
      line-height: 1.4;
      color: #35415C;
    }
    [data-slide="5"] .predict-step b { color: var(--blue); font-weight: 700; }
    [data-slide="5"] .predict-note {
      padding: 12px 14px;
      border-radius: 10px;
      background: var(--soft);
      border: 1px solid var(--line);
      font-size: 13.5px;
      line-height: 1.45;
      color: #35415C;
    }
    [data-slide="5"] .predict-note b { color: var(--ink); font-weight: 600; }

    /* versions visual */
    [data-slide="5"] .versions {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 20px;
    }
    [data-slide="5"] .ver-row {
      padding: 16px 18px;
      border-radius: 14px;
      border: 1.5px solid var(--line);
      background: #F8FAFD;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    [data-slide="5"] .ver-row.v8 { border-color: var(--blue-line); background: #F4F8FF; }
    [data-slide="5"] .ver-row.v131 { border-color: #BFE3D1; background: #F2FBF6; }
    [data-slide="5"] .ver-top {
      display: flex;
      align-items: baseline;
      gap: 10px;
    }
    [data-slide="5"] .ver-name {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 27px;
      line-height: 1;
      color: var(--ink);
    }
    [data-slide="5"] .ver-row.v8 .ver-name { color: var(--blue); }
    [data-slide="5"] .ver-row.v131 .ver-name { color: var(--green); }
    [data-slide="5"] .ver-sub {
      font-size: 13px;
      color: var(--gray);
    }
    [data-slide="5"] .ver-val {
      margin-left: auto;
      font-family: var(--sans);
      font-weight: 700;
      font-size: 28px;
      line-height: 1;
      color: var(--ink);
      white-space: nowrap;
    }
    [data-slide="5"] .ver-track {
      position: relative;
      height: 38px;
      border-radius: 9px;
      background: #E9EEF7;
      border: 1px solid var(--line);
      overflow: hidden;
    }
    [data-slide="5"] .ver-fill {
      height: 100%;
      border-radius: 8px;
      display: flex;
      align-items: center;
      padding: 0 13px;
      color: #fff;
      font-size: 13.5px;
      font-weight: 600;
      white-space: nowrap;
    }
    [data-slide="5"] .ver-fill.f8 {
      width: 18%;
      background: linear-gradient(90deg, #0B6AE9, #4D9AF5);
    }
    [data-slide="5"] .ver-fill.f131 {
      width: 100%;
      background: linear-gradient(90deg, #0E8F62, #39B58A);
    }
    [data-slide="5"] .ver-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 12.5px;
      color: var(--gray);
    }
    [data-slide="5"] .ver-meta b { color: var(--ink); font-weight: 600; }
    [data-slide="5"] .ext-line {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 0 4px;
      font-size: 13px;
      color: #35415C;
    }
    [data-slide="5"] .ext-line .bar {
      flex: 1 1 auto;
      height: 2px;
      border-radius: 2px;
      background: linear-gradient(90deg, #0B6AE9, #0E8F62);
      position: relative;
    }
    [data-slide="5"] .ext-line .bar::after {
      content: '';
      position: absolute;
      right: -1px;
      top: -5px;
      border-left: 9px solid #0E8F62;
      border-top: 6px solid transparent;
      border-bottom: 6px solid transparent;
    }
    [data-slide="5"] .ext-line b { color: var(--blue); font-weight: 600; }
    [data-slide="5"] .versions-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 10px;
      background: var(--green-soft);
      border: 1px solid #BFE3D1;
      font-size: 13.5px;
      line-height: 1.4;
      color: #2B5B47;
    }
    [data-slide="5"] .versions-foot b { color: var(--green); font-weight: 700; }
    [data-slide="5"] .ver-badges {
      display: flex;
      gap: 7px;
      flex: 0 0 auto;
    }
    [data-slide="5"] .ver-badges span {
      display: inline-flex;
      align-items: center;
      height: 25px;
      padding: 0 10px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 700;
      white-space: nowrap;
    }
    [data-slide="5"] .ver-badges .v8 { background: var(--blue-soft); color: var(--blue); border: 1px solid var(--blue-line); }
    [data-slide="5"] .ver-badges .v131 { background: #fff; color: var(--green); border: 1px solid #BFE3D1; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · Evo 1.0</div>
        <h1 class="slide-title">Evo 1.0：<span class="hl">逐碱基预测</span>，提供 8K 与 131K 两个版本</h1>
        <div class="premise">
          Science 2024-11 · Evo 1.0 是 Evo 1.5 之前的上一代模型；它只做一件事：顺着 DNA 序列逐位预测下一个碱基。
        </div>
      </div>

      <div class="content">
        <div class="card panel" data-anim="rise" style="--d:.05s">
          <div class="panel-kicker">Prediction · 唯一任务</div>
          <div class="panel-title">看到前面的碱基，猜下一个是什么</div>
          <div class="panel-text">
            Evo 1.0 用<b>逐个碱基</b>的方式读 DNA：每读到一个位置，就预测下一个位置更可能是 A、T、G 还是 C。
          </div>

          <div class="predict-stage">
            <div class="predict-label">
              <span>已知 DNA 序列</span>
              <b>逐位向右预测</b>
            </div>
            <div class="base-row">
              <span class="base a" data-anim="pop" style="--d:.15s">A</span>
              <span class="base t" data-anim="pop" style="--d:.20s">T</span>
              <span class="base g" data-anim="pop" style="--d:.25s">G</span>
              <span class="base c" data-anim="pop" style="--d:.30s">C</span>
              <span class="base g" data-anim="pop" style="--d:.35s">G</span>
              <span class="base a" data-anim="pop" style="--d:.40s">A</span>
              <span class="base t" data-anim="pop" style="--d:.45s">T</span>
              <span class="base a" data-anim="pop" style="--d:.50s">A</span>
              <span class="base next" data-anim="pop" style="--d:.58s">?</span>
            </div>
            <div class="predict-arrow">
              <span>已知上文</span>
              <span class="line"></span>
              <span>预测下一个碱基</span>
            </div>
            <div class="predict-step">
              <b>一步一字母：</b>把预测出的碱基接到序列末尾，再预测下一位；整段新序列就是这样逐位写出来的。
            </div>
          </div>

          <div class="predict-note">
            <b>关键点：</b>模型学习的对象是<b>一维 DNA 字母序列</b>，任务是“猜下一个碱基”，而不是直接设计三维结构。
          </div>
        </div>

        <div class="card panel" data-anim="rise" style="--d:.14s">
          <div class="panel-kicker">Versions · 上下文长度</div>
          <div class="panel-title">先做 <span class="cy">8K</span> 预训练，再扩到 <span class="gr">131K</span></div>
          <div class="panel-text">
            Evo 1.0 发布两个上下文版本：<b>8K 预训练版</b>与在它基础上扩展得到的 <b>131K 版</b>；两版都对外发布。
          </div>

          <div class="versions">
            <div class="ver-row v8">
              <div class="ver-top">
                <span class="ver-name">8K 版</span>
                <span class="ver-sub">预训练上下文</span>
                <span class="ver-val">8,192 bp</span>
              </div>
              <div class="ver-track">
                <div class="ver-fill f8" data-anim="growX" style="--d:.25s">8K · 预训练窗口</div>
              </div>
              <div class="ver-meta">
                <span>先在短窗口上完成预训练</span>
                <span><b>版本 1 / 2</b></span>
              </div>
            </div>

            <div class="ext-line">
              <span>从 8K 版本扩展（线性位置插值）</span>
              <span class="bar" data-anim="growX" style="--d:.32s"></span>
            </div>

            <div class="ver-row v131">
              <div class="ver-top">
                <span class="ver-name">131K 版</span>
                <span class="ver-sub">扩展上下文</span>
                <span class="ver-val">约 131,000 bp</span>
              </div>
              <div class="ver-track">
                <div class="ver-fill f131" data-anim="growX" style="--d:.38s">131K · 扩展窗口（约 16 倍）</div>
              </div>
              <div class="ver-meta">
                <span>在 8K 版本基础上扩展得到</span>
                <span><b>版本 2 / 2</b></span>
              </div>
            </div>
          </div>

          <div class="versions-foot">
            <span><b>两个版本都发布：</b>8K 与 131K 并存，供后续使用与对照。</span>
            <span class="ver-badges">
              <span class="v8">8K</span>
              <span class="v131">131K</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  `
});
