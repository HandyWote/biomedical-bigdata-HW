/* ============================================================
   Slide 20 · 支线 · 我们的判断：验证瓶颈
   ============================================================ */
(() => {
  const TILES = Array.from({ length: 100 }, (_, i) =>
    `<span class="tile${i < 12 ? ' known' : ''}"></span>`
  ).join('');

  DECK.define({
    id: 20,
    section: '支线 · 我们的判断 · 验证瓶颈',
    title: '真正卡住落地的是验证：标注不足、湿实验慢且贵',
    steps: 0,
    css: `
      [data-slide="20"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
      }
      [data-slide="20"] .eyebrow { color: var(--amber); }
      [data-slide="20"] .eyebrow::before { background: var(--amber); }
      [data-slide="20"] .slide-title .hl-amber { color: var(--amber); }
      [data-slide="20"] .premise {
        border-left-color: var(--amber);
        background: var(--amber-soft);
        color: #4A3A20;
      }
      [data-slide="20"] .premise b { color: #6E4300; }
      [data-slide="20"] .content {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        grid-template-rows: minmax(0, 1.25fr) auto;
        gap: 16px;
        min-height: 0;
      }

      /* ---------- shared limitation card shell ---------- */
      [data-slide="20"] .limit-card {
        min-width: 0;
        min-height: 0;
        padding: 18px 22px 17px;
        border-radius: 17px;
        background: #fff;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="20"] .limit-card.annot { border-top: 5px solid var(--amber); }
      [data-slide="20"] .limit-card.cost { border-top: 5px solid var(--red); }
      [data-slide="20"] .lc-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 12px;
      }
      [data-slide="20"] .lc-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: var(--sans);
        font-size: 25px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="20"] .lc-no {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 46px;
        border-radius: 9px;
        font-family: var(--sans);
        font-size: 18px;
        font-weight: 700;
        color: #fff;
        flex: 0 0 auto;
      }
      [data-slide="20"] .annot .lc-no { background: var(--amber); }
      [data-slide="20"] .cost .lc-no { background: var(--red); }
      [data-slide="20"] .lc-tag {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .1em;
        text-transform: uppercase;
        padding: 5px 10px;
        border-radius: 999px;
        white-space: nowrap;
      }
      [data-slide="20"] .annot .lc-tag { color: #8A5200; background: var(--amber-soft); }
      [data-slide="20"] .cost .lc-tag { color: #8C2419; background: var(--red-soft); }

      [data-slide="20"] .visual-box {
        flex: 1 1 auto;
        min-height: 0;
        border-radius: 13px;
        background: #F7F9FD;
        border: 1px solid var(--line);
        padding: 16px 18px;
        margin-bottom: 14px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      [data-slide="20"] .visual-box svg {
        width: 100%;
        display: block;
      }
      [data-slide="20"] .v-cap {
        margin-top: 6px;
        font-size: 12.5px;
        line-height: 1.35;
        color: var(--gray);
      }

      /* annotation coverage tile grid */
      [data-slide="20"] .anno-grid {
        display: grid;
        grid-template-columns: repeat(10, minmax(0, 1fr));
        gap: 6px;
        width: 286px;
        margin: 0 auto;
        padding: 12px;
        border-radius: 12px;
        background: #fff;
        border: 1px solid var(--line);
      }
      [data-slide="20"] .anno-grid .tile {
        aspect-ratio: 1;
        border-radius: 4px;
        background: #D3DBE9;
      }
      [data-slide="20"] .anno-grid .tile.known { background: var(--amber); }
      [data-slide="20"] .anno-legend {
        display: flex;
        justify-content: center;
        gap: 18px;
        margin-top: 10px;
        font-size: 12.5px;
        color: #5E687C;
      }
      [data-slide="20"] .anno-legend span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      [data-slide="20"] .anno-legend i {
        display: inline-block;
        width: 11px;
        height: 11px;
        border-radius: 3px;
        background: #D3DBE9;
      }
      [data-slide="20"] .anno-legend i.known { background: var(--amber); }

      /* cost comparison */
      [data-slide="20"] .gap-row {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 18px;
      }
      [data-slide="20"] .gap-row:last-child { margin-bottom: 0; }
      [data-slide="20"] .gap-lab {
        flex: 0 0 132px;
        font-size: 14px;
        font-weight: 600;
        color: #35415C;
        text-align: right;
        line-height: 1.25;
      }
      [data-slide="20"] .gap-track {
        flex: 1 1 auto;
        height: 66px;
        border-radius: 10px;
        background: #ECEFF6;
        overflow: hidden;
      }
      [data-slide="20"] .gap-fill {
        height: 100%;
        border-radius: 10px;
        display: flex;
        align-items: center;
        padding-left: 14px;
        font-size: 15px;
        font-weight: 700;
        color: #fff;
        white-space: nowrap;
      }
      [data-slide="20"] .gap-fill.ai { width: 12%; min-width: 92px; background: var(--blue); }
      [data-slide="20"] .gap-fill.wet { width: 96%; background: linear-gradient(90deg, #BC3325, #D25B4F); }
      [data-slide="20"] .gap-unit {
        flex: 0 0 auto;
        font-size: 11.5px;
        color: var(--gray);
        white-space: nowrap;
      }

      [data-slide="20"] .reason-list {
        flex: 0 0 auto;
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        gap: 12px;
      }
      [data-slide="20"] .reason-list li {
        position: relative;
        padding-left: 17px;
        font-size: 14.5px;
        line-height: 1.52;
        color: #35415C;
      }
      [data-slide="20"] .reason-list li::before {
        content: '';
        position: absolute;
        left: 2px;
        top: 7px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--amber);
      }
      [data-slide="20"] .cost .reason-list li::before { background: var(--red); }
      [data-slide="20"] .reason-list b { color: var(--ink); font-weight: 600; }

      /* ---------- bottom takeaway ---------- */
      [data-slide="20"] .takeaway {
        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        gap: 20px;
        padding: 15px 22px;
        border-radius: 16px;
        background: linear-gradient(90deg, #FFF8EC 0%, #FDF1EE 100%);
        border: 1px solid #EED9BB;
      }
      [data-slide="20"] .tk-kicker {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 9px;
        font-size: 12.5px;
        font-weight: 700;
        letter-spacing: .08em;
        color: #8A5200;
        white-space: nowrap;
      }
      [data-slide="20"] .tk-kicker .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--amber);
      }
      [data-slide="20"] .tk-text {
        flex: 1 1 auto;
        font-family: var(--sans);
        font-size: 21px;
        font-weight: 700;
        line-height: 1.25;
        color: var(--ink);
      }
      [data-slide="20"] .tk-text em {
        font-style: normal;
        color: var(--red);
      }
      [data-slide="20"] .tk-note {
        flex: 0 0 auto;
        max-width: 330px;
        font-size: 12.5px;
        line-height: 1.42;
        color: #6E5A45;
        border-left: 1px solid #E3CDB1;
        padding-left: 16px;
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 我们的判断 · 验证瓶颈</div>
          <h1 class="slide-title">真正卡住落地的是验证：<span class="hl-amber">标注不足、湿实验慢且贵</span></h1>
          <div class="premise">
            论文 <b>Discussion 也承认：生成之后仍需要 in silico 筛选 + 实验验证</b>。这里只讲高层限制——可用的功能标注太少，真实功能验证又慢又贵。
          </div>
        </div>

        <div class="content">
          <div class="limit-card annot" data-anim="rise" style="--d:.06s">
            <div class="lc-head">
              <div class="lc-title"><span class="lc-no">1</span>功能标注不足</div>
              <div class="lc-tag">监督信号稀缺</div>
            </div>
            <div class="visual-box">
              <div class="anno-grid">${TILES}</div>
              <div class="anno-legend">
                <span><i></i>功能未知（绝大多数）</span>
                <span><i class="known"></i>已精确标注（极少数）</span>
              </div>
              <div class="v-cap" style="text-align:center">示意图：100 个微生物基因中，只有极少数有精确功能标注。</div>
            </div>
            <ul class="reason-list">
              <li><b>精确标注靠专家 + 实验：</b>每个功能标签都要人解读、做实验，成本高、速度慢。</li>
              <li><b>覆盖不了海量序列：</b>绝大多数微生物基因连人类都没研究明白，难以形成大规模“序列 ↔ 功能”对照。</li>
              <li><b>模型产出后仍要筛选：</b>生成序列本身很快，但判断哪些真的有用仍依赖后续验证。</li>
            </ul>
          </div>

          <div class="limit-card cost" data-anim="rise" style="--d:.14s">
            <div class="lc-head">
              <div class="lc-title"><span class="lc-no">2</span>湿实验成本高、周期长</div>
              <div class="lc-tag">验证侧瓶颈</div>
            </div>
            <div class="visual-box">
              <div class="gap-row">
                <div class="gap-lab">AI 生成候选</div>
                <div class="gap-track"><div class="gap-fill ai" data-anim="growX" style="--d:.2s">分钟级</div></div>
              </div>
              <div class="gap-row">
                <div class="gap-lab">真实功能验证</div>
                <div class="gap-track"><div class="gap-fill wet" data-anim="growX" style="--d:.12s">数周至数月 · 烧钱流水</div></div>
              </div>
              <div class="v-cap">示意图：生成速度与验证周期不在一个时间尺度上。</div>
            </div>
            <ul class="reason-list">
              <li><b>每一批都要真实做实验：</b>候选必须变成真实 DNA、进入细胞并测活，成本随候选数量上升。</li>
              <li><b>失败率放大成本：</b>高失败率意味着大量合成与实验投入最终没有功能产出。</li>
              <li><b>缺高效的“生物编译器”：</b>把虚拟序列稳定转成可测功能的能力，远跟不上生成速度。</li>
            </ul>
          </div>

          <div class="takeaway" data-anim="rise" style="--d:.24s">
            <div class="tk-kicker"><span class="dot"></span>一句话</div>
            <div class="tk-text">生成器已经不是瓶颈；<em>验证能力</em>才是从“能写序列”到“能落地”之间最窄的那道口。</div>
            <div class="tk-note">论文 Discussion 也承认：生成之后仍需要 in silico 筛选与实验验证，这一步无法被生成速度替代。</div>
          </div>
        </div>
      </div>
    `
  });
})();
