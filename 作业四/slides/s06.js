/* ============================================================
   Slide 06 · Evo 1.5 版本对比：8K 分支继续训练 + 约 50% 数据
   ============================================================ */
DECK.define({
  id: 6,
  section: 'PART 01 · Evo 1.5 版本对比',
  title: 'Evo 1.5：不是新架构，是在 1.0 的 8K 分支上多喂约 50% 数据',
  steps: 0,
  css: `
    [data-slide="6"] .content {
      display: grid;
      grid-template-columns: 1.06fr 1fr;
      gap: 18px;
    }
    [data-slide="6"] .col {
      min-height: 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    [data-slide="6"] .data-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 20px 24px 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      overflow: hidden;
    }
    [data-slide="6"] .dc-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
    }
    [data-slide="6"] .dc-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 26px;
      line-height: 1.18;
      color: var(--ink);
    }
    [data-slide="6"] .dc-title b { color: var(--blue); }
    [data-slide="6"] .dc-venue {
      text-align: right;
      font-size: 12.5px;
      line-height: 1.4;
      color: var(--gray);
      white-space: nowrap;
    }
    [data-slide="6"] .dc-venue b { color: var(--ink); font-weight: 600; }
    [data-slide="6"] .token-bars {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 22px;
      margin: 4px 0 auto;
    }
    [data-slide="6"] .tb-row {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    [data-slide="6"] .tb-top {
      display: flex;
      align-items: baseline;
      gap: 9px;
    }
    [data-slide="6"] .tb-top .name {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 24px;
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
      font-family: var(--serif);
      font-weight: 700;
      font-size: 30px;
      line-height: 1;
      color: var(--gray);
    }
    [data-slide="6"] .tb-row.now .tb-top .val { color: var(--blue); }
    [data-slide="6"] .tb-track {
      position: relative;
      height: 44px;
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
      height: 25px;
      padding: 0 10px;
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
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--amber-soft);
      border: 1px solid #EED3A8;
      font-size: 13.5px;
      line-height: 1.4;
      color: #6B4A17;
    }
    [data-slide="6"] .dc-note b { color: var(--amber); font-weight: 600; }

    [data-slide="6"] .branch-card {
      flex: 0 0 196px;
      padding: 16px 22px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      overflow: hidden;
    }
    [data-slide="6"] .bc-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 22px;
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
      grid-template-columns: 1fr 42px 1fr;
      align-items: center;
      gap: 0;
    }
    [data-slide="6"] .bnode {
      padding: 10px 12px;
      border-radius: 11px;
      border: 1.5px solid var(--line);
      background: #F8FAFD;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    [data-slide="6"] .bnode .bn {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 14px;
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
      font-size: 11.5px;
      line-height: 1.3;
      color: var(--gray);
    }
    [data-slide="6"] .bnode.now {
      border-color: var(--blue-line);
      background: #EFF5FF;
    }
    [data-slide="6"] .bnode.now .bn { color: var(--blue); }
    [data-slide="6"] .bnode.now .bn .dot { background: var(--blue); }
    [data-slide="6"] .bnode.dim { opacity: .72; }
    [data-slide="6"] .bnode.dim .bn { color: var(--gray); }
    [data-slide="6"] .branch-arrow {
      text-align: center;
      font-size: 19px;
      font-weight: 700;
      color: var(--blue);
    }
    [data-slide="6"] .branch-arrow.dim { color: var(--gray-2); }

    [data-slide="6"] .cmp-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 18px 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      overflow: hidden;
    }
    [data-slide="6"] .cc-col {
      min-width: 0;
      padding: 14px 16px;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="6"] .cc-col.chg {
      background: #EFF5FF;
      border: 1.5px solid var(--blue-line);
    }
    [data-slide="6"] .cc-col.same {
      background: #EFFBF5;
      border: 1.5px solid #BFE3D1;
    }
    [data-slide="6"] .cc-head {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 24px;
      line-height: 1;
    }
    [data-slide="6"] .cc-col.chg .cc-head { color: var(--blue); }
    [data-slide="6"] .cc-col.same .cc-head { color: var(--green); }
    [data-slide="6"] .cc-head .k {
      font-family: var(--sans);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: .12em;
      padding: 4px 7px;
      border-radius: 5px;
    }
    [data-slide="6"] .cc-col.chg .cc-head .k { background: var(--blue); color: #fff; }
    [data-slide="6"] .cc-col.same .cc-head .k { background: var(--green); color: #fff; }
    [data-slide="6"] .cc-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
    [data-slide="6"] .cc-list li {
      position: relative;
      padding-left: 18px;
      font-size: 14.5px;
      line-height: 1.45;
      color: #35415C;
    }
    [data-slide="6"] .cc-list li::before {
      content: '';
      position: absolute;
      left: 2px;
      top: 7px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--cc, var(--blue));
    }
    [data-slide="6"] .cc-col.chg .cc-list { --cc: var(--blue); }
    [data-slide="6"] .cc-col.same .cc-list { --cc: var(--green); }
    [data-slide="6"] .cc-list b { color: var(--ink); font-weight: 600; }
    [data-slide="6"] .cc-list .hl {
      display: inline-block;
      margin-top: 3px;
      padding: 2px 7px;
      border-radius: 6px;
      background: #fff;
      border: 1px solid var(--line);
      font-family: 'Inter', var(--sans);
      font-weight: 700;
      font-size: 13.5px;
      color: var(--ink);
      white-space: nowrap;
    }
    [data-slide="6"] .cc-note {
      margin-top: auto;
      padding: 10px 12px;
      border-radius: 10px;
      background: #fff;
      border: 1px solid var(--line);
      font-size: 13px;
      line-height: 1.4;
      color: #35415C;
    }
    [data-slide="6"] .cc-col.chg .cc-note b { color: var(--blue); }
    [data-slide="6"] .cc-col.same .cc-note b { color: var(--green); }

    [data-slide="6"] .use-card {
      flex: 0 0 142px;
      padding: 16px 22px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 10px;
      overflow: hidden;
      background: linear-gradient(140deg, #0F1A38, #1B2B74);
      border-color: #1B2B74;
      color: #fff;
    }
    [data-slide="6"] .uc-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 23px;
      line-height: 1.15;
      color: #fff;
    }
    [data-slide="6"] .uc-title b { color: #FFD36A; }
    [data-slide="6"] .uc-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }
    [data-slide="6"] .uc-tags span {
      display: inline-flex;
      align-items: center;
      height: 27px;
      padding: 0 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, .10);
      border: 1px solid rgba(141, 183, 255, .32);
      color: #DCE8FF;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · Evo 1.5 版本对比</div>
        <h1 class="slide-title">Evo 1.5：不是新架构，是在 1.0 的 <span class="hl">8K 分支</span>上多喂约 50% 数据</h1>
        <div class="premise">
          事实：Nature 2025-11 在线 / 2026-01 刊出 · 沿用同一套 32 层 StripedHyena 1 架构 · 上下文固定 8K · 论文后续结果均用 Evo 1.5。
        </div>
      </div>

      <div class="content">
        <div class="col">
          <div class="card data-card">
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
                  <div class="tb-fill old">315B token · 75,000 步</div>
                </div>
                <div class="tb-meta">
                  <span>继续训练的起点</span>
                  <span>8K 上下文</span>
                </div>
              </div>

              <div class="tb-row now">
                <div class="tb-top">
                  <span class="name">Evo 1.5</span>
                  <span class="model">8K 分支继续训练</span>
                  <span class="val">约 470B</span>
                </div>
                <div class="tb-track">
                  <div class="tb-fill new">约 470B token · 112,000 步</div>
                </div>
                <div class="tb-meta">
                  <span><b>+50%</b> 数据量（正文写 450B）</span>
                  <span class="plus-badge">约 +50%</span>
                </div>
              </div>
            </div>

            <div class="dc-note">
              <b>口径说明：</b>正文写 450B、Methods 写 470B；两者都对应“在 315B 基础上增加约 50%”这一事实，本页用约 470B。
            </div>
          </div>

          <div class="card branch-card">
            <div class="bc-title">训练分支：1.0 的 8K 分支继续往前走</div>
            <div class="bc-sub">Evo 1.5 停在 8K，不是从 131K 退回，也没有新架构</div>
            <div class="branch-grid">
              <div class="bnode dim">
                <div class="bn"><span class="dot"></span>Evo 1.0 · 131K 版</div>
                <div class="bd">8K 扩展后的长上下文版本；Evo 1.5 未在此分支继续</div>
              </div>
              <div class="branch-arrow dim">≠</div>
              <div class="bnode now">
                <div class="bn"><span class="dot"></span>Evo 1.0 8K → Evo 1.5</div>
                <div class="bd">同一架构、同一 8K 窗口，继续加数据到约 470B token</div>
              </div>
            </div>
          </div>
        </div>

        <div class="col">
          <div class="card cmp-card">
            <div class="cc-col chg">
              <div class="cc-head"><span class="k">变</span>Evo 1.5 改了什么</div>
              <ul class="cc-list">
                <li>训练数据：<b>315B → 约 470B token</b>，约 <b>+50%</b>。</li>
                <li>训练步数：<b>75,000 → 112,000 步</b>，在同一 8K 分支上继续预训练。</li>
                <li>质量验证更完整：单基因补全、trp 操纵子补全通过后才进湿实验。</li>
              </ul>
              <div class="cc-note"><b>定位：</b>这是同一底座上的数据升级版，不是 Evo 1.6 式的新架构。</div>
            </div>
            <div class="cc-col same">
              <div class="cc-head"><span class="k">不变</span>没有改什么</div>
              <ul class="cc-list">
                <li><b>架构不变：</b>32 层 = 29 层 Hyena + 3 层注意力（第 9 / 17 / 25 层）。</li>
                <li><b>上下文不变：</b>固定 <b>8K</b>；不是新架构，也不是 131K 分支。</li>
                <li><b>模型定位不变：</b>单碱基字符级 Token 的预训练 Base 模型。</li>
              </ul>
              <span class="hl">一句话：同一架构 + 同一 8K 窗口 + 更多数据</span>
              <div class="cc-note"><b>所以：</b>1.5 的能力变化，主要来自多喂的那约 50% 数据，而不是换模型结构。</div>
            </div>
          </div>

          <div class="card use-card">
            <div class="uc-title">论文后续结果，<b>全部用 Evo 1.5</b></div>
            <div class="uc-tags">
              <span>Result 1 · 上下文补全验证</span>
              <span>Result 2 · T2TA / T3TA</span>
              <span>Result 3 · 抗 CRISPR</span>
              <span>Result 4 · SynGenome</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
