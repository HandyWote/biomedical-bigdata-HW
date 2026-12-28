/* ============================================================
   Slide 20 · 结语与全篇导航
   ============================================================ */
DECK.define({
  id: 20,
  section: 'CONCLUSION · 结语',
  title: '一颗冷静的句号：能力、瓶颈与底线',
  steps: 0,
  dark: true,
  css: `
    [data-slide="20"] {
      background:
        radial-gradient(1000px 560px at 88% 8%, rgba(11, 106, 233, .22), transparent 65%),
        linear-gradient(160deg, #0B1228 0%, #0F1A38 55%, #101B3F 100%);
      color: #fff;
    }
    [data-slide="20"] .bg-lines {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, .04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, .04) 1px, transparent 1px);
      background-size: 96px 96px;
      mask-image: radial-gradient(circle at 70% 20%, rgba(0,0,0,.8), transparent 75%);
      pointer-events: none;
    }
    [data-slide="20"] .eyebrow { color: #8DB7FF; }
    [data-slide="20"] .eyebrow::before { background: #0B6AE9; }
    [data-slide="20"] .slide-title { color: #fff; }
    [data-slide="20"] .slide-title .hl { color: #8DB7FF; }
    [data-slide="20"] .cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-top: 4px;
    }
    [data-slide="20"] .sum-card {
      position: relative;
      padding: 26px 28px 24px;
      border-radius: 18px;
      background: rgba(255, 255, 255, .065);
      border: 1px solid rgba(255, 255, 255, .16);
      overflow: hidden;
    }
    [data-slide="20"] .sum-card::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 4px;
      background: var(--accent, #0B6AE9);
    }
    [data-slide="20"] .sum-card.c1 { --accent: #4D9AF5; }
    [data-slide="20"] .sum-card.c2 { --accent: #F2B24C; }
    [data-slide="20"] .sum-card.c3 { --accent: #4FC08D; }
    [data-slide="20"] .sum-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    [data-slide="20"] .sum-label {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--accent);
    }
    [data-slide="20"] .sum-label .no {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 9px;
      background: var(--accent);
      color: #0B1228;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 18px;
      letter-spacing: 0;
    }
    [data-slide="20"] .sum-icon {
      width: 54px;
      height: 54px;
      border-radius: 14px;
      background: rgba(255, 255, 255, .07);
      border: 1px solid rgba(255, 255, 255, .14);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    [data-slide="20"] .sum-icon svg { width: 32px; height: 32px; }
    [data-slide="20"] .sum-headline {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 30px;
      line-height: 1.28;
      color: #fff;
      margin-bottom: 12px;
    }
    [data-slide="20"] .sum-text {
      font-size: 17px;
      line-height: 1.62;
      color: #C7D2E8;
      font-weight: 300;
    }
    [data-slide="20"] .sum-text b {
      color: #fff;
      font-weight: 600;
    }
    [data-slide="20"] .sum-tags {
      margin-top: 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    [data-slide="20"] .sum-tags span {
      padding: 5px 10px;
      border-radius: 6px;
      background: rgba(255, 255, 255, .07);
      border: 1px solid rgba(255, 255, 255, .12);
      font-size: 12px;
      color: #A9B9D8;
      font-weight: 400;
    }
    [data-slide="20"] .nav-wrap {
      margin-top: 24px;
      padding: 16px 18px 14px;
      border-radius: 16px;
      background: rgba(5, 10, 24, .45);
      border: 1px solid rgba(255, 255, 255, .12);
    }
    [data-slide="20"] .nav-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
      font-size: 13px;
      color: #9FB0CF;
      letter-spacing: .02em;
    }
    [data-slide="20"] .nav-head b { color: #8DB7FF; font-weight: 600; }
    [data-slide="20"] .nav-grid {
      display: grid;
      grid-template-columns: repeat(20, 1fr);
      gap: 7px;
    }
    [data-slide="20"] .nav-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: 64px;
      border-radius: 9px;
      background: rgba(255, 255, 255, .055);
      border: 1px solid rgba(255, 255, 255, .11);
      color: #DCE6F7;
      cursor: pointer;
      transition: background .18s ease, border-color .18s ease, transform .18s ease;
      user-select: none;
    }
    [data-slide="20"] .nav-tile:hover {
      background: rgba(11, 106, 233, .3);
      border-color: rgba(141, 183, 255, .65);
      transform: translateY(-2px);
    }
    [data-slide="20"] .nav-tile .n {
      font-family: 'Inter', monospace;
      font-size: 13px;
      font-weight: 600;
      color: #8DB7FF;
    }
    [data-slide="20"] .nav-tile .t {
      font-size: 11px;
      line-height: 1.1;
      color: #AEBBD4;
      white-space: nowrap;
    }
    [data-slide="20"] .nav-tile.current {
      background: rgba(11, 106, 233, .35);
      border-color: #6EA8FF;
    }
    [data-slide="20"] .closing-row {
      margin-top: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    [data-slide="20"] .closing-thanks {
      font-family: var(--serif);
      font-size: 30px;
      font-weight: 700;
      color: #fff;
      letter-spacing: .02em;
    }
    [data-slide="20"] .closing-thanks small {
      display: block;
      margin-top: 5px;
      font-family: var(--sans);
      font-size: 15px;
      font-weight: 300;
      letter-spacing: .02em;
      color: #9FB0CF;
    }
    [data-slide="20"] .closing-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 999px;
      background: rgba(255, 255, 255, .07);
      border: 1px solid rgba(255, 255, 255, .22);
      font-size: 14px;
      color: #DCE6F7;
      white-space: nowrap;
    }
    [data-slide="20"] .closing-pill .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #6EA8FF;
    }
    [data-slide="20"] .closing-pill em {
      font-family: var(--sans);
      font-style: normal;
      font-weight: 500;
      color: #fff;
      letter-spacing: .01em;
    }
  `,
  html: `
    <div class="bg-lines" data-decor></div>
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">CONCLUSION · 结语</div>
        <h1 class="slide-title">一颗冷静的句号：<span class="hl">能力、瓶颈与底线</span></h1>
      </div>

      <div class="content">
        <div class="cards">
          <div class="sum-card c1" data-anim="rise" style="--d:.05s">
            <div class="sum-top">
              <div class="sum-label"><span class="no">1</span>能力边界</div>
              <div class="sum-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="#4D9AF5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 17c3-7 8-10 11-10s8 3 11 10"/>
                  <path d="M8 17c2-4 5-6 8-6s6 2 8 6"/>
                  <circle cx="16" cy="17" r="2.5" fill="#4D9AF5" stroke="none"/>
                  <path d="M6 25h20"/>
                </svg>
              </div>
            </div>
            <div class="sum-headline">1D 接龙 + 混合架构，<br>做的是“条件剪枝”</div>
            <div class="sum-text">
              它不是真的懂生物学，而是用已知基因把搜索范围缩小。<b>在微生物和 RNA 盲区，这套办法确实干得漂亮。</b>
            </div>
            <div class="sum-tags"><span>条件剪枝</span><span>非编码 RNA</span><span>1D 序列</span></div>
          </div>

          <div class="sum-card c2" data-anim="rise" style="--d:.18s">
            <div class="sum-top">
              <div class="sum-label"><span class="no">2</span>落地瓶颈</div>
              <div class="sum-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="#F2B24C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M8 4h16M8 28h16"/>
                  <path d="M10 4c0 6 3 9 6 12 3-3 6-6 6-12"/>
                  <path d="M10 28c0-6 3-9 6-12 3 3 6 6 6 12"/>
                </svg>
              </div>
            </div>
            <div class="sum-headline">仍是高赔率抽奖，<br>真正缺的是“生物编译器”</div>
            <div class="sum-text">
              17% 与 50% 的成功率背后是大量废品；<b>AI 几分钟生成一万条，湿实验却要数周至数月。</b>卡住行业的是合成、转菌与测活。
            </div>
            <div class="sum-tags"><span>17% / 50%</span><span>湿实验</span><span>生物编译器</span></div>
          </div>

          <div class="sum-card c3" data-anim="rise" style="--d:.31s">
            <div class="sum-top">
              <div class="sum-label"><span class="no">3</span>安全前提</div>
              <div class="sum-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="#4FC08D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 3l10 4v8c0 6.5-4.2 11.2-10 14-5.8-2.8-10-7.5-10-14V7l10-4z"/>
                  <path d="M11.5 16l3.2 3.2 6-6.4"/>
                </svg>
              </div>
            </div>
            <div class="sum-headline">后训练对齐与生物安全，<br>必须同步跟上</div>
            <div class="sum-text">
              序列全新的“幽灵蛋白”能绕开现有同源性安检；<b>训练时剔除人类与动植物病毒只是起点，不是终点。</b>
            </div>
            <div class="sum-tags"><span>幽灵蛋白</span><span>安检盲区</span><span>后训练对齐</span></div>
          </div>
        </div>

        <div class="nav-wrap" data-anim="fade" style="--d:.45s">
          <div class="nav-head">
            <span><b>20 页导航</b> · 点击任意页码直接跳转回看</span>
            <span>按 ← 可逐页退回</span>
          </div>
          <div class="nav-grid">
            <div class="nav-tile" data-goto="1"><span class="n">01</span><span class="t">封面</span></div>
            <div class="nav-tile" data-goto="2"><span class="n">02</span><span class="t">破题</span></div>
            <div class="nav-tile" data-goto="3"><span class="n">03</span><span class="t">分词</span></div>
            <div class="nav-tile" data-goto="4"><span class="n">04</span><span class="t">分词对比</span></div>
            <div class="nav-tile" data-goto="5"><span class="n">05</span><span class="t">架构</span></div>
            <div class="nav-tile" data-goto="6"><span class="n">06</span><span class="t">手算</span></div>
            <div class="nav-tile" data-goto="7"><span class="n">07</span><span class="t">Hyena</span></div>
            <div class="nav-tile" data-goto="8"><span class="n">08</span><span class="t">流程</span></div>
            <div class="nav-tile" data-goto="9"><span class="n">09</span><span class="t">成果</span></div>
            <div class="nav-tile" data-goto="10"><span class="n">10</span><span class="t">总览</span></div>
            <div class="nav-tile" data-goto="11"><span class="n">11</span><span class="t">拆1</span></div>
            <div class="nav-tile" data-goto="12"><span class="n">12</span><span class="t">拆4</span></div>
            <div class="nav-tile" data-goto="13"><span class="n">13</span><span class="t">拆3</span></div>
            <div class="nav-tile" data-goto="14"><span class="n">14</span><span class="t">三代架构</span></div>
            <div class="nav-tile" data-goto="15"><span class="n">15</span><span class="t">拆6</span></div>
            <div class="nav-tile" data-goto="16"><span class="n">16</span><span class="t">拆2</span></div>
            <div class="nav-tile" data-goto="17"><span class="n">17</span><span class="t">拆5</span></div>
            <div class="nav-tile" data-goto="18"><span class="n">18</span><span class="t">拆7</span></div>
            <div class="nav-tile" data-goto="19"><span class="n">19</span><span class="t">拆8</span></div>
            <div class="nav-tile current" data-goto="20"><span class="n">20</span><span class="t">结语</span></div>
          </div>
        </div>

        <div class="closing-row">
          <div class="closing-thanks">
            感谢聆听
            <small>按 ← 回看，或点击上方任意页码跳转答疑</small>
          </div>
          <div class="closing-pill" data-shared-id="shared-subtitle-pill">
            <span class="dot"></span>
            <span><em>Semantic design of functional de novo genes from a genomic language model</em></span>
            <span style="color:rgba(255,255,255,.4);">·</span>
            <span style="color:#8DB7FF;font-weight:600;">Nature · 2026</span>
          </div>
        </div>
      </div>
    </div>
  `
});
