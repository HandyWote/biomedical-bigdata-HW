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
    id: 10,
    section: '支线 · 架构补充 · 注意力层与 StripedHyena 1',
    title: '32 层 = 29 层 Hyena + 3 层注意力',
    steps: 0,
    css: `
      [data-slide="10"] .content {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      /* ---------- shared 32-layer stack ---------- */
      [data-slide="10"] .stack-card {
        flex: 0 0 326px;
        padding: 16px 24px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
        overflow: hidden;
      }
      [data-slide="10"] .stack-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 14px;
      }
      [data-slide="10"] .stack-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 27px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="10"] .stack-title b { color: var(--cyan); font-weight: 700; }
      [data-slide="10"] .stack-title b.hot { color: #E8730C; }
      [data-slide="10"] .stack-meta {
        font-size: 14px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="10"] .stack-meta b {
        font-family: var(--serif);
        font-size: 26px;
        color: var(--ink);
        margin: 0 2px;
      }
      [data-slide="10"] .stack-legend {
        display: flex;
        align-items: center;
        gap: 22px;
        font-size: 14.5px;
        color: #35415C;
        line-height: 1.2;
      }
      [data-slide="10"] .lg {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="10"] .lg i {
        display: inline-block;
        width: 14px;
        height: 14px;
        border-radius: 4px;
      }
      [data-slide="10"] .lg.cy i { background: linear-gradient(180deg, #4CC7D1, #0E8F9C); }
      [data-slide="10"] .lg.or i { background: linear-gradient(180deg, #FFC165, #F97316); }
      [data-slide="10"] .layers {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: stretch;
        gap: 4px;
        padding: 0 2px;
      }
      [data-slide="10"] .layer {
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
      [data-slide="10"] .layer .ln {
        font-family: 'Inter', monospace;
        font-size: 11px;
        font-weight: 600;
        color: rgba(255, 255, 255, .92);
        padding: 1px 4px;
        border-radius: 4px;
        background: rgba(15, 26, 56, .18);
      }
      [data-slide="10"] .layer.hot {
        background: linear-gradient(180deg, #FFC165 0%, #F97316 55%, #E85D04 100%);
        box-shadow: 0 0 0 1.5px #E85D04, 0 4px 14px rgba(249, 115, 22, .35);
        z-index: 1;
      }
      [data-slide="10"] .layer.hot .ln {
        color: #4A2200;
        font-weight: 700;
        background: rgba(255, 255, 255, .58);
      }
      [data-slide="10"] .stack-foot {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        font-size: 13px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="10"] .stack-foot b { color: var(--ink); font-weight: 600; }

      /* ---------- bottom explanation ---------- */
      [data-slide="10"] .bottom {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 1.02fr 0.98fr 1.08fr;
        gap: 16px;
      }
      [data-slide="10"] .info-card {
        min-height: 0;
        padding: 18px 20px;
        display: flex;
        flex-direction: column;
        gap: 11px;
        overflow: hidden;
      }
      [data-slide="10"] .info-title {
        display: flex;
        align-items: center;
        gap: 9px;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="10"] .info-title .dot {
        width: 11px;
        height: 11px;
        border-radius: 4px;
        flex: 0 0 auto;
      }
      [data-slide="10"] .info-title .dot.cy { background: var(--cyan); }
      [data-slide="10"] .info-title .dot.or { background: #E8730C; }

      /* hyena card */
      [data-slide="10"] .mini-flow {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      [data-slide="10"] .mf-row {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 10px 11px;
        border-radius: 10px;
        background: #F4FBFB;
        border: 1px solid #CFE9EC;
      }
      [data-slide="10"] .mf-tag {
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
      [data-slide="10"] .mf-txt {
        font-size: 14px;
        line-height: 1.3;
        color: #28535A;
      }
      [data-slide="10"] .mf-txt b { color: var(--ink); font-weight: 600; }
      [data-slide="10"] .info-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      [data-slide="10"] .info-list li {
        position: relative;
        padding-left: 18px;
        font-size: 14.5px;
        line-height: 1.48;
        color: #35415C;
      }
      [data-slide="10"] .info-list li::before {
        content: '';
        position: absolute;
        left: 3px;
        top: 8px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--ac, var(--cyan));
      }
      [data-slide="10"] .info-list li b { color: var(--ink); font-weight: 600; }
      [data-slide="10"] .info-list.or { --ac: #E8730C; }
      [data-slide="10"] .info-foot {
        margin-top: auto;
        padding: 9px 11px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 13px;
        line-height: 1.4;
        color: var(--gray);
      }
      [data-slide="10"] .info-foot b { color: var(--ink); font-weight: 600; }

      /* attention card */
      [data-slide="10"] .attn-layers {
        display: flex;
        align-items: stretch;
        gap: 8px;
        height: 64px;
      }
      [data-slide="10"] .al {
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
      [data-slide="10"] .al b {
        font-family: 'Inter', var(--sans);
        font-size: 19px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="10"] .al span {
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1.1;
        opacity: .8;
      }

      /* arrangement card */
      [data-slide="10"] .arrange {
        display: flex;
        align-items: stretch;
        gap: 5px;
        height: 68px;
      }
      [data-slide="10"] .ab {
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
      [data-slide="10"] .ab span {
        font-family: var(--sans);
        font-size: 10.5px;
        font-weight: 400;
        opacity: .8;
      }
      [data-slide="10"] .ab.h {
        flex: 8;
        background: var(--cyan-soft);
        border: 1.5px solid #BFE6EA;
        color: var(--cyan);
      }
      [data-slide="10"] .ab.h.seven { flex: 7; }
      [data-slide="10"] .ab.a {
        flex: 2.6;
        background: linear-gradient(180deg, #FFC165, #F97316);
        border: 1.5px solid #E85D04;
        color: #4A2200;
        box-shadow: 0 4px 10px rgba(249, 115, 22, .18);
      }
      [data-slide="10"] .arrange-eq {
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
      [data-slide="10"] .arrange-eq b.cy { color: var(--cyan); font-weight: 700; }
      [data-slide="10"] .arrange-eq b.or { color: #E8730C; font-weight: 700; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 架构补充 · 注意力层与 StripedHyena 1</div>
          <h1 class="slide-title">32 层 = <span class="hl">29 层 Hyena</span> + <span class="hl-amber">3 层注意力</span></h1>
          <div class="premise">
            Evo 1 / 1.5 共用同一套 <b>StripedHyena 1</b>：注意力在第 <b>9 / 17 / 25 层</b>（从 1 开始数），排列为 <b>8H→A→7H→A→7H→A→7H</b>。
          </div>
        </div>

        <div class="content">
          <!-- 32 层堆叠（共享元素：第 21 页的源） -->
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
            <!-- Hyena -->
            <div class="card info-card" data-anim="rise" style="--d:.1s">
              <div class="info-title"><span class="dot cy"></span>Hyena ×29：负责长序列算力</div>
              <div class="mini-flow">
                <div class="mf-row">
                  <span class="mf-tag">1 · 进场</span>
                  <div class="mf-txt"><b>长度 L 的门控向量</b>逐个元素相乘 · <b>O(L)</b></div>
                </div>
                <div class="mf-row">
                  <span class="mf-tag">2 · 混合</span>
                  <div class="mf-txt"><b>FFT 长卷积</b>按相对距离混合历史信号 · <b>O(L log L)</b></div>
                </div>
                <div class="mf-row">
                  <span class="mf-tag">3 · 出场</span>
                  <div class="mf-txt">另一组<b>长度 L 的门控向量</b>逐个元素相乘 · <b>O(L)</b></div>
                </div>
              </div>
              <ul class="info-list">
                <li>不建 <b>L×L 稠密注意力表</b>，避免长序列平方级开销。</li>
                <li>29 层占绝大多数，长序列算力主要落在这里。</li>
              </ul>
              <div class="info-foot">复杂度 <b>O(NDL(log L + D))</b>，N 为阶数，Evo 取 2。</div>
            </div>

            <!-- Attention -->
            <div class="card info-card" data-anim="rise" style="--d:.2s">
              <div class="info-title"><span class="dot or"></span>注意力 ×3：负责精确匹配</div>
              <div class="attn-layers">
                <div class="al"><b>9</b><span>第 9 层</span></div>
                <div class="al"><b>17</b><span>第 17 层</span></div>
                <div class="al"><b>25</b><span>第 25 层</span></div>
              </div>
              <ul class="info-list or">
                <li>只在 <b>3 个位置</b>保留标准注意力：第 9 / 17 / 25 层（从 1 开始数）。</li>
                <li>作用：在少量层里做<b>精确的内容匹配与全局核对</b>。</li>
                <li>平方级开销集中在少数层，不覆盖全部 32 层。</li>
              </ul>
              <div class="info-foot">Hyena 负责“长序列算力”，注意力负责“精确匹配”，两者分工。</div>
            </div>

            <!-- arrangement -->
            <div class="card info-card" data-anim="rise" style="--d:.3s">
              <div class="info-title">层的排列顺序</div>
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
                <span>8H → A → 7H → A → 7H → A → 7H</span>
              </div>
              <ul class="info-list">
                <li><b>H = Hyena 长卷积层</b>；<b style="color:#E8730C">A = Transformer 注意力层</b>。</li>
                <li>从第 1 层开始累加：8 + 1 + 7 + 1 + 7 + 1 + 7 = <b>32 层</b>，注意力正好落在第 9 / 17 / 25 层。</li>
              </ul>
              <div class="info-foot">同一套 32 层结构沿用到 Evo 1.5：<b>架构不变，只继续加数据</b>。</div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
