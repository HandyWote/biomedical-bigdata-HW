/* ============================================================
   Slide 09 · 支线 · 我们的反问：为什么停在 8K
   ============================================================ */
DECK.define({
  id: 17,
  section: '支线 · 我们的反问 · 为什么停在 8K',
  title: 'Evo 1.5 为什么停在 8K？论文没解释，只能分清事实与推断',
  steps: 0,
  css: `
    [data-slide="17"] .content {
      display: grid;
      grid-template-columns: 0.98fr 1.02fr;
      gap: 18px;
      height: 100%;
    }
    [data-slide="17"] .col {
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    [data-slide="17"] .card-pad {
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
    [data-slide="17"] .sec-head {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 0 0 auto;
    }
    [data-slide="17"] .sec-tag {
      display: inline-flex;
      align-items: center;
      height: 28px;
      padding: 0 11px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 700;
      letter-spacing: .04em;
      white-space: nowrap;
    }
    [data-slide="17"] .sec-tag.blue { background: var(--blue); color: #fff; }
    [data-slide="17"] .sec-tag.amber { background: var(--amber); color: #fff; }
    [data-slide="17"] .sec-tag.red { background: var(--red); color: #fff; }
    [data-slide="17"] .sec-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 25px;
      line-height: 1.15;
      color: var(--ink);
    }
    [data-slide="17"] .sec-title b { color: var(--blue); font-weight: 700; }

    /* ---------- fork diagram ---------- */
    [data-slide="17"] .fork-card {
      flex: 0 0 396px;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="17"] .fork-sub {
      font-size: 14px;
      line-height: 1.4;
      color: var(--gray);
    }
    [data-slide="17"] .fork-root {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      height: 48px;
      border-radius: 11px;
      background: #F7F9FD;
      border: 1.5px solid var(--line);
      font-size: 16px;
      font-weight: 600;
      color: var(--ink);
    }
    [data-slide="17"] .fork-root small {
      font-size: 12.5px;
      font-weight: 400;
      color: var(--gray);
    }
    [data-slide="17"] .fork-branches {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    [data-slide="17"] .branch {
      position: relative;
      min-width: 0;
      padding: 12px 12px 11px;
      border-radius: 13px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      overflow: hidden;
    }
    [data-slide="17"] .branch.left {
      background: var(--blue-soft);
      border: 1.5px solid var(--blue-line);
    }
    [data-slide="17"] .branch.right {
      background: #F8F9FC;
      border: 1.5px dashed var(--line);
    }
    [data-slide="17"] .branch-label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      color: var(--gray);
      line-height: 1.2;
    }
    [data-slide="17"] .branch.left .branch-label { color: var(--blue); }
    [data-slide="17"] .k8-chip {
      display: flex;
      align-items: center;
      gap: 12px;
      height: 84px;
      padding: 0 16px;
      border-radius: 14px;
      background: linear-gradient(135deg, #0F1A38 0%, #1B2B74 100%);
      color: #fff;
      box-shadow: 0 10px 24px rgba(15, 26, 56, .22);
    }
    [data-slide="17"] .k8-num {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 50px;
      line-height: 1;
      color: #7FE3EC;
      letter-spacing: -.02em;
    }
    [data-slide="17"] .k8-tx {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 14.5px;
      font-weight: 600;
      line-height: 1.25;
      white-space: nowrap;
    }
    [data-slide="17"] .k8-tx small {
      font-size: 11.5px;
      font-weight: 400;
      color: #9DB9FF;
      letter-spacing: .02em;
    }
    [data-slide="17"] .branch-arrow {
      text-align: center;
      font-size: 15px;
      font-weight: 700;
      color: var(--blue);
      line-height: 1;
    }
    [data-slide="17"] .evo15-box {
      padding: 8px 10px;
      border-radius: 10px;
      background: #fff;
      border: 1px solid var(--blue-line);
      font-size: 13.5px;
      line-height: 1.35;
      color: #2B3856;
    }
    [data-slide="17"] .evo15-box b { color: var(--blue); font-weight: 700; }
    [data-slide="17"] .ver131 {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
      padding: 8px 10px;
      border-radius: 10px;
      background: #fff;
      border: 1px solid var(--line);
    }
    [data-slide="17"] .ver131 .v {
      font-family: var(--sans);
      font-size: 25px;
      font-weight: 700;
      color: var(--ink);
      line-height: 1.1;
      white-space: nowrap;
    }
    [data-slide="17"] .ver131 .d {
      font-size: 12.5px;
      line-height: 1.35;
      color: var(--gray);
    }
    [data-slide="17"] .fork-legend {
      flex: 0 0 auto;
      font-size: 12.5px;
      line-height: 1.35;
      color: var(--gray);
    }

    /* ---------- facts ---------- */
    [data-slide="17"] .fact-card {
      flex: 1 1 auto;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="17"] .fact-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    [data-slide="17"] .fact-list li {
      position: relative;
      padding: 10px 12px 10px 40px;
      border-radius: 10px;
      background: #F8FAFD;
      border: 1px solid var(--line);
      font-size: 15px;
      line-height: 1.45;
      color: #35415C;
    }
    [data-slide="17"] .fact-list li::before {
      content: '✓';
      position: absolute;
      left: 11px;
      top: 10px;
      width: 19px;
      height: 19px;
      border-radius: 50%;
      background: var(--blue);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    [data-slide="17"] .fact-list b { color: var(--ink); font-weight: 600; }
    [data-slide="17"] .fact-foot {
      margin-top: auto;
      padding: 10px 12px;
      border-radius: 10px;
      background: var(--blue-soft);
      border: 1px solid var(--blue-line);
      font-size: 14px;
      line-height: 1.4;
      color: #2B3856;
    }
    [data-slide="17"] .fact-foot b { color: var(--blue); font-weight: 700; }

    /* ---------- inference ---------- */
    [data-slide="17"] .infer-card {
      flex: 0 0 520px;
      gap: 12px;
      overflow: hidden;
    }
    [data-slide="17"] .infer-list {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    [data-slide="17"] .infer-item {
      flex: 1 1 0;
      min-height: 0;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 12px;
      background: #FFFBF4;
      border: 1px solid #F0DFC4;
    }
    [data-slide="17"] .infer-no {
      flex: 0 0 34px;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--amber-soft);
      border: 1px solid #E9C892;
      color: var(--amber);
      font-family: var(--sans);
      font-size: 20px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    [data-slide="17"] .infer-body {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    [data-slide="17"] .infer-title {
      font-size: 17.5px;
      font-weight: 700;
      line-height: 1.25;
      color: var(--ink);
    }
    [data-slide="17"] .infer-desc {
      font-size: 14px;
      line-height: 1.4;
      color: #5A4320;
    }
    [data-slide="17"] .infer-desc b { color: #7A4A00; font-weight: 700; }

    /* ---------- myth box ---------- */
    [data-slide="17"] .myth-card {
      flex: 1 1 auto;
      padding: 18px 20px;
      justify-content: center;
      border-radius: 16px;
      background: #FFF6F4;
      border: 1.5px solid rgba(188, 51, 37, .32);
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 8px;
      overflow: hidden;
    }
    [data-slide="17"] .myth-head {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 15px;
      font-weight: 700;
      color: var(--red);
    }
    [data-slide="17"] .myth-head .x {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: var(--red);
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
    }
    [data-slide="17"] .myth-main {
      font-family: var(--sans);
      font-size: 23px;
      font-weight: 700;
      line-height: 1.2;
      color: #8E261B;
    }
    [data-slide="17"] .myth-desc {
      font-size: 14px;
      line-height: 1.45;
      color: #6B332B;
    }
    [data-slide="17"] .myth-desc b { color: #8E261B; font-weight: 600; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">支线 · 我们的反问 · 为什么停在 8K</div>
        <h1 class="slide-title">Evo 1.5 为什么停在 <span class="hl">8K</span>？论文没解释，只能分清事实与推断</h1>
        <div class="premise">
          Evo 1 同时发布 <b>8K 与 131K</b> 两版；Evo 1.5 是在 <b>8K 分支</b>上继续加约 50% 数据，不是从 131K 退回。
        </div>
      </div>

      <div class="content">
        <!-- 左列：事实与分支图 -->
        <div class="col">
          <div class="card card-pad fork-card" data-anim="rise" style="--d:.05s">
            <div class="sec-head">
              <span class="sec-tag blue">事实</span>
              <div class="sec-title">Evo 1 有两版，<b>Evo 1.5 选了 8K 分支</b></div>
            </div>
            <div class="fork-sub">确认的是“选了哪条分支继续加数据”，不是“从 131K 缩回 8K”。</div>
            <div class="fork-root">
              Evo 1
              <small>同时发布 8K 版与 131K 版</small>
            </div>
            <div class="fork-branches">
              <div class="branch left">
                <div class="branch-label"><span>8K 分支</span><span>继续训练</span></div>
                <div class="k8-chip" data-shared-id="shared-8k-chip">
                  <span class="k8-num">8K</span>
                  <span class="k8-tx">Evo 1.5<small>在 8K 分支继续训练</small></span>
                </div>
                <div class="branch-arrow">↓ 继续加约 50% 数据</div>
                <div class="evo15-box">
                  继续到约 <b>470B token</b>（约 +50%），架构不变。
                </div>
              </div>
              <div class="branch right">
                <div class="branch-label"><span>131K 分支</span><span>仅 Evo 1</span></div>
                <div class="ver131">
                  <span class="v">131K 版</span>
                  <div class="d">由 8K 预训练后线性位置插值扩展；Evo 1.5 没有 131K 版本。</div>
                </div>
                <div class="branch-arrow" style="color:var(--gray-2)">论文未解释为何不继续</div>
              </div>
            </div>
            <div class="fork-legend">注：8K 约 8,192 bp；图中只对照论文明确给出的 8K / 131K 两个分支。</div>
          </div>

          <div class="card card-pad fact-card" data-anim="rise" style="--d:.15s">
            <div class="sec-head">
              <span class="sec-tag blue">可核对</span>
              <div class="sec-title">论文里能确认的三条事实</div>
            </div>
            <ul class="fact-list">
              <li><b>Evo 1.5 基于 Evo 1 的 8K 分支</b>继续预训练；架构不变，上下文仍为 8K。</li>
              <li><b>Evo 1 同时有 8K / 131K 两个版本</b>：先在 8K 预训练，再用线性位置插值扩到 131K。</li>
              <li><b>论文没有解释为什么不用 131K</b>；能确认的只是它选择了 8K 分支继续加数据。</li>
            </ul>
            <div class="fact-foot">
              <b>关键：</b>要问的是“为什么停在 8K”，不是“为何从 131K 退回”；二者不能混为一谈。
            </div>
          </div>
        </div>

        <!-- 右列：推断 + 事实/推断边界 -->
        <div class="col">
          <div class="card card-pad infer-card" data-anim="rise" style="--d:.2s">
            <div class="sec-head">
              <span class="sec-tag amber">推断</span>
              <div class="sec-title">我们的三条合理推断，<b>不是论文结论</b></div>
            </div>
            <div class="infer-list">
              <div class="infer-item">
                <span class="infer-no">1</span>
                <div class="infer-body">
                  <div class="infer-title">131K 继续训练成本高</div>
                  <div class="infer-desc">Evo 1 第二阶段用 <b>128 张 A100 训两周</b>，才把 8K 扩到 131K；继续在长窗口上加数据代价更大。</div>
                </div>
              </div>
              <div class="infer-item">
                <span class="infer-no">2</span>
                <div class="infer-body">
                  <div class="infer-title">基因级 / 操纵子级任务 8K 已够用</div>
                  <div class="infer-desc">Result 1 的验证对象是单基因和 trp 操纵子；论文先在 8K 上验证生成质量，再进入湿实验。</div>
                </div>
              </div>
              <div class="infer-item">
                <span class="infer-no">3</span>
                <div class="infer-body">
                  <div class="infer-title">固定窗口，只加数据，便于控制变量</div>
                  <div class="infer-desc">保持 8K 窗口不变，可以更干净地观察数据量从约 315B 增到约 470B 带来的质量变化。</div>
                </div>
              </div>
            </div>
          </div>

          <div class="myth-card" data-anim="rise" style="--d:.3s">
            <div class="myth-head"><span class="x">!</span>必须区分：推断不能当结论</div>
            <div class="myth-main">以上三条只是合理推断，论文没有解释原因</div>
            <div class="myth-desc">
              论文只确认<b>选了 8K 分支继续加数据</b>；131K 为何不继续、成本与任务匹配等判断都缺论文证据，不能当作结论。
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
