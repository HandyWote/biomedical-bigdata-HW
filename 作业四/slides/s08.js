/* ============================================================
   Slide 08 · 支线 · 我们的反问：补得像 = 有功能吗？
   ============================================================ */
DECK.define({
  id: 8,
  section: '支线 · 我们的反问 · 补全与功能',
  title: '补全得再像，能证明新序列有功能吗？',
  steps: 0,
  css: `
    [data-slide="8"] .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-height: 0;
    }
    [data-slide="8"] .ask-grid {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
      gap: 18px;
    }
    [data-slide="8"] .card-pad {
      padding: 18px 20px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 0;
      overflow: hidden;
    }
    [data-slide="8"] .card-head {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    [data-slide="8"] .head-mark {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 30px;
      padding: 0 11px;
      border-radius: 8px;
      background: var(--ink);
      color: #fff;
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: .04em;
      white-space: nowrap;
    }
    [data-slide="8"] .head-mark.blue { background: var(--blue); }
    [data-slide="8"] .head-mark.amber { background: var(--amber); }
    [data-slide="8"] .card-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 23px;
      line-height: 1.15;
      color: var(--ink);
      white-space: nowrap;
    }
    [data-slide="8"] .card-note {
      margin-left: auto;
      font-size: 12.5px;
      color: var(--gray);
      line-height: 1.3;
      white-space: nowrap;
    }
    [data-slide="8"] .split {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-rows: 1fr 1fr;
      gap: 12px;
    }
    [data-slide="8"] .split-box {
      padding: 14px 16px;
      border-radius: 13px;
      border: 1.5px solid var(--line);
      background: var(--soft);
      display: flex;
      flex-direction: column;
      gap: 9px;
      min-height: 0;
    }
    [data-slide="8"] .split-box.can {
      border-color: #C9DBFC;
      background: linear-gradient(120deg, #F3F8FF, #FFFFFF 74%);
    }
    [data-slide="8"] .split-box.cannot {
      border-color: #F0CFC9;
      background: linear-gradient(120deg, #FFF7F5, #FFFFFF 74%);
    }
    [data-slide="8"] .split-k {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
    }
    [data-slide="8"] .split-box.can .split-k { color: var(--blue); }
    [data-slide="8"] .split-box.cannot .split-k { color: var(--red); }
    [data-slide="8"] .split-k i {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 7px;
      color: #fff;
      font-style: normal;
      font-size: 13px;
      font-weight: 700;
    }
    [data-slide="8"] .split-box.can .split-k i { background: var(--blue); }
    [data-slide="8"] .split-box.cannot .split-k i { background: var(--red); }
    [data-slide="8"] .split-box ul {
      margin: 0;
      padding-left: 20px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      font-size: 14.5px;
      line-height: 1.42;
      color: #35415C;
    }
    [data-slide="8"] .split-box li b { color: var(--ink); font-weight: 600; }

    /* right visual */
    [data-slide="8"] .visual-card {
      padding: 18px 20px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 0;
      overflow: hidden;
    }
    [data-slide="8"] .q-flow {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
    }
    [data-slide="8"] .q-node {
      padding: 15px 18px;
      border-radius: 14px;
      border: 1.5px solid var(--line);
      background: #fff;
      display: flex;
      align-items: center;
      gap: 16px;
      min-width: 0;
    }
    [data-slide="8"] .q-node.metric {
      border-color: #C9DBFC;
      background: linear-gradient(120deg, #F2F7FF, #FFFFFF 78%);
    }
    [data-slide="8"] .q-node.func {
      border-color: #CBE7D9;
      background: linear-gradient(120deg, #F2FBF7, #FFFFFF 78%);
    }
    [data-slide="8"] .q-icon {
      flex: 0 0 auto;
      width: 58px;
      height: 58px;
      border-radius: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Inter', var(--sans);
      font-weight: 700;
      font-size: 23px;
      line-height: 1;
      color: #fff;
    }
    [data-slide="8"] .q-node.metric .q-icon { background: linear-gradient(145deg, #0B6AE9, #3A8EFF); }
    [data-slide="8"] .q-node.func .q-icon { background: linear-gradient(145deg, #0E8F62, #35B385); }
    [data-slide="8"] .q-text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    [data-slide="8"] .q-text .k {
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: .08em;
      color: var(--gray-2);
      line-height: 1.2;
    }
    [data-slide="8"] .q-text b {
      font-family: var(--sans);
      font-size: 21px;
      font-weight: 700;
      line-height: 1.18;
      color: var(--ink);
    }
    [data-slide="8"] .q-text span {
      font-size: 12.5px;
      line-height: 1.35;
      color: var(--gray);
    }
    [data-slide="8"] .q-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      font-family: 'Inter', var(--sans);
      font-weight: 700;
      font-size: 15px;
      color: var(--gray-2);
    }
    [data-slide="8"] .q-arrow .mark {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: #FFF4E4;
      border: 1.5px solid #F0D0A2;
      color: var(--amber);
      font-size: 25px;
      line-height: 1;
    }
    [data-slide="8"] .answer-box {
      padding: 14px 16px;
      border-radius: 12px;
      border: 1.5px solid #F0CFC9;
      background: #FFF7F5;
      display: flex;
      align-items: center;
      gap: 14px;
    }
    [data-slide="8"] .answer-box b {
      font-family: var(--sans);
      font-size: 23px;
      font-weight: 700;
      color: var(--red);
      white-space: nowrap;
    }
    [data-slide="8"] .answer-box span {
      font-size: 13px;
      line-height: 1.42;
      color: #5A3A35;
    }

    /* bottom fact / judgment strip */
    [data-slide="8"] .judge-strip {
      flex: 0 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    [data-slide="8"] .judge-item {
      padding: 11px 14px;
      border-radius: 11px;
      border: 1px solid var(--line);
      background: var(--soft);
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 13px;
      line-height: 1.42;
      color: #35415C;
    }
    [data-slide="8"] .judge-item.judge {
      border-color: #F0D6A8;
      background: #FFF9EE;
      color: #5A3E12;
    }
    [data-slide="8"] .judge-tag {
      flex: 0 0 auto;
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 11.5px;
      font-weight: 700;
      line-height: 1.1;
      white-space: nowrap;
      background: var(--blue);
      color: #fff;
    }
    [data-slide="8"] .judge-item.judge .judge-tag { background: var(--amber); }
    [data-slide="8"] .judge-item b { color: inherit; font-weight: 600; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">支线 · 我们的反问 · 补全与功能</div>
        <h1 class="slide-title">补全得再像，能证明新序列有功能吗？<span class="hl-red">不能。</span></h1>
        <div class="premise">
          <b>论文事实：</b>Result 1 报的是氨基酸序列恢复率，衡量续写结果与天然基因有多像。<b>我们的判断：</b>“补得像”只是序列层面的接近，功能必须在活细胞里测。
        </div>
      </div>

      <div class="content">
        <div class="ask-grid">
          <div class="card card-pad" data-anim="rise" style="--d:.05s">
            <div class="card-head">
              <span class="head-mark blue">拆开看</span>
              <div class="card-title">同一个“85%”，能说明什么、不能说明什么</div>
            </div>
            <div class="split">
              <div class="split-box can">
                <div class="split-k"><i>✓</i>补全分数能说明</div>
                <ul>
                  <li>给定前半段序列，模型能把后半段续得<b>与天然序列高度相似</b>。</li>
                  <li>可以量化比较不同版本、不同窗口的<b>序列恢复表现</b>。</li>
                  <li>论文报告的例子：rpoS 给 30% 开头，Evo 1.5 恢复率 <b>85%</b>。</li>
                </ul>
              </div>
              <div class="split-box cannot">
                <div class="split-k"><i>!</i>补全分数不能说明</div>
                <ul>
                  <li>续出的序列在活细胞里<b>有没有功能</b>。</li>
                  <li>是否产生<b>全新功能或新机制</b>，而不只是接近天然序列。</li>
                  <li>是否排除了对训练数据的<b>记忆或局部复用</b>。</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="card visual-card" data-anim="rise" style="--d:.15s">
            <div class="card-head">
              <span class="head-mark amber">逻辑缺口</span>
              <div class="card-title">序列相似度 ≠ 功能读出</div>
              <div class="card-note">两步之间不能直接画等号</div>
            </div>
            <div class="q-flow">
              <div class="q-node metric">
                <div class="q-icon">%</div>
                <div class="q-text">
                  <span class="k">Result 1 测量的量</span>
                  <b>氨基酸序列恢复率</b>
                  <span>比较“续写结果”与“天然蛋白序列”的相似程度</span>
                </div>
              </div>
              <div class="q-arrow">
                <span class="mark">?</span>
                <span>补得像，下一步就能说有功能吗？</span>
              </div>
              <div class="q-node func">
                <div class="q-icon">✓</div>
                <div class="q-text">
                  <span class="k">功能需要另外测的量</span>
                  <b>活细胞里的功能读出</b>
                  <span>例如：细菌是否存活 / 生长、是否抑制毒素、是否保护细胞</span>
                </div>
              </div>
            </div>
            <div class="answer-box">
              <b>答案：不能直接证明</b>
              <span>Result 1 只负责“序列补全质量”这一关；论文在后面的 Result 2 / Result 3 才用湿实验回答“有没有功能”。</span>
            </div>
          </div>
        </div>

        <div class="judge-strip">
          <div class="judge-item">
            <span class="judge-tag">论文事实</span>
            <span>Result 1 的测试对象是 <b>rpoS / gyrA / ftsZ1 三种提示比例</b> 与 <b>trp 操纵子</b>；指标是<b>序列恢复率</b>，不是生长/存活等功能指标。</span>
          </div>
          <div class="judge-item judge">
            <span class="judge-tag">我们的判断</span>
            <span>“补得像”只能说明模型学会了在上下文中续写相似序列；<b>不能把恢复率高直接说成“造出了有功能的新基因”</b>，那需要独立的湿实验证据。</span>
          </div>
        </div>
      </div>
    </div>
  `
});
