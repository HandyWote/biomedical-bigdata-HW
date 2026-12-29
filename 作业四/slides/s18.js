/* ============================================================
   Slide 10 · 支线 · 架构补充：注意力层与 StripedHyena 1
   ============================================================ */
(() => {
  const LAYERS = Array.from({ length: 32 }, (_, i) => {
    const n = i + 1;
    const hot = (n === 9 || n === 17 || n === 25) ? ' hot' : '';
    return `<div class="layer${hot}" style="--i:${i}"><span class="ln">${n}</span></div>`;
  }).join('');

  DECK.define({
    id: 18,
    section: '支线 · 架构补充 · 注意力层与 StripedHyena 1',
    title: '32 层 = 29 层 Hyena + 3 层注意力',
    steps: 0,
    css: `
      [data-slide="18"] .content {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      /* ---------- shared 32-layer stack ---------- */
      [data-slide="18"] .stack-card {
        flex: 0 0 292px;
        padding: 16px 24px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="18"] .stack-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 14px;
      }
      [data-slide="18"] .stack-title {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 27px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="18"] .stack-title b { color: var(--cyan); font-weight: 700; }
      [data-slide="18"] .stack-title b.hot { color: #E8730C; }
      [data-slide="18"] .stack-meta {
        font-size: 14px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="18"] .stack-meta b {
        font-family: var(--sans);
        font-size: 26px;
        color: var(--ink);
        margin: 0 2px;
      }
      [data-slide="18"] .stack-legend {
        display: flex;
        align-items: center;
        gap: 22px;
        font-size: 14.5px;
        color: #35415C;
        line-height: 1.2;
      }
      [data-slide="18"] .lg {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="18"] .lg i {
        display: inline-block;
        width: 14px;
        height: 14px;
        border-radius: 4px;
      }
      [data-slide="18"] .lg.cy i { background: linear-gradient(180deg, #4CC7D1, #0E8F9C); }
      [data-slide="18"] .lg.or i { background: linear-gradient(180deg, #FFC165, #F97316); }
      [data-slide="18"] .layers {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: stretch;
        gap: 4px;
        padding: 0 2px;
      }
      [data-slide="18"] .layer {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        border-radius: 6px 6px 3px 3px;
        background: linear-gradient(180deg, #4CC7D1 0%, #0E8F9C 100%);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 8px;
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .18);
      }
      [data-slide="18"] .layer .ln {
        font-family: 'Inter', monospace;
        font-size: 11px;
        font-weight: 600;
        color: rgba(255, 255, 255, .92);
        padding: 1px 4px;
        border-radius: 4px;
        background: rgba(15, 26, 56, .18);
      }
      [data-slide="18"] .layer.hot {
        background: linear-gradient(180deg, #FFC165 0%, #F97316 55%, #E85D04 100%);
        box-shadow: 0 0 0 1.5px #E85D04, 0 4px 14px rgba(249, 115, 22, .35);
        z-index: 1;
      }
      [data-slide="18"] .layer.hot .ln {
        color: #4A2200;
        font-weight: 700;
        background: rgba(255, 255, 255, .58);
      }
      [data-slide="18"] .stack-foot {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-size: 13px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="18"] .stack-foot b { color: var(--ink); font-weight: 600; }

      /* ---------- bottom explanation ---------- */
      [data-slide="18"] .bottom {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 0.96fr 1.04fr;
        gap: 16px;
      }
      [data-slide="18"] .info-card {
        min-height: 0;
        padding: 15px 18px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="18"] .info-title {
        display: flex;
        align-items: center;
        gap: 9px;
        font-family: var(--sans);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="18"] .info-title .dot {
        width: 11px;
        height: 11px;
        border-radius: 4px;
        flex: 0 0 auto;
      }
      [data-slide="18"] .info-title .dot.cy { background: var(--cyan); }
      [data-slide="18"] .info-title .dot.or { background: #E8730C; }

      /* hyena card */
      [data-slide="18"] .mini-flow {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      [data-slide="18"] .mf-row {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 10px 11px;
        border-radius: 10px;
        background: #F4FBFB;
        border: 1px solid #CFE9EC;
      }
      [data-slide="18"] .mf-tag {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 26px;
        padding: 0 8px;
        border-radius: 6px;
        background: var(--cyan);
        color: #fff;
        font-family: 'Inter', var(--sans);
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: .03em;
        white-space: nowrap;
      }
      [data-slide="18"] .mf-txt {
        font-size: 14px;
        line-height: 1.3;
        color: #28535A;
      }
      [data-slide="18"] .mf-txt b { color: var(--ink); font-weight: 600; }
      [data-slide="18"] .info-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      [data-slide="18"] .info-list li {
        position: relative;
        padding-left: 18px;
        font-size: 14.5px;
        line-height: 1.48;
        color: #35415C;
      }
      [data-slide="18"] .info-list li::before {
        content: '';
        position: absolute;
        left: 3px;
        top: 8px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--ac, var(--cyan));
      }
      [data-slide="18"] .info-list li b { color: var(--ink); font-weight: 600; }
      [data-slide="18"] .info-list.or { --ac: #E8730C; }
      [data-slide="18"] .info-foot {
        margin-top: auto;
        padding: 9px 11px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 13px;
        line-height: 1.4;
        color: var(--gray);
      }
      [data-slide="18"] .info-foot b { color: var(--ink); font-weight: 600; }

      /* attention card */
      [data-slide="18"] .attn-layers {
        display: flex;
        align-items: stretch;
        gap: 8px;
        height: 64px;
      }
      [data-slide="18"] .al {
        flex: 1 1 0;
        min-width: 0;
        border-radius: 9px;
        background: linear-gradient(180deg, #FFC165, #F97316);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        color: #4A2200;
        box-shadow: 0 5px 12px rgba(249, 115, 22, .2);
      }
      [data-slide="18"] .al b {
        font-family: 'Inter', var(--sans);
        font-size: 19px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="18"] .al span {
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1.1;
        opacity: .8;
      }

      /* arrangement card */
      [data-slide="18"] .arrange {
        display: flex;
        align-items: stretch;
        gap: 5px;
        height: 68px;
      }
      [data-slide="18"] .ab {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        border-radius: 9px;
        font-family: 'Inter', var(--sans);
        font-size: 14px;
        font-weight: 700;
        line-height: 1.1;
        white-space: nowrap;
      }
      [data-slide="18"] .ab span {
        font-family: var(--sans);
        font-size: 10.5px;
        font-weight: 400;
        opacity: .8;
      }
      [data-slide="18"] .ab.h {
        flex: 8;
        background: var(--cyan-soft);
        border: 1.5px solid #BFE6EA;
        color: var(--cyan);
      }
      [data-slide="18"] .ab.h.seven { flex: 7; }
      [data-slide="18"] .ab.a {
        flex: 2.6;
        background: linear-gradient(180deg, #FFC165, #F97316);
        border: 1.5px solid #E85D04;
        color: #4A2200;
        box-shadow: 0 4px 10px rgba(249, 115, 22, .18);
      }
      [data-slide="18"] .arrange-eq {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 10px;
        background: #F7F9FD;
        border: 1px solid var(--line);
        font-size: 14.5px;
        font-weight: 600;
        color: var(--ink);
        line-height: 1.3;
      }
      [data-slide="18"] .arrange-eq b.cy { color: var(--cyan); font-weight: 700; }
      [data-slide="18"] .arrange-eq b.or { color: #E8730C; font-weight: 700; }
      /* ---------- token cost ---------- */
      [data-slide="18"] .tok-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      [data-slide="18"] .tk-chip {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 34px;
        padding: 0 11px;
        border-radius: 9px;
        background: var(--blue-soft);
        border: 1.5px solid var(--blue-line);
        font-family: 'Inter', monospace;
        font-weight: 700;
        font-size: 17px;
        color: var(--blue);
      }
      [data-slide="18"] .tok-row .pill {
        margin-left: auto;
        font-size: 12px;
        padding: 4px 9px;
      }
      [data-slide="18"] .cost-wrap {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 9px 11px;
        border-radius: 10px;
        background: #F7F9FD;
        border: 1px solid var(--line);
      }
      [data-slide="18"] .bar-row {
        display: flex;
        align-items: center;
        gap: 9px;
      }
      [data-slide="18"] .bar-lab {
        flex: 0 0 86px;
        font-size: 13px;
        font-weight: 600;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="18"] .bar-track {
        flex: 1 1 auto;
        height: 15px;
        border-radius: 5px;
        background: #EEF2F8;
        border: 1px solid var(--line);
        overflow: hidden;
      }
      [data-slide="18"] .bar-fill { height: 100%; border-radius: 4px; }
      [data-slide="18"] .bar-fill.full { width: 100%; background: linear-gradient(90deg, #0B6AE9, #5FA0FF); }
      [data-slide="18"] .bar-fill.short { width: 33.3%; background: linear-gradient(90deg, #B86A05, #E8A84C); }
      [data-slide="18"] .token-cost-line {
        display: flex;
        align-items: center;
        gap: 13px;
        padding: 8px 11px;
        border-radius: 10px;
        background: var(--amber-soft);
        border: 1px solid #EAD2AA;
      }
      [data-slide="18"] .cost-big {
        flex: 0 0 auto;
        font-family: var(--sans);
        font-weight: 700;
        font-size: 31px;
        line-height: 1;
        color: var(--amber);
        white-space: nowrap;
      }
      [data-slide="18"] .cost-big span { color: var(--gray-2); font-size: 19px; margin: 0 4px; }
      [data-slide="18"] .cost-note {
        font-size: 13px;
        line-height: 1.36;
        color: #4A3A20;
      }
      [data-slide="18"] .cost-note b { color: #6E4300; font-weight: 700; }
      [data-slide="18"] .attn-layers { height: 54px; }
      [data-slide="18"] .arrange { height: 56px; }
      [data-slide="18"] .info-list li { font-size: 14px; line-height: 1.42; }
      [data-slide="18"] .arrange-eq { padding: 8px 11px; font-size: 14px; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 背景补充 · 逐碱基代价与 29+3 架构</div>
          <h1 class="slide-title">逐碱基读取增加计算量，Evo 如何处理长序列？</h1>
          <div class="premise">
            CharLevelTokenizer 词表 512，以 <b>A/T/C/G/N</b> 为主，不按密码子也不按 BPE：序列约 <b>3 倍</b>长、注意力开销约 <b>9 倍</b>；Evo 1/1.5 的 32 层里只有 3 层注意力（第 <b>9/17/25</b> 层）。
          </div>
        </div>

        <div class="content">
          <div class="card stack-card">
            <div class="stack-head">
              <div class="stack-title">32 层堆叠：<b>29 层 Hyena 长卷积</b> + <b class="hot">3 层 Transformer 注意力</b></div>
              <div class="stack-meta">总参数 <b>7B</b> · 上下文 8K</div>
            </div>
            <div class="stack-legend">
              <span class="lg cy"><i></i>Hyena 长卷积 ×29 · 共 29 层</span>
              <span class="lg or"><i></i>Transformer 注意力 ×3 · 第 9 / 17 / 25 层</span>
              <span style="margin-left:auto;color:var(--gray-2)">编号从 1 开始</span>
            </div>
            <div class="layers" data-shared-id="shared-32-layers" aria-label="32 层堆叠：29 层 Hyena + 3 层注意力">${LAYERS}</div>
            <div class="stack-foot">
              <span><b>青色 29 层</b> = Hyena；<b>橙色 3 层</b> = 注意力。</span>
              <span>32 层中只有 3 层做注意力，其余 29 层走 Hyena 长卷积。</span>
            </div>
          </div>

          <div class="bottom">
            <!-- tokenization cost -->
            <div class="card info-card token-card" data-anim="rise" style="--d:.1s">
              <div class="info-title"><span class="dot cy"></span>为什么逐碱基：不是密码子，也不是 BPE</div>
              <div class="tok-row">
                <span class="tk-chip">A</span><span class="tk-chip">T</span><span class="tk-chip">G</span><span class="tk-chip">C</span><span class="tk-chip">N</span>
                <span class="pill pill-blue">1 bp / token</span>
              </div>
              <ul class="info-list">
                <li><b>词表 512</b>，实际字符以 <b>A/T/C/G/N</b> 为主；保留单碱基分辨率，编码区、非编码区、调控序列都能覆盖。</li>
                <li><b>密码子只覆盖编码区</b>，移码、重叠基因会让三联体边界失效；<b>k-mer / BPE</b> 能缩短，却牺牲单碱基分辨率与非编码覆盖。</li>
              </ul>
              <div class="cost-wrap">
                <div class="bar-row">
                  <span class="bar-lab">单碱基 L</span>
                  <div class="bar-track"><div class="bar-fill full" data-anim="growX" style="--d:.45s"></div></div>
                </div>
                <div class="bar-row">
                  <span class="bar-lab">密码子 L/3</span>
                  <div class="bar-track"><div class="bar-fill short" data-anim="growX" style="--d:.55s"></div></div>
                </div>
              </div>
              <div class="token-cost-line">
                <div class="cost-big">3× <span>→</span> 9×</div>
                <div class="cost-note"><b>长度约 3 倍 → 注意力开销约 9 倍</b>；仅估算全注意力矩阵的元素数。</div>
              </div>
              <div class="info-foot">取舍：<b>通用性与单碱基精度优先</b>，代价是序列更长、注意力更贵。</div>
            </div>

            <!-- 29+3 architecture -->
            <div class="card info-card arch-card" data-anim="rise" style="--d:.2s">
              <div class="info-title"><span class="dot or"></span>29 层 Hyena + 3 层注意力：分工</div>
              <div class="attn-layers">
                <div class="al"><b>9</b><span>第 9 层</span></div>
                <div class="al"><b>17</b><span>第 17 层</span></div>
                <div class="al"><b>25</b><span>第 25 层</span></div>
              </div>
              <div class="arrange">
                <div class="ab h"><b>8H</b><span>第 1–8 层</span></div>
                <div class="ab a"><b>A</b><span>第 9 层</span></div>
                <div class="ab h seven"><b>7H</b><span>第 10–16 层</span></div>
                <div class="ab a"><b>A</b><span>第 17 层</span></div>
                <div class="ab h seven"><b>7H</b><span>第 18–24 层</span></div>
                <div class="ab a"><b>A</b><span>第 25 层</span></div>
                <div class="ab h seven"><b>7H</b><span>第 26–32 层</span></div>
              </div>
              <div class="arrange-eq">
                <span>8H → A → 7H → A → 7H → A → 7H = <b>32 层</b></span>
              </div>
              <ul class="info-list or">
                <li><b>Hyena ×29：</b>FFT 长卷积按相对距离混合历史信号，<b>O(L log L)</b>，不建 L×L 稠密注意力表。</li>
                <li><b>注意力 ×3：</b>只在第 <b>9 / 17 / 25 层</b>（从 1 开始数）做精确内容匹配与全局核对。</li>
              </ul>
              <div class="info-foot">同一套 32 层结构沿用到 Evo 1.5：<b>架构不变，只继续加数据</b>。</div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
