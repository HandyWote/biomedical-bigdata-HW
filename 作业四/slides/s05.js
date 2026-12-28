/* ============================================================
   Slide 05 · Evo 1.0 自明性：32 层混合架构 + 8K → 131K
   ============================================================ */
(() => {
  const HOT = new Set([9, 17, 25]);
  const LAYERS = Array.from({ length: 32 }, (_, i) => {
    const n = i + 1;
    const cls = HOT.has(n) ? 'layer attn' : 'layer hyena';
    return `<div class="${cls}" style="--i:${i}"><span>${n}</span></div>`;
  }).join('');

  DECK.define({
    id: 5,
    section: 'PART 01 · Evo 1.0 自明性',
    title: 'Evo 1.0：32 层混合架构，8K 预训练再扩到 131K',
    steps: 0,
    css: `
      [data-slide="5"] .content {
        display: grid;
        grid-template-columns: 470px 1fr;
        gap: 18px;
      }
      [data-slide="5"] .left {
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="5"] .id-card {
        flex: 0 0 176px;
        padding: 20px 22px;
        background: linear-gradient(140deg, #0F1A38, #1B2B74);
        color: #fff;
        border: 1px solid #1B2B74;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        overflow: hidden;
      }
      [data-slide="5"] .id-top {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="5"] .id-top .pill {
        background: rgba(110, 168, 255, .22);
        color: #B9D4FF;
        border: 1px solid rgba(141, 183, 255, .42);
      }
      [data-slide="5"] .id-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 48px;
        line-height: 1;
        color: #fff;
        letter-spacing: -.01em;
      }
      [data-slide="5"] .id-sub {
        font-size: 15px;
        line-height: 1.4;
        color: #C7D5F5;
      }
      [data-slide="5"] .id-sub b { color: #fff; font-weight: 600; }
      [data-slide="5"] .id-stats {
        margin-top: 4px;
        display: flex;
        align-items: baseline;
        gap: 10px;
      }
      [data-slide="5"] .id-stats .big {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 38px;
        line-height: 1;
        color: #FFD36A;
      }
      [data-slide="5"] .id-stats .cap {
        font-size: 13px;
        color: #C7D5F5;
        line-height: 1.3;
      }
      [data-slide="5"] .info-card {
        flex: 1 1 0;
        min-height: 0;
        padding: 16px 20px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="5"] .ic-kicker {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--blue);
      }
      [data-slide="5"] .ic-kicker::before {
        content: '';
        width: 18px;
        height: 3px;
        border-radius: 2px;
        background: var(--blue);
      }
      [data-slide="5"] .ic-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.18;
        color: var(--ink);
      }
      [data-slide="5"] .ic-text {
        font-size: 14.5px;
        line-height: 1.5;
        color: #35415C;
      }
      [data-slide="5"] .ic-text b { color: var(--ink); font-weight: 600; }
      [data-slide="5"] .arch-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 5px;
        margin-top: auto;
      }
      [data-slide="5"] .arch-row .g {
        font-family: 'Inter', var(--sans);
        font-size: 13px;
        font-weight: 700;
        padding: 4px 8px;
        border-radius: 6px;
        background: var(--cyan-soft);
        color: var(--cyan);
        border: 1px solid #BFE7EA;
        white-space: nowrap;
      }
      [data-slide="5"] .arch-row .a {
        font-family: 'Inter', var(--sans);
        font-size: 13px;
        font-weight: 700;
        padding: 4px 8px;
        border-radius: 6px;
        background: var(--amber-soft);
        color: #C2410C;
        border: 1px solid #F3D2A0;
        white-space: nowrap;
      }
      [data-slide="5"] .arch-row .sep { color: var(--gray-2); font-weight: 700; }

      [data-slide="5"] .right {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="5"] .stack-card {
        flex: 1 1 auto;
        min-height: 0;
        padding: 18px 22px 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="5"] .stack-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }
      [data-slide="5"] .stack-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 25px;
        line-height: 1.18;
        color: var(--ink);
      }
      [data-slide="5"] .stack-title .cy { color: var(--cyan); }
      [data-slide="5"] .stack-title .or { color: #D9530B; }
      [data-slide="5"] .legend {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 13px;
        color: #35415C;
        white-space: nowrap;
      }
      [data-slide="5"] .lg {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      [data-slide="5"] .lg i {
        width: 12px;
        height: 12px;
        border-radius: 3px;
        display: inline-block;
      }
      [data-slide="5"] .lg.cy i { background: linear-gradient(180deg, #4CC7D1, #0E8F9C); }
      [data-slide="5"] .lg.or i { background: linear-gradient(180deg, #FFC165, #F97316); }

      [data-slide="5"] .layers {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: stretch;
        gap: 5px;
        padding: 2px 2px 0;
      }
      [data-slide="5"] .layer {
        flex: 1 1 0;
        min-width: 0;
        border-radius: 7px 7px 3px 3px;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 8px;
        transform-origin: center bottom;
      }
      [data-slide="5"] .layer.hyena {
        background: linear-gradient(180deg, #4CC7D1 0%, #0E8F9C 100%);
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .16);
      }
      [data-slide="5"] .layer.attn {
        background: linear-gradient(180deg, #FFC165 0%, #F97316 58%, #E85D04 100%);
        box-shadow: 0 0 0 1.5px #E85D04, 0 6px 16px rgba(249, 115, 22, .30);
      }
      [data-slide="5"] .layer span {
        font-family: 'Inter', monospace;
        font-size: 11px;
        font-weight: 600;
        color: rgba(255, 255, 255, .94);
        padding: 1px 4px;
        border-radius: 4px;
        background: rgba(15, 26, 56, .18);
      }
      [data-slide="5"] .layer.attn span {
        color: #4A2200;
        font-weight: 700;
        background: rgba(255, 255, 255, .58);
      }
      [data-slide="5"].is-active .layer {
        animation: s5-sweep .5s cubic-bezier(.2, .8, .2, 1) both;
        animation-delay: calc(var(--i) * 24ms + .1s);
      }
      @keyframes s5-sweep {
        from { opacity: .2; transform: scaleY(.3); filter: brightness(2.2); }
        to   { opacity: 1; transform: scaleY(1); filter: brightness(1); }
      }

      [data-slide="5"] .groups {
        display: flex;
        gap: 5px;
        padding: 0 2px;
      }
      [data-slide="5"] .grp {
        height: 42px;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        border: 1px solid var(--line);
        background: #F8FAFD;
        min-width: 0;
        overflow: hidden;
      }
      [data-slide="5"] .grp b {
        font-size: 12px;
        font-weight: 700;
        line-height: 1.1;
        white-space: nowrap;
      }
      [data-slide="5"] .grp span {
        font-size: 10.5px;
        color: var(--gray-2);
        white-space: nowrap;
      }
      [data-slide="5"] .grp.h { border-color: #BFE7EA; background: var(--cyan-soft); }
      [data-slide="5"] .grp.h b { color: var(--cyan); }
      [data-slide="5"] .grp.a { border-color: #F3D2A0; background: var(--amber-soft); }
      [data-slide="5"] .grp.a b { color: #C2410C; }
      [data-slide="5"] .grp.h8 { flex: 8 1 0; }
      [data-slide="5"] .grp.h7 { flex: 7 1 0; }
      [data-slide="5"] .grp.a1 { flex: 1 1 0; min-width: 46px; }

      [data-slide="5"] .ruler-card {
        flex: 0 0 196px;
        padding: 16px 22px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="5"] .ruler-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 14px;
      }
      [data-slide="5"] .ruler-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="5"] .ruler-note {
        font-size: 13px;
        color: var(--gray);
      }
      [data-slide="5"] .ruler-note b { color: var(--blue); font-weight: 600; }
      [data-slide="5"] .ctx-row {
        display: flex;
        align-items: center;
        gap: 12px;
        height: 42px;
      }
      [data-slide="5"] .ctx-tag {
        flex: 0 0 92px;
        height: 34px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 18px;
        white-space: nowrap;
      }
      [data-slide="5"] .ctx-tag.a { background: var(--blue-soft); color: var(--blue); border: 1px solid var(--blue-line); }
      [data-slide="5"] .ctx-tag.b { background: var(--green-soft); color: var(--green); border: 1px solid #BFE3D1; }
      [data-slide="5"] .ctx-track {
        position: relative;
        flex: 1 1 auto;
        height: 34px;
        border-radius: 8px;
        background: #F0F3F9;
        border: 1px solid var(--line);
        overflow: hidden;
      }
      [data-slide="5"] .ctx-bar {
        height: 100%;
        border-radius: 7px;
        display: flex;
        align-items: center;
        padding: 0 12px;
        color: #fff;
        font-size: 14.5px;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="5"] .ctx-bar.a {
        width: 18%;
        background: linear-gradient(90deg, #0B6AE9, #4D9AF5);
      }
      [data-slide="5"] .ctx-bar.b {
        width: 100%;
        background: linear-gradient(90deg, #0E8F62, #39B58A);
      }
      [data-slide="5"] .ctx-ext {
        display: flex;
        align-items: center;
        gap: 10px;
        padding-left: 104px;
        font-size: 13px;
        color: #35415C;
      }
      [data-slide="5"] .ctx-ext .line {
        flex: 1 1 auto;
        height: 2px;
        border-radius: 2px;
        background: linear-gradient(90deg, #0B6AE9, #0E8F62);
        position: relative;
      }
      [data-slide="5"] .ctx-ext .line::after {
        content: '';
        position: absolute;
        right: -1px;
        top: -4px;
        border-left: 9px solid #0E8F62;
        border-top: 5px solid transparent;
        border-bottom: 5px solid transparent;
      }
      [data-slide="5"] .ctx-ext b { color: var(--blue); font-weight: 600; }
      [data-slide="5"] .ctx-versions {
        margin-left: auto;
        display: flex;
        gap: 7px;
        flex: 0 0 auto;
      }
      [data-slide="5"] .ctx-versions span {
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 9px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 700;
        white-space: nowrap;
      }
      [data-slide="5"] .ctx-versions .v8 { background: var(--blue-soft); color: var(--blue); border: 1px solid var(--blue-line); }
      [data-slide="5"] .ctx-versions .v131 { background: var(--green-soft); color: var(--green); border: 1px solid #BFE3D1; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 01 · Evo 1.0 自明性</div>
          <h1 class="slide-title">Evo 1.0：<span class="hl">32 层混合架构</span>，先在 8K 上预训练，再扩到 131K</h1>
          <div class="premise">
            先把上一代底座讲清楚：Evo 1.0（Science 2024-11）用 StripedHyena 1 压低长序列算力，并验证“短窗口预训练 → 长窗口扩展”的路线。
          </div>
        </div>

        <div class="content">
          <div class="left">
            <div class="card id-card">
              <div class="id-top">
                <span class="pill">Science · 2024-11</span>
                <span class="pill">StripedHyena 1</span>
              </div>
              <div class="id-name">Evo 1.0</div>
              <div class="id-sub">基因组基础模型 · <b>7B 参数</b> · 只读一维 DNA 序列</div>
              <div class="id-stats">
                <span class="big">32 层</span>
                <span class="cap">= 29 层 Hyena 长卷积<br>+ 3 层 Transformer 注意力</span>
              </div>
            </div>

            <div class="card info-card">
              <div class="ic-kicker">Architecture · 混合架构</div>
              <div class="ic-title">90% 广播 + 10% 私聊</div>
              <div class="ic-text">
                <b>29 层 Hyena 长卷积</b>负责把长序列算力压下来；<b>3 层 Transformer 注意力</b>负责关键时刻的精确匹配。注意力放在第 <b>9 / 17 / 25 层</b>（从 1 开始数）。
              </div>
              <div class="arch-row">
                <span class="g">8H</span><span class="sep">→</span>
                <span class="a">A</span><span class="sep">→</span>
                <span class="g">7H</span><span class="sep">→</span>
                <span class="a">A</span><span class="sep">→</span>
                <span class="g">7H</span><span class="sep">→</span>
                <span class="a">A</span><span class="sep">→</span>
                <span class="g">7H</span>
              </div>
            </div>

            <div class="card info-card">
              <div class="ic-kicker">Training &amp; Context · 数据与上下文</div>
              <div class="ic-title">OpenGenome 约 300B token</div>
              <div class="ic-text">
                预训练数据为<b>原核生物与噬菌体</b>序列，约 <b>300B token</b>。先做 <b>8K</b> 预训练，再用线性位置插值把上下文扩展到 <b>131K</b>；<b>8K 和 131K 两个版本都发布</b>。
              </div>
            </div>
          </div>

          <div class="right">
            <div class="card stack-card">
              <div class="stack-head">
                <div class="stack-title">32 层堆叠：<span class="cy">29 层 Hyena</span> + <span class="or">3 层注意力</span></div>
                <div class="legend">
                  <span class="lg cy"><i></i>Hyena 长卷积</span>
                  <span class="lg or"><i></i>Transformer 注意力</span>
                </div>
              </div>
              <div class="layers" aria-label="32 层架构：29 层 Hyena 加 3 层注意力，第 9、17、25 层为注意力">${LAYERS}</div>
              <div class="groups">
                <div class="grp h h8"><b>1–8</b><span>8 层 Hyena</span></div>
                <div class="grp a a1"><b>9</b><span>注意力</span></div>
                <div class="grp h h7"><b>10–16</b><span>7 层 Hyena</span></div>
                <div class="grp a a1"><b>17</b><span>注意力</span></div>
                <div class="grp h h7"><b>18–24</b><span>7 层 Hyena</span></div>
                <div class="grp a a1"><b>25</b><span>注意力</span></div>
                <div class="grp h h7"><b>26–32</b><span>7 层 Hyena</span></div>
              </div>
            </div>

            <div class="card ruler-card">
              <div class="ruler-head">
                <div class="ruler-title">上下文：8K 预训练 → 131K 扩展</div>
                <div class="ruler-note">两版都发布 · <b>8K / 131K</b></div>
              </div>
              <div class="ctx-row">
                <div class="ctx-tag a">8K 版</div>
                <div class="ctx-track">
                  <div class="ctx-bar a">8,192 bp 预训练窗口</div>
                </div>
              </div>
              <div class="ctx-ext">
                <span>线性位置插值扩展</span>
                <span class="line"></span>
                <span class="ctx-versions">
                  <span class="v8">8K</span>
                  <span class="v131">131K</span>
                </span>
              </div>
              <div class="ctx-row">
                <div class="ctx-tag b">131K 版</div>
                <div class="ctx-track">
                  <div class="ctx-bar b">131,000 bp 扩展窗口（约 16 倍）</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
