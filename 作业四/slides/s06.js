/* ============================================================
   Slide 06 · Evo 1.5：沿 8K 分支继续预训练，约 +50%
   ============================================================ */
DECK.define({
  id: 6,
  section: 'PART 01 · Evo 1.5',
  title: 'Evo 1.5：沿 8K 分支继续预训练，数据量约 +50%',
  steps: 0,
  css: `
    [data-slide="6"] .content {
      display: grid;
      grid-template-columns: 1.12fr 1fr;
      gap: 18px;
    }
    [data-slide="6"] .col {
      min-height: 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    [data-slide="6"] .data-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 24px 26px 22px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow: hidden;
    }
    [data-slide="6"] .dc-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
    }
    [data-slide="6"] .dc-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 29px;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="6"] .dc-title b { color: var(--blue); }
    [data-slide="6"] .dc-venue {
      text-align: right;
      font-size: 12.5px;
      line-height: 1.45;
      color: var(--gray);
      white-space: nowrap;
    }
    [data-slide="6"] .dc-venue b { color: var(--ink); font-weight: 600; }
    [data-slide="6"] .token-bars {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 24px;
      margin: 4px 0 auto;
    }
    [data-slide="6"] .tb-row {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    [data-slide="6"] .tb-top {
      display: flex;
      align-items: baseline;
      gap: 9px;
    }
    [data-slide="6"] .tb-top .name {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 26px;
      color: var(--ink);
      line-height: 1;
    }
    [data-slide="6"] .tb-top .model {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--gray);
    }
    [data-slide="6"] .tb-top .val {
      margin-left: auto;
      font-family: var(--sans);
      font-weight: 700;
      font-size: 32px;
      line-height: 1;
      color: var(--gray);
    }
    [data-slide="6"] .tb-row.now .tb-top .val { color: var(--blue); }
    [data-slide="6"] .tb-track {
      position: relative;
      height: 46px;
      border-radius: 10px;
      background: #F0F3F9;
      border: 1px solid var(--line);
      overflow: hidden;
    }
    [data-slide="6"] .tb-fill {
      height: 100%;
      border-radius: 9px;
      display: flex;
      align-items: center;
      padding: 0 14px;
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: .01em;
      white-space: nowrap;
    }
    [data-slide="6"] .tb-fill.old {
      width: 67%;
      background: linear-gradient(90deg, #7C879B, #A5AFBF);
    }
    [data-slide="6"] .tb-fill.new {
      width: 100%;
      background: linear-gradient(90deg, #0B6AE9, #3D8DFF);
      box-shadow: 0 0 0 1px rgba(11, 106, 233, .25);
    }
    [data-slide="6"] .tb-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 13px;
      color: var(--gray);
    }
    [data-slide="6"] .tb-meta b { color: var(--ink); font-weight: 600; }
    [data-slide="6"] .plus-badge {
      display: inline-flex;
      align-items: center;
      height: 26px;
      padding: 0 11px;
      border-radius: 999px;
      background: var(--green-soft);
      border: 1px solid #BFE3D1;
      color: var(--green);
      font-size: 12.5px;
      font-weight: 700;
      white-space: nowrap;
    }
    [data-slide="6"] .dc-note {
      margin-top: auto;
      padding: 11px 14px;
      border-radius: 10px;
      background: var(--amber-soft);
      border: 1px solid #EED3A8;
      font-size: 13.5px;
      line-height: 1.42;
      color: #6B4A17;
    }
    [data-slide="6"] .dc-note b { color: var(--amber); font-weight: 600; }

    [data-slide="6"] .branch-card {
      flex: 0 0 226px;
      padding: 20px 24px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="6"] .bc-kicker {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--blue);
    }
    [data-slide="6"] .bc-kicker::before {
      content: '';
      width: 18px;
      height: 3px;
      border-radius: 2px;
      background: var(--blue);
    }
    [data-slide="6"] .bc-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 23px;
      line-height: 1.15;
      color: var(--ink);
    }
    [data-slide="6"] .bc-sub {
      font-size: 12.5px;
      color: var(--gray);
    }
    [data-slide="6"] .branch-grid {
      flex: 1 1 auto;
      display: grid;
      grid-template-columns: 1fr 46px 1fr;
      align-items: center;
      gap: 0;
    }
    [data-slide="6"] .bnode {
      padding: 12px 14px;
      border-radius: 11px;
      border: 1.5px solid var(--line);
      background: #F8FAFD;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    [data-slide="6"] .bnode .bn {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 14.5px;
      font-weight: 700;
      color: var(--ink);
    }
    [data-slide="6"] .bnode .bn .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--gray-2);
    }
    [data-slide="6"] .bnode .bd {
      font-size: 12px;
      line-height: 1.35;
      color: var(--gray);
    }
    [data-slide="6"] .bnode.now {
      border-color: var(--blue-line);
      background: #EFF5FF;
    }
    [data-slide="6"] .bnode.now .bn { color: var(--blue); }
    [data-slide="6"] .bnode.now .bn .dot { background: var(--blue); }
    [data-slide="6"] .branch-arrow {
      text-align: center;
      font-size: 22px;
      font-weight: 700;
      color: var(--blue);
    }

    [data-slide="6"] .use-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 20px 24px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      overflow: hidden;
      background: linear-gradient(140deg, #0F1A38, #1B2B74);
      border-color: #1B2B74;
      color: #fff;
    }
    [data-slide="6"] .uc-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.2;
      color: #fff;
    }
    [data-slide="6"] .uc-title b { color: #FFD36A; }
    [data-slide="6"] .uc-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    [data-slide="6"] .uc-tags span {
      display: inline-flex;
      align-items: center;
      height: 30px;
      padding: 0 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, .10);
      border: 1px solid rgba(141, 183, 255, .32);
      color: #DCE8FF;
      font-size: 12.5px;
      font-weight: 600;
      white-space: nowrap;
    }
    [data-slide="6"] .uc-line {
      font-size: 14px;
      line-height: 1.55;
      color: #C7D5F5;
    }
    [data-slide="6"] .uc-line b { color: #fff; font-weight: 600; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · Evo 1.5</div>
        <h1 class="slide-title">Evo 1.5：沿 <span class="hl">8K 分支</span>继续预训练，数据量约 <span class="hl-green">+50%</span></h1>
        <div class="premise">
          Nature 2025-11 在线 / 2026-01 刊出 · 在 Evo 1.0 的 8K 版本基础上继续预训练，把数据量再往上加约一半。
        </div>
      </div>

      <div class="content">
        <div class="col">
          <div class="card data-card" data-anim="rise" style="--d:.05s">
            <div class="dc-head">
              <div class="dc-title">训练数据：<b>315B → 约 470B token</b></div>
              <div class="dc-venue"><b>Nature 2025-11 在线</b><br>2026-01 刊出 · Nature 649, 749–758</div>
            </div>

            <div class="token-bars">
              <div class="tb-row">
                <div class="tb-top">
                  <span class="name">Evo 1.0</span>
                  <span class="model">8K 分支</span>
                  <span class="val">315B</span>
                </div>
                <div class="tb-track">
                  <div class="tb-fill old" data-anim="growX" style="--d:.16s">315B token · 75,000 步</div>
                </div>
                <div class="tb-meta">
                  <span>继续预训练的起点</span>
                  <span>8K 上下文</span>
                </div>
              </div>

              <div class="tb-row now">
                <div class="tb-top">
                  <span class="name">Evo 1.5</span>
                  <span class="model">沿 8K 分支继续</span>
                  <span class="val">约 470B</span>
                </div>
                <div class="tb-track">
                  <div class="tb-fill new" data-anim="growX" style="--d:.30s">约 470B token · 112,000 步</div>
                </div>
                <div class="tb-meta">
                  <span><b>+50%</b> 数据量（正文写 450B）</span>
                  <span class="plus-badge" data-anim="pop" style="--d:.55s">约 +50%</span>
                </div>
              </div>
            </div>

            <div class="dc-note">
              <b>口径说明：</b>正文写 450B、Methods 写 470B；两者都对应“在 315B 基础上增加约 50%”这一事实，本页用约 470B。
            </div>
          </div>
        </div>

        <div class="col">
          <div class="card branch-card" data-anim="rise" style="--d:.14s">
            <div class="bc-kicker">Branch · 训练路线</div>
            <div class="bc-title" data-shared-id="shared-8k-chip">沿着 Evo 1.0 的 8K 分支继续预训练</div>
            <div class="bc-sub">起点是 8K 版本，Evo 1.5 继续停在 8K 窗口上训练</div>
            <div class="branch-grid">
              <div class="bnode">
                <div class="bn"><span class="dot"></span>Evo 1.0 · 8K 版</div>
                <div class="bd">315B token · 75,000 步</div>
              </div>
              <div class="branch-arrow" data-anim="fade" style="--d:.30s">→</div>
              <div class="bnode now">
                <div class="bn"><span class="dot"></span>Evo 1.5 · 8K 版</div>
                <div class="bd">约 470B token · 112,000 步</div>
              </div>
            </div>
          </div>

          <div class="card use-card" data-anim="rise" style="--d:.24s">
            <div class="uc-title">一句话：<b>同一 8K 分支 + 约 50% 更多数据</b></div>
            <div class="uc-tags">
              <span>起点：Evo 1.0 8K 版</span>
              <span>继续预训练</span>
              <span>数据量约 +50%</span>
              <span>窗口保持 8K</span>
            </div>
            <div class="uc-line">
              从 <b>315B token</b> 继续训练到 <b>约 470B token</b>，步数从 <b>75,000</b> 增加到 <b>112,000</b>。
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
