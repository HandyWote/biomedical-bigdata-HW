/* ============================================================
   Slide 22 · 主线 · 结论与 22 页导航
   ============================================================ */
(() => {
  const NAV = [
    ['01', '封面', 1], ['02', '问题', 2], ['03', '假设', 3], ['04', '三步验证', 4],
    ['05', 'Evo1', 5], ['06', 'Evo1.5', 6], ['07', '补全', 7], ['08', '功能反问', 8],
    ['09', '蛋白抗毒素', 9], ['10', 'RNA抗毒素', 10], ['11', '抗CRISPR', 11], ['12', '候选比例', 12],
    ['13', 'SynGenome', 13], ['14', '序列溯源', 14], ['15', '上下文', 15], ['16', '物种局限', 16],
    ['17', '为什么8K', 17], ['18', '单碱基与架构', 18], ['19', 'Evo2', 19], ['20', '验证瓶颈', 20],
    ['21', '安全审查', 21], ['22', '结论', 22]
  ];
  const navHtml = NAV.map(([n, t, go]) => (
    `<div class="nav-tile${go === 22 ? ' current' : ''}" data-goto="${go}">` +
      `<span class="n">${n}</span><span class="t">${t}</span>` +
    `</div>`
  )).join('');

  DECK.define({
    id: 22,
    section: '主线 · 结论',
    title: '回到第 2 页：部分续写有功能，稳定性和适用范围仍待验证',
    steps: 0,
    dark: true,
    css: `
      [data-slide="22"] {
        background:
          radial-gradient(1000px 560px at 88% 8%, rgba(11, 106, 233, .22), transparent 65%),
          linear-gradient(160deg, #0B1228 0%, #0F1A38 55%, #101B3F 100%);
        color: #fff;
      }
      [data-slide="22"] .bg-lines {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(rgba(255, 255, 255, .04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, .04) 1px, transparent 1px);
        background-size: 96px 96px;
        mask-image: radial-gradient(circle at 70% 20%, rgba(0, 0, 0, .8), transparent 75%);
        pointer-events: none;
      }
      [data-slide="22"] .eyebrow { color: #8DB7FF; }
      [data-slide="22"] .eyebrow::before { background: #0B6AE9; }
      [data-slide="22"] .slide-title { color: #fff; }
      [data-slide="22"] .slide-title .hl { color: #8DB7FF; }
      [data-slide="22"] .premise {
        border-left-color: #4D9AF5;
        background: rgba(11, 106, 233, .14);
        color: #C7D2E8;
      }
      [data-slide="22"] .premise b { color: #fff; }
      [data-slide="22"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }

      /* ---------- four summary cards ---------- */
      [data-slide="22"] .cards {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 16px;
      }
      [data-slide="22"] .sum-card {
        position: relative;
        min-width: 0;
        min-height: 0;
        padding: 20px 20px 17px;
        border-radius: 17px;
        background: rgba(255, 255, 255, .065);
        border: 1px solid rgba(255, 255, 255, .16);
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      [data-slide="22"] .sum-card::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 4px;
        background: var(--accent, #0B6AE9);
      }
      [data-slide="22"] .sum-card.c1 { --accent: #4FC08D; --accent-soft: rgba(79, 192, 141, .16); }
      [data-slide="22"] .sum-card.c2 { --accent: #F2B24C; --accent-soft: rgba(242, 178, 76, .16); }
      [data-slide="22"] .sum-card.c3 { --accent: #8DB7FF; --accent-soft: rgba(77, 154, 245, .16); }
      [data-slide="22"] .sum-card.c4 { --accent: #FF8A7A; --accent-soft: rgba(255, 138, 122, .16); }
      [data-slide="22"] .sum-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      [data-slide="22"] .sum-label {
        display: flex;
        align-items: center;
        gap: 9px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: .08em;
        color: var(--accent);
        white-space: nowrap;
      }
      [data-slide="22"] .sum-label .no {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 29px;
        height: 29px;
        border-radius: 8px;
        background: var(--accent);
        color: #0B1228;
        font-family: var(--sans);
        font-weight: 700;
        font-size: 16px;
        letter-spacing: 0;
      }
      [data-slide="22"] .sum-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: var(--accent-soft);
        border: 1px solid rgba(255, 255, 255, .15);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--accent);
      }
      [data-slide="22"] .sum-icon svg { width: 26px; height: 26px; display: block; }
      [data-slide="22"] .sum-headline {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 26px;
        line-height: 1.24;
        color: #fff;
      }
      [data-slide="22"] .sum-text {
        margin-top: 9px;
        font-size: 14.5px;
        line-height: 1.55;
        color: #C7D2E8;
        font-weight: 300;
      }
      [data-slide="22"] .sum-text b { color: #fff; font-weight: 600; }
      [data-slide="22"] .sum-points {
        flex: 1 1 auto;
        margin: 14px 0 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        gap: 13px;
      }
      [data-slide="22"] .sum-points li {
        position: relative;
        padding-left: 16px;
        font-size: 14px;
        line-height: 1.5;
        color: #AFC0DE;
      }
      [data-slide="22"] .sum-points li::before {
        content: '';
        position: absolute;
        left: 2px;
        top: 8px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
      }
      [data-slide="22"] .sum-foot {
        margin-top: auto;
        padding-top: 11px;
        border-top: 1px solid rgba(255, 255, 255, .12);
        font-size: 12px;
        line-height: 1.35;
        color: #8FA3C6;
      }
      [data-slide="22"] .sum-foot b { color: var(--accent); font-weight: 600; }

      /* ---------- 22-page navigation ---------- */
      [data-slide="22"] .nav-wrap {
        flex: 0 0 auto;
        padding: 13px 16px 14px;
        border-radius: 15px;
        background: rgba(5, 10, 24, .45);
        border: 1px solid rgba(255, 255, 255, .12);
      }
      [data-slide="22"] .nav-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
        font-size: 12.5px;
        color: #9FB0CF;
        letter-spacing: .02em;
      }
      [data-slide="22"] .nav-head b { color: #8DB7FF; font-weight: 600; }
      [data-slide="22"] .nav-grid {
        display: grid;
        grid-template-columns: repeat(11, minmax(0, 1fr));
        gap: 6px;
      }
      [data-slide="22"] .nav-tile {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 6px;
        height: 44px;
        padding: 0 8px;
        border-radius: 9px;
        background: rgba(255, 255, 255, .055);
        border: 1px solid rgba(255, 255, 255, .11);
        color: #DCE6F7;
        cursor: pointer;
        transition: background .18s ease, border-color .18s ease, transform .18s ease;
        user-select: none;
        min-width: 0;
      }
      [data-slide="22"] .nav-tile:hover {
        background: rgba(11, 106, 233, .3);
        border-color: rgba(141, 183, 255, .65);
        transform: translateY(-2px);
      }
      [data-slide="22"] .nav-tile .n {
        flex: 0 0 auto;
        font-family: 'Inter', monospace;
        font-size: 11px;
        font-weight: 600;
        color: #8DB7FF;
      }
      [data-slide="22"] .nav-tile .t {
        font-size: 11px;
        line-height: 1.15;
        color: #AEBBD4;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      [data-slide="22"] .nav-tile.current {
        background: rgba(11, 106, 233, .35);
        border-color: #6EA8FF;
      }
      [data-slide="22"] .nav-tile.current .t { color: #fff; }

      /* ---------- closing row + shared-paper-pill ---------- */
      [data-slide="22"] .closing-row {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
      }
      [data-slide="22"] .closing-thanks {
        flex: 0 0 auto;
        font-family: var(--sans);
        font-size: 27px;
        font-weight: 700;
        color: #fff;
        line-height: 1.15;
        letter-spacing: .02em;
      }
      [data-slide="22"] .closing-thanks small {
        display: block;
        margin-top: 3px;
        font-family: var(--sans);
        font-size: 12.5px;
        font-weight: 300;
        letter-spacing: .02em;
        color: #9FB0CF;
      }
      [data-slide="22"] .paper-pill {
        min-width: 0;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 10px 18px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, .28);
        background: rgba(255, 255, 255, .085);
        font-size: 14px;
        line-height: 1.25;
        color: #E5ECFB;
        white-space: nowrap;
      }
      [data-slide="22"] .paper-pill .dot {
        flex: 0 0 auto;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #2E8BFF;
        box-shadow: 0 0 0 4px rgba(11, 106, 233, .28);
      }
      [data-slide="22"] .paper-pill em {
        font-family: var(--sans);
        font-style: normal;
        font-weight: 500;
        color: #fff;
        letter-spacing: .01em;
      }
      [data-slide="22"] .paper-pill .sep { color: rgba(255, 255, 255, .4); }
      [data-slide="22"] .paper-pill .venue {
        color: #8DB7FF;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="22"] .paper-pill .who {
        color: #C9D5EE;
        white-space: nowrap;
      }
    `,
    html: `
      <div class="bg-lines" data-decor></div>
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">主线 · 结论</div>
          <h1 class="slide-title">回到第 2 页：<span class="hl">部分续写有功能</span>，稳定指定功能与跨物种待验证</h1>
          <div class="premise">
            第 2 页问：只给一段碱基序列，能续写出有功能的新基因吗？论文的回答是：<b>在细菌体系里，部分候选确实有功能；但还不能稳定指定功能，跨物种推广仍需验证。</b>
          </div>
        </div>

        <div class="content">
          <div class="cards">
            <div class="sum-card c1" data-anim="rise" style="--d:.05s">
              <div class="sum-top">
                <div class="sum-label"><span class="no">1</span>直接回答 · 有功能</div>
                <div class="sum-icon">
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 21c3-7 8-11 11-11s8 4 11 11"/>
                    <path d="M8 21c2-4 5-7 8-7s6 3 8 7"/>
                    <circle cx="16" cy="21" r="2.5" fill="currentColor" stroke="none"/>
                    <path d="M5 27h22"/>
                  </svg>
                </div>
              </div>
              <div class="sum-headline">部分续写<br>确实有功能</div>
              <div class="sum-text">
                在细菌体系里，给定合适上下文，模型续写的<b>一部分候选</b>经过湿实验验证，真的能在活细胞里干活。
              </div>
              <ul class="sum-points">
                <li>抗 CRISPR：84 个候选约 17% 有效</li>
                <li>解毒蛋白：约 50% 能救活细菌</li>
                <li>非编码 RNA：EvoAT6 对 ToxN 约 88% 相对存活</li>
              </ul>
              <div class="sum-foot"><b>证据</b> · 细菌湿实验中的功能验证</div>
            </div>

            <div class="sum-card c2" data-anim="rise" style="--d:.15s">
              <div class="sum-top">
                <div class="sum-label"><span class="no">2</span>能力边界 · 不稳定</div>
                <div class="sum-icon">
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 26V6M5 26h22"/>
                    <path d="M9 20l5-6 4 3 7-9"/>
                  </svg>
                </div>
              </div>
              <div class="sum-headline">还不能稳定<br>指定功能</div>
              <div class="sum-text">
                成功来自提高赔率后的<b>批量筛选</b>，不是听懂指令、按目标功能稳定生成。
              </div>
              <ul class="sum-points">
                <li>两组实测中都出现了无效候选</li>
                <li>广谱 EvoAT2 是盲抽筛选出的个例</li>
                <li>模型只做续写，不能按指令指定功能</li>
              </ul>
              <div class="sum-foot"><b>边界</b> · 概率真相 / 条件剪枝</div>
            </div>

            <div class="sum-card c3" data-anim="rise" style="--d:.25s">
              <div class="sum-top">
                <div class="sum-label"><span class="no">3</span>待验证 · 跨物种</div>
                <div class="sum-icon">
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="16" cy="16" r="12"/>
                    <path d="M4 16h24M16 4c4 3.5 4 20.5 0 24M16 4c-4 3.5-4 20.5 0 24"/>
                  </svg>
                </div>
              </div>
              <div class="sum-headline">跨物种<br>仍然待验证</div>
              <div class="sum-text">
                现有证据来自细菌 / 噬菌体；换到人类和动植物 DNA，<b>方法前提尚未成立</b>。
              </div>
              <ul class="sum-points">
                <li>细菌基因组紧凑：85–95% 为编码区</li>
                <li>人类 / 动植物约 98% 非编码</li>
                <li>论文讨论也主要限定在原核体系</li>
              </ul>
              <div class="sum-foot"><b>边界</b> · 物种局限 / 上下文依赖</div>
            </div>

            <div class="sum-card c4" data-anim="rise" style="--d:.35s">
              <div class="sum-top">
                <div class="sum-label"><span class="no">4</span>落地与安全底线</div>
                <div class="sum-icon">
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 3l10 4v8c0 6.5-4.2 11.2-10 14-5.8-2.8-10-7.5-10-14V7l10-4z"/>
                    <path d="M11.5 16l3.2 3.2 6-6.4"/>
                  </svg>
                </div>
              </div>
              <div class="sum-headline">验证瓶颈<br>与安全审查</div>
              <div class="sum-text">
                真正卡住落地的是<b>验证成本与功能标注不足</b>；安全审查不能只看序列相似度。
              </div>
              <ul class="sum-points">
                <li>功能标注稀缺，湿实验慢、贵</li>
                <li>序列相似度不足以判断功能</li>
                <li>审查需要功能、结构、来源、专家多类证据</li>
              </ul>
              <div class="sum-foot"><b>底线</b> · 验证瓶颈 / 安全审查</div>
            </div>
          </div>

          <div class="nav-wrap" data-anim="fade" style="--d:.45s">
            <div class="nav-head">
              <span><b>22 页导航</b> · 点击任意页码直接跳转回看</span>
              <span>按 ← 可逐页退回</span>
            </div>
            <div class="nav-grid">${navHtml}</div>
          </div>

          <div class="closing-row">
            <div class="closing-thanks">
              感谢聆听
              <small>按 ← 回看，或点击上方任意页码跳转答疑</small>
            </div>
            <div class="paper-pill" data-shared-id="shared-paper-pill">
              <span class="dot"></span>
              <span><em>Semantic design of functional de novo genes from a genomic language model</em></span>
              <span class="sep">·</span>
              <span class="venue">Nature 649, 749–758 (2026)</span>
              <span class="sep">·</span>
              <span>2025-11-19 在线</span>
              <span class="sep">·</span>
              <span class="who">Merchant, King, Nguyen &amp; Hie · Stanford &amp; Arc Institute</span>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
