/* ============================================================
   Slide 08 · 转场过门页：摘掉顶刊滤镜，8 维工程审视雷达总览
   ============================================================ */
DECK.define({
  id: 8,
  section: 'PART 02 · 逐条硬核拆解',
  title: '摘掉顶刊滤镜：8 个工程问题，一条条拆开看',
  steps: 0,
  dark: true,
  css: `
    [data-slide="8"] {
      background:
        radial-gradient(1100px 620px at 88% 6%, rgba(11, 106, 233, .20), transparent 66%),
        linear-gradient(158deg, #0B1228 0%, #0F1A38 56%, #111C40 100%);
      color: #fff;
    }
    [data-slide="8"] .s08-bg {
      position: absolute;
      inset: 0;
      background-image: url('assets/images/p08-genome-dark.jpg');
      background-size: cover;
      background-position: center;
      opacity: .16;
      filter: saturate(.7);
      pointer-events: none;
    }
    [data-slide="8"] .s08-tint {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(180deg, rgba(11, 18, 40, .55), rgba(15, 26, 56, .35) 55%, rgba(11, 18, 40, .82)),
        linear-gradient(90deg, rgba(11, 18, 40, .72), transparent 42%);
      pointer-events: none;
    }
    [data-slide="8"] .s08-grid-bg {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, .04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, .04) 1px, transparent 1px);
      background-size: 96px 96px;
      mask-image: radial-gradient(circle at 66% 30%, rgba(0,0,0,.85), transparent 78%);
      pointer-events: none;
    }
    [data-slide="8"] .eyebrow { color: #8DB7FF; }
    [data-slide="8"] .eyebrow::before { background: #0B6AE9; }
    [data-slide="8"] .slide-title { color: #fff; }
    [data-slide="8"] .slide-title .hl { color: #8DB7FF; }
    [data-slide="8"] .premise {
      background: rgba(255, 255, 255, .07);
      border-left-color: #4D9AF5;
      color: #C7D2E8;
    }
    [data-slide="8"] .premise b { color: #fff; }
    [data-slide="8"] .s08-wrap {
      display: grid;
      grid-template-columns: 392px 1fr;
      gap: 26px;
      height: 100%;
    }
    /* ---------- left summary rail ---------- */
    [data-slide="8"] .rail {
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 26px 26px 22px;
      border-radius: 18px;
      background: linear-gradient(170deg, rgba(255,255,255,.09), rgba(255,255,255,.035));
      border: 1px solid rgba(255, 255, 255, .17);
      overflow: hidden;
    }
    [data-slide="8"] .rail::after {
      content: '';
      position: absolute;
      right: -70px;
      top: -70px;
      width: 230px;
      height: 230px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(11,106,233,.34), transparent 68%);
      pointer-events: none;
    }
    [data-slide="8"] .rail-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    [data-slide="8"] .rail-kicker {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: #8DB7FF;
    }
    [data-slide="8"] .rail-kicker::before {
      content: '';
      width: 22px;
      height: 3px;
      border-radius: 2px;
      background: #0B6AE9;
    }
    [data-slide="8"] .rail-tag {
      padding: 5px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, .08);
      border: 1px solid rgba(255, 255, 255, .16);
      font-size: 12px;
      color: #C7D2E8;
      font-weight: 400;
    }
    [data-slide="8"] .rail-num {
      margin-top: 14px;
      display: flex;
      align-items: baseline;
      gap: 12px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 148px;
      line-height: .92;
      letter-spacing: -.03em;
      color: #fff;
    }
    [data-slide="8"] .rail-num span {
      font-family: var(--sans);
      font-weight: 600;
      font-size: 24px;
      letter-spacing: .04em;
      color: #8DB7FF;
    }
    [data-slide="8"] .rail-text {
      margin-top: 12px;
      font-size: 18px;
      line-height: 1.55;
      color: #C7D2E8;
      font-weight: 300;
    }
    [data-slide="8"] .rail-legend {
      margin-top: 22px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    [data-slide="8"] .legend-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }
    [data-slide="8"] .legend-dot {
      flex: 0 0 auto;
      width: 12px;
      height: 12px;
      margin-top: 5px;
      border-radius: 50%;
      background: var(--c);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--c) 22%, transparent);
    }
    [data-slide="8"] .legend-t {
      font-size: 16px;
      font-weight: 600;
      line-height: 1.3;
      color: #fff;
    }
    [data-slide="8"] .legend-d {
      margin-top: 2px;
      font-size: 13px;
      line-height: 1.45;
      color: #A9B9D8;
      font-weight: 400;
    }
    [data-slide="8"] .legend-row.blue { --c: #4D9AF5; }
    [data-slide="8"] .legend-row.amber { --c: #F2B24C; }
    [data-slide="8"] .legend-row.green { --c: #4FC08D; }
    [data-slide="8"] .legend-row.red { --c: #E06A5A; }
    [data-slide="8"] .rail-foot {
      margin-top: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, .14);
      font-size: 13px;
      color: #9FB0CF;
      letter-spacing: .02em;
    }
    [data-slide="8"] .rail-foot b { color: #8DB7FF; font-weight: 600; }
    /* ---------- right 8-tile grid ---------- */
    [data-slide="8"] .topic-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-template-rows: repeat(2, 1fr);
      gap: 18px;
      height: 100%;
    }
    [data-slide="8"] .topic-tile {
      position: relative;
      display: flex;
      flex-direction: column;
      padding: 20px 20px 18px;
      border-radius: 16px;
      background: linear-gradient(168deg, rgba(255,255,255,.085), rgba(255,255,255,.04));
      border: 1px solid rgba(255, 255, 255, .16);
      overflow: hidden;
      color: #fff;
    }
    [data-slide="8"] .topic-tile::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 4px;
      background: var(--accent);
    }
    [data-slide="8"] .topic-tile::after {
      content: '';
      position: absolute;
      right: -46px;
      bottom: -54px;
      width: 168px;
      height: 168px;
      border-radius: 50%;
      background: radial-gradient(circle, color-mix(in srgb, var(--accent) 24%, transparent), transparent 68%);
      pointer-events: none;
    }
    [data-slide="8"] .topic-tile.c-blue { --accent: #4D9AF5; --accent-ink: #A9CBFF; }
    [data-slide="8"] .topic-tile.c-amber { --accent: #F2B24C; --accent-ink: #F7CE8C; }
    [data-slide="8"] .topic-tile.c-green { --accent: #4FC08D; --accent-ink: #96E0BE; }
    [data-slide="8"] .topic-tile.c-red { --accent: #E06A5A; --accent-ink: #F3A79C; }
    [data-slide="8"] .tile-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
    }
    [data-slide="8"] .tile-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 11px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--accent) 18%, transparent);
      border: 1px solid color-mix(in srgb, var(--accent) 46%, transparent);
      color: var(--accent-ink);
      font-size: 14px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
    }
    [data-slide="8"] .tile-badge .no {
      font-family: 'Inter', monospace;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: .04em;
      opacity: .85;
    }
    [data-slide="8"] .tile-ico {
      flex: 0 0 auto;
      width: 46px;
      height: 46px;
      border-radius: 12px;
      background: rgba(255, 255, 255, .07);
      border: 1px solid rgba(255, 255, 255, .14);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
    }
    [data-slide="8"] .tile-ico svg { width: 30px; height: 30px; display: block; }
    [data-slide="8"] .tile-title {
      margin-top: auto;
      position: relative;
      z-index: 1;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 25px;
      line-height: 1.34;
      color: #fff;
      letter-spacing: .005em;
    }
    [data-slide="8"] .tile-title em {
      font-style: normal;
      color: var(--accent-ink);
    }
    [data-slide="8"] .tile-foot {
      margin-top: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      letter-spacing: .08em;
      color: rgba(255, 255, 255, .46);
      font-family: 'Inter', monospace;
      font-weight: 600;
    }
    [data-slide="8"] .tile-foot::before {
      content: '';
      width: 18px;
      height: 1px;
      background: var(--accent);
      opacity: .8;
    }
  `,
  html: `
    <div class="s08-bg"></div>
    <div class="s08-tint"></div>
    <div class="s08-grid-bg"></div>
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 02 · 逐条硬核拆解</div>
        <h1 class="slide-title">摘掉顶刊滤镜：<strong class="hl">8 个工程问题</strong>，一条条拆开看</h1>
        <div class="premise">
          接下来 8 页，把顶刊滤镜摘掉，用 AI 工程与软件开发的视角，一条条拆开看 —— 哪些真牛、哪些被吹过头、卡点又在哪。
        </div>
      </div>

      <div class="content">
        <div class="s08-wrap">
          <!-- LEFT: summary rail -->
          <div class="rail" data-shared-id="shared-scoreboard">
            <div class="rail-top">
              <div class="rail-kicker">ENGINEERING REVIEW</div>
              <span class="rail-tag">工程审视雷达</span>
            </div>
            <div class="rail-num">8<span>个问题</span></div>
            <div class="rail-text">
              一篇 Nature 论文，四种态度：客观检验、工程取舍、真亮点，以及绕不开的行业与风险。
            </div>
            <div class="rail-legend">
              <div class="legend-row blue">
                <span class="legend-dot"></span>
                <div>
                  <div class="legend-t">冷蓝 · 客观检验</div>
                  <div class="legend-d">先泼冷水 / 客观局限 / 别过度神化</div>
                </div>
              </div>
              <div class="legend-row amber">
                <span class="legend-dot"></span>
                <div>
                  <div class="legend-t">琥珀 · 工程取舍</div>
                  <div class="legend-d">技术取舍 / 别被概率骗</div>
                </div>
              </div>
              <div class="legend-row green">
                <span class="legend-dot"></span>
                <div>
                  <div class="legend-t">翠绿 · 真亮点</div>
                  <div class="legend-d">1D 序列意外打通非编码 RNA</div>
                </div>
              </div>
              <div class="legend-row red">
                <span class="legend-dot"></span>
                <div>
                  <div class="legend-t">暗红 · 行业与风险</div>
                  <div class="legend-d">行业真相 / 实用与隐患</div>
                </div>
              </div>
            </div>
            <div class="rail-foot">
              <span>第 <b>9–16</b> 页 · 每页拆一个</span>
              <span>8 / 8</span>
            </div>
          </div>

          <!-- RIGHT: 8 topic tiles (shared-element sources) -->
          <div class="topic-grid">
            <div class="topic-tile c-blue" data-shared-id="shared-topic-1" data-anim="rise" style="--d:.05s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">01</span>先泼冷水</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="13" r="6"/><circle cx="12" cy="35" r="6"/>
                    <path d="M17.2 17.2 L40 36 M17.2 30.8 L40 12"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">条件剪枝，<br>不是真懂生物学</div>
              <div class="tile-foot">01 / 8</div>
            </div>

            <div class="topic-tile c-blue" data-shared-id="shared-topic-2" data-anim="rise" style="--d:.1s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">02</span>客观局限</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 41 H43"/><circle cx="37" cy="12" r="4.6"/>
                    <path d="M14 41 V21 M14 28 H9 V34 M14 26 H19 V33"/>
                    <path d="M28 41 V32 M31 41 V34" stroke-dasharray="2 4"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">只在细菌好使，<br>人类 DNA 易失灵</div>
              <div class="tile-foot">02 / 8</div>
            </div>

            <div class="topic-tile c-amber" data-shared-id="shared-topic-3" data-anim="rise" style="--d:.15s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">03</span>技术取舍</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 24 H10 L14 11 L18 37 L22 18 L26 30 L30 20 L34 27 L38 23 H44"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">131k 缩回 8k，<br>是务实的妥协</div>
              <div class="tile-foot">03 / 8</div>
            </div>

            <div class="topic-tile c-green" data-shared-id="shared-topic-4" data-anim="rise" style="--d:.2s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">04</span>真亮点</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17 42 V20 A7 7 0 0 1 31 20 V42"/>
                    <path d="M17 28 H31 M17 34 H31 M17 40 H31"/>
                    <path d="M17 42 L11 46"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">1D 序列打通<br>非编码 RNA</div>
              <div class="tile-foot">04 / 8</div>
            </div>

            <div class="topic-tile c-amber" data-shared-id="shared-topic-5" data-anim="rise" style="--d:.25s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">05</span>别被概率骗</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="7" y="7" width="7" height="7" rx="1.4"/>
                    <rect x="16.5" y="7" width="7" height="7" rx="1.4"/>
                    <rect x="26" y="7" width="7" height="7" rx="1.4"/>
                    <rect x="35" y="7" width="7" height="7" rx="1.4"/>
                    <rect x="7" y="16.5" width="7" height="7" rx="1.4"/>
                    <rect x="16.5" y="16.5" width="7" height="7" rx="1.4" fill="currentColor"/>
                    <rect x="26" y="16.5" width="7" height="7" rx="1.4"/>
                    <rect x="35" y="16.5" width="7" height="7" rx="1.4"/>
                    <rect x="7" y="26" width="7" height="7" rx="1.4"/>
                    <rect x="16.5" y="26" width="7" height="7" rx="1.4"/>
                    <rect x="26" y="26" width="7" height="7" rx="1.4"/>
                    <rect x="35" y="26" width="7" height="7" rx="1.4"/>
                    <rect x="7" y="35.5" width="7" height="7" rx="1.4"/>
                    <rect x="16.5" y="35.5" width="7" height="7" rx="1.4"/>
                    <rect x="26" y="35.5" width="7" height="7" rx="1.4"/>
                    <rect x="35" y="35.5" width="7" height="7" rx="1.4"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">17% / 50%，<br>仍然是在抽奖</div>
              <div class="tile-foot">05 / 8</div>
            </div>

            <div class="topic-tile c-blue" data-shared-id="shared-topic-6" data-anim="rise" style="--d:.3s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">06</span>别过度神化</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="6" y="9" width="13" height="12" rx="2"/>
                    <rect x="21" y="9" width="21" height="12" rx="2" fill="currentColor" fill-opacity=".28"/>
                    <rect x="6" y="23" width="21" height="12" rx="2" fill="currentColor" fill-opacity=".28"/>
                    <rect x="29" y="23" width="13" height="12" rx="2"/>
                    <path d="M16 39 H32" stroke-dasharray="4 4"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">混血拼接，<br>是防过拟合自证</div>
              <div class="tile-foot">06 / 8</div>
            </div>

            <div class="topic-tile c-red" data-shared-id="shared-topic-7" data-anim="rise" style="--d:.35s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">07</span>行业真相</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="5" y="14" width="38" height="11" rx="3"/>
                    <path d="M5 30 H43 M37 25 L43 30 L37 35"/>
                    <path d="M10 19.5 H25" stroke-width="3.2"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">缺高效<br>“生物编译器”</div>
              <div class="tile-foot">07 / 8</div>
            </div>

            <div class="topic-tile c-red" data-shared-id="shared-topic-8" data-anim="rise" style="--d:.4s">
              <div class="tile-top">
                <span class="tile-badge"><span class="no">08</span>实用与隐患</span>
                <span class="tile-ico">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="24" cy="24" r="17"/>
                    <circle cx="24" cy="24" r="10"/>
                    <path d="M24 24 L36 12 M24 24 L12 31 M24 24 L38 29"/>
                    <circle cx="24" cy="24" r="2" fill="currentColor"/>
                  </svg>
                </span>
              </div>
              <div class="tile-title">离新药还早；<br>幽灵蛋白绕安检</div>
              <div class="tile-foot">08 / 8</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
