/* ============================================================
   Slide 11 · 拆解 3【技术取舍】131k → 8k
   ============================================================ */
(() => {
  const LAYERS_11 = Array.from({ length: 32 }, (_, i) => {
    const n = i + 1;
    const hot = (n === 8 || n === 16 || n === 24) ? ' hot' : '';
    return `<div class="layer${hot}"><span class="ln">${n}</span></div>`;
  }).join('');

  // deterministic pseudo-noise
  const rnd = (i) => {
    const v = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
    return v - Math.floor(v);
  };

  // upper 131k: noisy low-contrast background
  let longPts = [];
  for (let x = 0; x <= 1200; x += 4) {
    const y = 80 + (rnd(x * 0.37) - 0.5) * 42 + Math.sin(x / 37) * 10 + Math.sin(x / 13) * 6;
    longPts.push(`${x},${y.toFixed(1)}`);
  }
  const longPath = 'M' + longPts.join(' L');

  // lower 8k: crisp paired peaks inside focus region (x 312–888)
  let focusPts = [];
  for (let x = 0; x <= 1200; x += 3) {
    const p1 = 62 * Math.exp(-Math.pow((x - 455) / 30, 2));
    const p2 = 54 * Math.exp(-Math.pow((x - 705) / 26, 2));
    const p3 = 24 * Math.exp(-Math.pow((x - 540) / 20, 2));
    const p4 = 20 * Math.exp(-Math.pow((x - 835) / 18, 2));
    const y = 96 - p1 - p2 - p3 - p4 + (rnd(x * 1.7) - 0.5) * 4;
    focusPts.push(`${x},${y.toFixed(1)}`);
  }
  const focusPath = 'M' + focusPts.join(' L');

  DECK.define({
    id: 11,
    section: 'PART 02 · 拆解 3 技术取舍',
    title: '为什么模型越做新，一次能看的长度从 13 万缩回 8 千？',
    steps: 0,
    css: `
      [data-slide="11"] .content {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-slide="11"] .top-row {
        flex: 0 0 152px;
        display: grid;
        grid-template-columns: 1fr 252px;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="11"] .arch-mini {
        padding: 12px 18px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow: hidden;
      }
      [data-slide="11"] .arch-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      [data-slide="11"] .arch-title {
        font-family: var(--serif);
        font-size: 21px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="11"] .arch-title b { color: var(--cyan); }
      [data-slide="11"] .arch-title b.hot { color: #E8730C; }
      [data-slide="11"] .arch-meta {
        font-size: 13px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="11"] .layers {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: stretch;
        gap: 3px;
      }
      [data-slide="11"] .layer {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        border-radius: 4px 4px 2px 2px;
        background: linear-gradient(180deg, #4CC7D1 0%, #0E8F9C 100%);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 3px;
        box-shadow: inset 0 0 0 1px rgba(255,255,255,.18);
      }
      [data-slide="11"] .layer .ln {
        font-family: 'Inter', monospace;
        font-size: 8px;
        font-weight: 600;
        color: rgba(255,255,255,.92);
        padding: 0 2px;
        border-radius: 3px;
        background: rgba(15,26,56,.18);
      }
      [data-slide="11"] .layer.hot {
        background: linear-gradient(180deg, #FFC165 0%, #F97316 58%, #E85D04 100%);
        box-shadow: 0 0 0 1.2px #E85D04, 0 2px 10px rgba(249,115,22,.45);
        z-index: 1;
      }
      [data-slide="11"] .layer.hot .ln {
        color: #4A2200;
        font-weight: 700;
        background: rgba(255,255,255,.6);
      }
      [data-slide="11"] .hot-links {
        flex: 0 0 18px;
        width: 100%;
        height: 18px;
        display: block;
        overflow: visible;
      }
      [data-slide="11"] .hot-links path {
        stroke: #E8730C;
        stroke-width: 1.6;
        fill: none;
        vector-effect: non-scaling-stroke;
      }
      [data-slide="11"] .arch-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 12.5px;
        line-height: 1.2;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="11"] .arch-foot b { color: #C65300; font-weight: 600; }
      [data-slide="11"] .arch-foot .cy { color: var(--cyan); font-weight: 600; }
      [data-slide="11"] .topic-card {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        padding: 14px 18px;
        border-radius: 14px;
        background: linear-gradient(135deg, #FFF7EA 0%, #FDF0DC 100%);
        border: 1.5px solid #E9C892;
        overflow: hidden;
      }
      [data-slide="11"] .topic-card::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 5px;
        background: #E8730C;
      }
      [data-slide="11"] .topic-kicker {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .14em;
        text-transform: uppercase;
        color: #B86A05;
      }
      [data-slide="11"] .topic-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 25px;
        line-height: 1.15;
        color: #7A4400;
      }
      [data-slide="11"] .topic-sub {
        font-size: 13px;
        line-height: 1.35;
        color: #8A5A1E;
      }

      /* ---------- waveforms ---------- */
      [data-slide="11"] .wave-card {
        flex: 1 1 auto;
        min-height: 0;
        padding: 14px 20px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        overflow: hidden;
      }
      [data-slide="11"] .wave-row {
        flex: 1 1 0;
        min-height: 0;
        display: grid;
        grid-template-columns: 236px 1fr;
        gap: 16px;
        align-items: stretch;
      }
      [data-slide="11"] .wave-row + .wave-row {
        padding-top: 12px;
        border-top: 1px dashed var(--line);
      }
      [data-slide="11"] .wave-label {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        min-width: 0;
      }
      [data-slide="11"] .wave-tag {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .04em;
      }
      [data-slide="11"] .wave-row.long .wave-tag {
        background: var(--red-soft);
        color: var(--red);
        border: 1px solid rgba(188,51,37,.28);
      }
      [data-slide="11"] .wave-row.focus .wave-tag {
        background: var(--blue-soft);
        color: var(--blue);
        border: 1px solid var(--blue-line);
      }
      [data-slide="11"] .wave-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 26px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="11"] .wave-desc {
        font-size: 14px;
        line-height: 1.42;
        color: #47536C;
      }
      [data-slide="11"] .wave-desc b { font-weight: 600; color: var(--ink); }
      [data-slide="11"] .wave-row.long .wave-desc b { color: var(--red); }
      [data-slide="11"] .wave-row.focus .wave-desc b { color: var(--blue); }
      [data-slide="11"] .conclusion {
        align-self: flex-start;
        margin-top: 2px;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 12px;
        border-radius: 8px;
        background: var(--green-soft);
        border: 1px solid #BFE3D1;
        color: var(--green);
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="11"] .graph {
        position: relative;
        min-width: 0;
        min-height: 0;
        border-radius: 12px;
        border: 1px solid var(--line);
        background:
          linear-gradient(180deg, rgba(244,246,250,.85), rgba(255,255,255,.9));
        overflow: hidden;
      }
      [data-slide="11"] .graph svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      [data-slide="11"] .graph .gridline {
        stroke: rgba(15,26,56,.07);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
      }
      [data-slide="11"] .long .wave-svg {
        filter: blur(1.4px) saturate(.55);
        opacity: .62;
      }
      [data-slide="11"].is-active .long .wave-svg {
        animation: s11-blur 1.5s cubic-bezier(.2,.8,.2,1) .1s both;
      }
      @keyframes s11-blur {
        from { filter: blur(0) saturate(1); opacity: .95; }
        to   { filter: blur(1.4px) saturate(.55); opacity: .62; }
      }
      [data-slide="11"] .long .noise {
        fill: none;
        stroke: #98A3B8;
        stroke-width: 1.1;
        vector-effect: non-scaling-stroke;
      }
      [data-slide="11"] .long .pull {
        stroke: #E8730C;
        stroke-width: 1.4;
        stroke-dasharray: 5 4;
        opacity: .7;
        vector-effect: non-scaling-stroke;
      }
      [data-slide="11"] .long .pull-label {
        font-family: 'Inter', monospace;
        font-size: 11px;
        font-weight: 600;
        fill: #C65300;
      }
      [data-slide="11"] .focus .wave-bg {
        fill: rgba(11,106,233,.035);
      }
      [data-slide="11"] .focus .signal {
        fill: none;
        stroke: url(#s11-grad);
        stroke-width: 2.4;
        stroke-linejoin: round;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      [data-slide="11"] .focus .peak-dot {
        fill: #0E8F62;
      }
      [data-slide="11"] .focus .peak-label {
        font-family: 'Inter', var(--sans);
        font-size: 11px;
        font-weight: 600;
        fill: #0E8F62;
      }
      [data-slide="11"] .focus-frame {
        position: absolute;
        left: 26%;
        top: 9%;
        width: 48%;
        height: 82%;
        border-radius: 10px;
        border: 2.5px solid var(--blue);
        background: rgba(11,106,233,.055);
        box-shadow: 0 0 0 4px rgba(11,106,233,.10);
        pointer-events: none;
      }
      [data-slide="11"].is-active .focus-frame {
        animation: s11-frame 1.15s cubic-bezier(.22,.8,.24,1) .35s both;
      }
      @keyframes s11-frame {
        from { left: 10%; width: 80%; opacity: .2; transform: scaleY(1.08); }
        to   { left: 26%; width: 48%; opacity: 1; transform: scaleY(1); }
      }
      [data-slide="11"] .focus-frame .ff-label {
        position: absolute;
        left: 10px;
        top: 7px;
        padding: 4px 9px;
        border-radius: 6px;
        background: var(--blue);
        color: #fff;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .02em;
        white-space: nowrap;
      }
      [data-slide="11"] .long-note {
        position: absolute;
        right: 12px;
        top: 9px;
        padding: 4px 10px;
        border-radius: 6px;
        background: rgba(188,51,37,.09);
        border: 1px solid rgba(188,51,37,.24);
        color: var(--red);
        font-size: 11.5px;
        font-weight: 600;
        white-space: nowrap;
      }

      /* ---------- bottom ruler ---------- */
      [data-slide="11"] .ruler-mini {
        flex: 0 0 108px;
        padding: 10px 18px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        overflow: hidden;
      }
      [data-slide="11"] .rm-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
      }
      [data-slide="11"] .rm-title {
        font-family: var(--serif);
        font-size: 19px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.1;
      }
      [data-slide="11"] .rm-sub {
        font-size: 12.5px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="11"] .rm-row {
        display: flex;
        align-items: center;
        gap: 10px;
        height: 28px;
      }
      [data-slide="11"] .rm-tag {
        flex: 0 0 76px;
        width: 76px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 14px;
      }
      [data-slide="11"] .rm-tag.red {
        background: var(--red-soft);
        color: var(--red);
        border: 1px solid rgba(188,51,37,.28);
      }
      [data-slide="11"] .rm-tag.blue {
        background: var(--blue-soft);
        color: var(--blue);
        border: 1px solid var(--blue-line);
      }
      [data-slide="11"] .rm-track {
        position: relative;
        flex: 1 1 auto;
        height: 24px;
        border-radius: 6px;
        background: #F0F3F9;
        border: 1px solid var(--line);
      }
      [data-slide="11"] .rm-bar.old {
        width: 100%;
        height: 100%;
        border-radius: 5px;
        background: linear-gradient(90deg, rgba(188,51,37,.9), rgba(188,51,37,.55));
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding: 0 12px;
        color: #fff;
        font-size: 12.5px;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="11"] .rm-bar.new {
        width: 6.6%;
        min-width: 24px;
        height: 100%;
        border-radius: 5px;
        background: linear-gradient(90deg, #0B6AE9, #4D9AF5);
      }
      [data-slide="11"] .rm-newlabels {
        position: absolute;
        left: calc(6.6% + 14px);
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="11"] .rm-newlabels .big {
        font-size: 13px;
        font-weight: 600;
        color: var(--blue);
      }
      [data-slide="11"] .rm-newlabels .plus {
        display: inline-flex;
        align-items: center;
        height: 20px;
        padding: 0 9px;
        border-radius: 999px;
        background: var(--green-soft);
        border: 1px solid #BFE3D1;
        color: var(--green);
        font-size: 11.5px;
        font-weight: 600;
      }
      [data-slide="11"].is-active .rm-bar.new {
        animation: s11-shrink .95s cubic-bezier(.22,.8,.24,1) .75s both;
      }
      @keyframes s11-shrink {
        from { width: 100%; opacity: .35; }
        to   { width: 6.6%; opacity: 1; }
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 02 · 拆解 3【技术取舍】</div>
          <h1 class="slide-title">模型越做越新，能一次看的长度为何从 <span class="hl-red">13 万</span> 缩回 <span class="hl">8 千</span>？</h1>
          <div class="premise">
            上页说它靠的是“邻居挨得近” —— <b>那模型自己一次能看多远？</b>第 3 页埋下伏笔：初代能看 131k，Evo 1.5 反而<b>刻意缩回 8k</b>。因为 32 层里只有 3 层注意力，窗口太长，配套信号就被噪音稀释了。
          </div>
        </div>

        <div class="content">
          <!-- 顶部：缩小版 32 层架构 + 主题块 -->
          <div class="top-row">
            <div class="card arch-mini">
              <div class="arch-head">
                <div class="arch-title">32 层混合架构：<b>29 层 Hyena 广播</b> + <b class="hot">3 层 Transformer 私聊</b></div>
                <div class="arch-meta">总参数 7B · 90% / 10%</div>
              </div>
              <div class="layers" data-shared-id="shared-32-layers">${LAYERS_11}</div>
              <svg class="hot-links" viewBox="0 0 1000 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M234 0 L234 18 M484 0 L484 18 M734 0 L734 18"/>
              </svg>
              <div class="arch-foot">
                <span><b>第 8 / 16 / 24 层</b> = 全部 3 层 Transformer 注意力，负责跨距离精确抓细节</span>
                <span class="cy">其余 29 层 = Hyena 长卷积 · 按距离衰减混响</span>
              </div>
            </div>

            <div class="topic-card" data-shared-id="shared-topic-3">
              <div class="topic-kicker">TOPIC 03 · 拆解 3</div>
              <div class="topic-title">技术取舍</div>
              <div class="topic-sub">超长窗口驾驭不住 → 退回 8k 舒适区，再加量喂 +50% 训练数据</div>
            </div>
          </div>

          <!-- 中部：上下两条波形图 -->
          <div class="card wave-card">
            <div class="wave-row long">
              <div class="wave-label">
                <span class="wave-tag">上轨 · 131k 长窗口</span>
                <div class="wave-title">131,000 字母长轴</div>
                <div class="wave-desc">轴拉得极宽，真正能精准拉拽的只有 <b>3 根细线</b>；邻居配套的强信号被背景杂波摊平淹没。</div>
                <span class="pill pill-red" style="align-self:flex-start;font-size:12.5px;">类比 1M 长文本 LLM 注意力涣散</span>
              </div>
              <div class="graph">
                <svg viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="s11-grad" x1="0" y1="1" x2="0" y2="0">
                      <stop offset="0%" stop-color="#0B6AE9"/>
                      <stop offset="55%" stop-color="#0E8F9C"/>
                      <stop offset="100%" stop-color="#0E8F62"/>
                    </linearGradient>
                  </defs>
                  <line class="gridline" x1="0" y1="40" x2="1200" y2="40"/>
                  <line class="gridline" x1="0" y1="80" x2="1200" y2="80"/>
                  <line class="gridline" x1="0" y1="120" x2="1200" y2="120"/>
                  <line class="gridline" x1="300" y1="0" x2="300" y2="160"/>
                  <line class="gridline" x1="600" y1="0" x2="600" y2="160"/>
                  <line class="gridline" x1="900" y1="0" x2="900" y2="160"/>
                  <path class="wave-svg noise" d="${longPath}"/>
                  <line class="pull" x1="234" y1="8" x2="234" y2="152"/>
                  <line class="pull" x1="484" y1="8" x2="484" y2="152"/>
                  <line class="pull" x1="734" y1="8" x2="734" y2="152"/>
                  <text class="pull-label" x="240" y="22">T8</text>
                  <text class="pull-label" x="490" y="22">T16</text>
                  <text class="pull-label" x="740" y="22">T24</text>
                </svg>
                <div class="long-note">3 层注意力顾不过来 13 万字母</div>
              </div>
            </div>

            <div class="wave-row focus">
              <div class="wave-label">
                <span class="wave-tag">下轨 · 8k 聚焦窗口</span>
                <div class="wave-title">局部 8,000 碱基</div>
                <div class="wave-desc">取景框直接框住局部窗口，配套信号尖峰立刻挺立清晰。</div>
                <div class="conclusion">✓ 务实的工程妥协</div>
              </div>
              <div class="graph">
                <svg viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
                  <rect class="wave-bg" x="0" y="0" width="1200" height="160"/>
                  <line class="gridline" x1="0" y1="40" x2="1200" y2="40"/>
                  <line class="gridline" x1="0" y1="80" x2="1200" y2="80"/>
                  <line class="gridline" x1="0" y1="120" x2="1200" y2="120"/>
                  <path class="signal" d="${focusPath}"/>
                  <circle class="peak-dot" cx="455" cy="34" r="4"/>
                  <circle class="peak-dot" cx="705" cy="42" r="4"/>
                  <text class="peak-label" x="468" y="28">邻居配套信号 · 清晰</text>
                </svg>
                <div class="focus-frame">
                  <span class="ff-label">取景框 · 局部 8,000 碱基</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 底部：131k → 8k 刻度尺 -->
          <div class="card ruler-mini" data-shared-id="shared-8k-ruler">
            <div class="rm-head">
              <span class="rm-title">上下文窗口收缩尺</span>
              <span class="rm-sub">Evo 1 的 131k → Evo 1.5 的 8k：守住局部舒适区，换取更稳的配套信号</span>
            </div>
            <div class="rm-row">
              <div class="rm-tag red">Evo 1</div>
              <div class="rm-track">
                <div class="rm-bar old">131,000 字母 · 131k</div>
              </div>
            </div>
            <div class="rm-row">
              <div class="rm-tag blue">Evo 1.5</div>
              <div class="rm-track">
                <div class="rm-bar new"></div>
                <div class="rm-newlabels">
                  <span class="big">8,192 字母 / 8k</span>
                  <span class="plus">+50% 训练数据</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
