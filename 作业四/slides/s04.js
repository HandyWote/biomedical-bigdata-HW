/* ============================================================
   Slide 04 · Results 任务地图：补全 → 功能实验 → 规模化
   ============================================================ */
DECK.define({
  id: 4,
  section: 'PART 01 · Results 任务地图',
  title: '三步任务地图：补全 → 功能实验 → 规模化',
  steps: 0,
  css: `
    [data-slide="4"] .content {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    [data-slide="4"] .map-intro {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      padding: 14px 20px;
      border-radius: 12px;
      background: var(--soft);
      border: 1px solid var(--line);
      font-size: 15px;
      line-height: 1.4;
      color: #35415C;
    }
    [data-slide="4"] .map-intro b { color: var(--ink); font-weight: 600; }
    [data-slide="4"] .map-intro .tag {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      height: 28px;
      padding: 0 12px;
      border-radius: 999px;
      background: var(--blue);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .05em;
      white-space: nowrap;
    }

    [data-slide="4"] .chain {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: 1fr 76px 1fr 76px 1fr;
      align-items: stretch;
    }
    [data-slide="4"] .step-card {
      position: relative;
      min-width: 0;
      padding: 30px 30px 26px;
      border-radius: 18px;
      border: 1px solid var(--line);
      border-top: 7px solid var(--rc, var(--blue));
      background: #fff;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow: hidden;
    }
    [data-slide="4"] .step-card.r1 { --rc: #0B6AE9; }
    [data-slide="4"] .step-card.r2 { --rc: #0E8F9C; }
    [data-slide="4"] .step-card.r3 { --rc: #0E8F62; }
    [data-slide="4"] .step-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    [data-slide="4"] .step-no {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: 16px;
      background: var(--soft);
      border: 1px solid var(--line);
      color: var(--rc);
      font-family: var(--sans);
      font-weight: 700;
      font-size: 32px;
      line-height: 1;
    }
    [data-slide="4"] .step-tag {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 28px;
      padding: 0 12px;
      border-radius: 999px;
      background: #F8FAFD;
      border: 1px solid var(--line);
      color: var(--rc);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .06em;
      white-space: nowrap;
    }
    [data-slide="4"] .step-tag .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--rc);
    }
    [data-slide="4"] .step-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 42px;
      line-height: 1.14;
      color: var(--ink);
    }
    [data-slide="4"] .step-title .en {
      display: block;
      margin-top: 4px;
      font-family: var(--sans);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--rc);
    }
    [data-slide="4"] .step-q {
      padding: 14px 16px;
      border-radius: 12px;
      background: #F8FAFD;
      border-left: 4px solid var(--rc);
      font-family: var(--sans);
      font-weight: 700;
      font-size: 22px;
      line-height: 1.35;
      color: var(--ink);
    }
    [data-slide="4"] .step-desc {
      font-size: 16px;
      line-height: 1.65;
      color: #4B5770;
    }
    [data-slide="4"] .step-desc b { color: var(--ink); font-weight: 600; }
    [data-slide="4"] .step-visual {
      margin-top: auto;
      min-height: 128px;
      padding: 16px 18px;
      border-radius: 12px;
      background: #FBFCFE;
      border: 1px dashed var(--line);
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 10px;
    }
    [data-slide="4"] .vis-line {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    [data-slide="4"] .vis-chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 42px;
      height: 38px;
      padding: 0 10px;
      border-radius: 9px;
      background: var(--rc);
      color: #fff;
      font-family: 'Inter', var(--sans);
      font-size: 14px;
      font-weight: 700;
      letter-spacing: .04em;
      white-space: nowrap;
    }
    [data-slide="4"] .vis-chip.ghost {
      background: #fff;
      border: 1.5px solid var(--line);
      color: var(--ink);
    }
    [data-slide="4"] .vis-arrow {
      color: var(--rc);
      font-size: 18px;
      font-weight: 700;
    }
    [data-slide="4"] .vis-cap {
      font-size: 12.5px;
      line-height: 1.35;
      color: var(--gray-2);
    }
    [data-slide="4"] .chain-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--blue);
      font-size: 32px;
      font-weight: 700;
    }

    [data-slide="4"] .map-foot {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      padding: 12px 18px;
      border-radius: 12px;
      background: linear-gradient(120deg, #F2F6FF, #EFFBF5);
      border: 1px solid var(--line);
      font-size: 14.5px;
      line-height: 1.4;
      color: #35415C;
    }
    [data-slide="4"] .map-foot b { color: var(--ink); font-weight: 600; }
    [data-slide="4"] .map-foot .src { font-size: 12px; color: var(--gray-2); white-space: nowrap; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · Results 任务地图</div>
        <h1 class="slide-title">三步任务地图：<span class="hl">补全 → 功能实验 → 规模化</span></h1>
        <div class="premise">
          本页只画论文 Results 的路线图：先做补全，再做功能实验，最后走向规模化；不提前交代任何结果。
        </div>
      </div>

      <div class="content">
        <div class="map-intro">
          <span><b>读图方式：</b>从左到右依次推进，每一步只回答一个阶段性问题。</span>
          <span class="tag">路线图 · 不剧透</span>
        </div>

        <div class="chain">
          <div class="step-card r1" data-anim="rise" style="--d:.05s">
            <div class="step-top">
              <span class="step-no">1</span>
              <span class="step-tag"><span class="dot"></span>STEP 1</span>
            </div>
            <div class="step-title">
              补全
              <span class="en">Completion</span>
            </div>
            <div class="step-q">模型能顺着上下文，补出原本该有的序列吗？</div>
            <div class="step-desc">
              先拿已知功能的基因做上下文，让模型往下续写；检查它能否<b>补全已有功能基因</b>，而不是只会随机吐出字母。
            </div>
            <div class="step-visual">
              <div class="vis-line">
                <span class="vis-chip ghost">已知基因</span>
                <span class="vis-arrow">→</span>
                <span class="vis-chip">补全候选</span>
              </div>
              <div class="vis-cap">视觉：已知上下文 → 模型续写 → 待检验的补全序列</div>
            </div>
          </div>

          <div class="chain-arrow" aria-hidden="true" data-anim="fade" style="--d:.16s">→</div>

          <div class="step-card r2" data-anim="rise" style="--d:.14s">
            <div class="step-top">
              <span class="step-no">2</span>
              <span class="step-tag"><span class="dot"></span>STEP 2</span>
            </div>
            <div class="step-title">
              功能实验
              <span class="en">Functional Assay</span>
            </div>
            <div class="step-q">续写出来的序列，放进活细菌里真的管用吗？</div>
            <div class="step-desc">
              把候选序列合成真 DNA，导入大肠杆菌等活细胞，做<b>湿实验功能验证</b>；只有真实细胞里管用，才算“有功能”。
            </div>
            <div class="step-visual">
              <div class="vis-line">
                <span class="vis-chip ghost">候选序列</span>
                <span class="vis-arrow">→</span>
                <span class="vis-chip">合成 DNA</span>
                <span class="vis-arrow">→</span>
                <span class="vis-chip">活细菌测活</span>
              </div>
              <div class="vis-cap">视觉：计算机候选 → 真实 DNA → 细胞功能读出</div>
            </div>
          </div>

          <div class="chain-arrow" aria-hidden="true" data-anim="fade" style="--d:.25s">→</div>

          <div class="step-card r3" data-anim="rise" style="--d:.23s">
            <div class="step-top">
              <span class="step-no">3</span>
              <span class="step-tag"><span class="dot"></span>STEP 3</span>
            </div>
            <div class="step-title">
              规模化
              <span class="en">Scale-up</span>
            </div>
            <div class="step-q">单个验证跑通后，能不能批量生成与筛选？</div>
            <div class="step-desc">
              把前面跑通的流程从单个候选扩展到<b>批量生成与批量筛选</b>，让这套方法能在更大规模上重复使用。
            </div>
            <div class="step-visual">
              <div class="vis-line">
                <span class="vis-chip ghost">单个验证</span>
                <span class="vis-arrow">→</span>
                <span class="vis-chip">批量生成</span>
                <span class="vis-arrow">→</span>
                <span class="vis-chip">批量筛选</span>
              </div>
              <div class="vis-cap">视觉：单点跑通 → 批量流水线 → 批量筛选</div>
            </div>
          </div>
        </div>

        <div class="map-foot">
          <span><b>地图一句话：</b>先证明“能补全”，再证明“真能干活”，最后把流程“做成规模”。</span>
          <span class="src">具体结果见后续页面</span>
        </div>
      </div>
    </div>
  `
});
