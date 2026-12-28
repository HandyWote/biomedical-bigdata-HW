/* ============================================================
   Slide 05 · 单碱基难题 + StripedHyena 混合架构
   ============================================================ */
(() => {
  const LAYERS_03 = Array.from({ length: 32 }, (_, i) => {
    const n = i + 1;
    const hot = (n === 9 || n === 17 || n === 25) ? ' hot' : '';
    return `<div class="layer${hot}" style="--i:${i}"><span class="ln">${n}</span></div>`;
  }).join('');

  const DNA_TOKENS_03 = ['a:A', 't:T', 'g:G', 'c:C', 'g:G', 'a:A', 't:T']
    .map(s => {
      const [k, v] = s.split(':');
      return `<span class="t ${k}">${v}</span>`;
    }).join('');

  DECK.define({
    id: 5,
    section: 'PART 01 · 单碱基难题与混合架构',
    title: 'DNA 不能打包成词：单字母硬读逼出 StripedHyena',
    steps: 0,
    css: `
      [data-slide="5"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      /* ---------- 1. token granularity ---------- */
      [data-slide="5"] .token-cmp {
        display: grid;
        grid-template-columns: 1fr 520px;
        gap: 14px;
        flex: 0 0 196px;
        min-height: 0;
      }
      [data-slide="5"] .cmp-card {
        padding: 12px 18px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="5"] .cmp-row {
        display: flex;
        align-items: center;
        gap: 16px;
        min-width: 0;
      }
      [data-slide="5"] .cmp-row + .cmp-row {
        padding-top: 10px;
        border-top: 1px dashed var(--line);
      }
      [data-slide="5"] .cmp-label {
        flex: 0 0 124px;
        width: 124px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      [data-slide="5"] .cmp-label b {
        font-family: var(--serif);
        font-size: 21px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="5"] .cmp-label span {
        font-size: 12.5px;
        letter-spacing: .06em;
        color: var(--gray-2);
      }
      [data-slide="5"] .cmp-track {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 18px;
      }
      [data-slide="5"] .word-token {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        height: 44px;
        padding: 0 18px;
        border-radius: 11px;
        background: var(--blue-soft);
        border: 1.5px solid var(--blue-line);
        color: var(--blue);
        font-family: 'Inter', monospace;
        font-weight: 600;
        font-size: 21px;
        letter-spacing: .01em;
      }
      [data-slide="5"] .token-note {
        font-size: 17.5px;
        line-height: 1.35;
        color: #35415C;
      }
      [data-slide="5"] .token-note b { color: var(--blue); font-weight: 600; }
      [data-slide="5"] .token-note.danger {
        color: var(--red);
        font-weight: 600;
        font-size: 16.5px;
      }
      [data-slide="5"] .dna-tokens {
        flex: 0 0 auto;
        display: flex;
        gap: 5px;
        padding: 6px 7px;
        border-radius: 11px;
        background: #F8FAFD;
        border: 1.5px dashed var(--blue-line);
      }
      [data-slide="5"] .dna-tokens .t {
        width: 34px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 7px;
        font-family: 'Inter', monospace;
        font-weight: 700;
        font-size: 19px;
        background: #fff;
        border: 1px solid var(--line);
      }
      [data-slide="5"] .dna-tokens .t.a { color: #0B6AE9; background: #EAF1FE; border-color: #C9DBFC; }
      [data-slide="5"] .dna-tokens .t.t { color: #0E8F62; background: #E6F5EE; border-color: #BFE3D1; }
      [data-slide="5"] .dna-tokens .t.g { color: #B86A05; background: #FDF3E3; border-color: #F3DFC0; }
      [data-slide="5"] .dna-tokens .t.c { color: #BC3325; background: #FBEBE8; border-color: #F0CFC9; }

      [data-slide="5"] .bottleneck {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 14px;
        overflow: hidden;
      }
      [data-slide="5"] .thumb {
        position: relative;
        flex: 0 0 104px;
        width: 104px;
        align-self: stretch;
        border-radius: 10px;
        border: 1px solid var(--line);
        background-color: var(--soft);
        background-image: url('assets/images/p03-sequencing.jpg');
        overflow: hidden;
      }
      [data-slide="5"] .thumb .thumb-src {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 3px 5px;
        background: rgba(15, 26, 56, .72);
        color: #fff;
        font-size: 9px;
        line-height: 1.2;
        letter-spacing: .01em;
        text-align: center;
      }
      [data-slide="5"] .bn-flow {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }
      [data-slide="5"] .bn-red {
        padding: 9px 10px;
        border-radius: 10px;
        background: var(--red-soft);
        border: 1.5px solid rgba(188, 51, 37, .4);
        color: var(--red);
        font-weight: 600;
        font-size: 16px;
        line-height: 1.2;
        text-align: center;
        white-space: nowrap;
      }
      [data-slide="5"] .bn-arrow {
        text-align: center;
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: .04em;
        color: var(--gray);
        line-height: 1.1;
      }
      [data-slide="5"] .bn-blue {
        padding: 9px 10px;
        border-radius: 10px;
        background: linear-gradient(135deg, #0B6AE9, #3D8DFF);
        color: #fff;
        font-weight: 600;
        font-size: 16.5px;
        line-height: 1.2;
        text-align: center;
        white-space: nowrap;
        box-shadow: 0 6px 14px rgba(11, 106, 233, .25);
      }

      /* ---------- 2. 32-layer stack ---------- */
      [data-slide="5"] .arch {
        flex: 1 1 auto;
        min-height: 0;
        padding: 14px 20px 14px;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      [data-slide="5"] .arch-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      [data-slide="5"] .arch-title {
        font-family: var(--serif);
        font-size: 23px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="5"] .arch-title b { color: var(--cyan); font-weight: 700; }
      [data-slide="5"] .arch-title b.hot { color: #E8730C; }
      [data-slide="5"] .arch-meta {
        font-size: 15px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="5"] .arch-meta b {
        font-family: var(--serif);
        font-size: 26px;
        font-weight: 700;
        color: var(--ink);
        margin: 0 2px;
      }
      [data-slide="5"] .arch-legend {
        display: flex;
        align-items: center;
        gap: 22px;
        font-size: 15px;
        color: #35415C;
        line-height: 1.2;
      }
      [data-slide="5"] .lg {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
      }
      [data-slide="5"] .lg i {
        display: inline-block;
        width: 14px;
        height: 14px;
        border-radius: 4px;
      }
      [data-slide="5"] .lg.cy i { background: linear-gradient(180deg, #4CC7D1, #0E8F9C); }
      [data-slide="5"] .lg.or i { background: linear-gradient(180deg, #FFC165, #F97316); }
      [data-slide="5"] .layers {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: stretch;
        gap: 4px;
        padding: 0 2px;
      }
      [data-slide="5"] .layer {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        border-radius: 6px 6px 3px 3px;
        background: linear-gradient(180deg, #4CC7D1 0%, #0E8F9C 100%);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 6px;
        transform-origin: center bottom;
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .18);
      }
      [data-slide="5"] .layer .ln {
        font-family: 'Inter', monospace;
        font-size: 11px;
        font-weight: 600;
        color: rgba(255, 255, 255, .9);
      }
      [data-slide="5"] .layer.hot {
        background: linear-gradient(180deg, #FFC165 0%, #F97316 55%, #E85D04 100%);
        box-shadow: 0 0 0 1.5px #E85D04, 0 4px 14px rgba(249, 115, 22, .35);
        z-index: 1;
      }
      [data-slide="5"] .layer .ln {
        padding: 1px 4px;
        border-radius: 4px;
        background: rgba(15, 26, 56, .18);
      }
      [data-slide="5"] .layer.hot .ln {
        color: #4A2200;
        font-weight: 700;
        background: rgba(255, 255, 255, .55);
      }

      [data-slide="5"].is-active .layer {
        animation: s4-sweep .5s cubic-bezier(.2, .8, .2, 1) both;
        animation-delay: calc(var(--i) * 28ms + .12s);
      }
      [data-slide="5"].is-active .layer.hot {
        animation:
          s4-sweep .5s cubic-bezier(.2, .8, .2, 1) both,
          s4-blink 1.05s ease-in-out 1.2s 3;
        animation-delay:
          calc(var(--i) * 28ms + .12s),
          calc(var(--i) * 28ms + 1.2s);
      }
      @keyframes s4-sweep {
        from { opacity: .18; transform: scaleY(.32); filter: brightness(2.4); }
        to   { opacity: 1; transform: scaleY(1); filter: brightness(1); }
      }
      @keyframes s4-blink {
        0%, 100% {
          filter: brightness(1);
          box-shadow: 0 0 0 1.5px #E85D04, 0 4px 14px rgba(249, 115, 22, .35);
        }
        50% {
          filter: brightness(1.35);
          box-shadow: 0 0 0 4px rgba(249, 115, 22, .35), 0 0 26px rgba(249, 115, 22, .75);
        }
      }

      /* ---------- 3. context window ruler ---------- */
      [data-slide="5"] .ruler {
        flex: 0 0 178px;
        padding: 12px 20px 12px;
        display: flex;
        flex-direction: column;
        gap: 7px;
        overflow: visible;
      }
      [data-slide="5"] .ruler-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
      }
      [data-slide="5"] .ruler-title {
        font-family: var(--serif);
        font-size: 22px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.15;
      }
      [data-slide="5"] .ruler-sub {
        font-size: 14px;
        color: var(--gray);
      }
      [data-slide="5"] .r-row {
        display: flex;
        align-items: center;
        gap: 12px;
        height: 40px;
      }
      [data-slide="5"] .r-tag {
        flex: 0 0 88px;
        width: 88px;
        height: 34px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        font-family: var(--serif);
        font-weight: 700;
        font-size: 18px;
      }
      [data-slide="5"] .r-tag.red {
        background: var(--red-soft);
        color: var(--red);
        border: 1px solid rgba(188, 51, 37, .3);
      }
      [data-slide="5"] .r-tag.blue {
        background: var(--blue-soft);
        color: var(--blue);
        border: 1px solid var(--blue-line);
      }
      [data-slide="5"] .r-track {
        position: relative;
        flex: 1 1 auto;
        height: 34px;
        border-radius: 8px;
        background: #F0F3F9;
        border: 1px solid var(--line);
      }
      [data-slide="5"] .r-bar {
        height: 100%;
        border-radius: 7px;
      }
      [data-slide="5"] .r-bar.old {
        width: 100%;
        background: linear-gradient(90deg, rgba(188, 51, 37, .88), rgba(188, 51, 37, .52));
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding: 0 14px;
        color: #fff;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: .01em;
        white-space: nowrap;
      }
      [data-slide="5"] .r-bar.new {
        width: 6.6%;
        min-width: 26px;
        background: linear-gradient(90deg, #0B6AE9, #4D9AF5);
        box-shadow: 0 0 0 1px rgba(11, 106, 233, .35);
      }
      [data-slide="5"] .r-newlabels {
        position: absolute;
        left: calc(6.6% + 16px);
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        align-items: center;
        gap: 10px;
        white-space: nowrap;
      }
      [data-slide="5"] .r-newlabels .big {
        font-family: 'Inter', var(--sans);
        font-size: 16.5px;
        font-weight: 600;
        color: var(--blue);
      }
      [data-slide="5"] .r-newlabels .plus {
        display: inline-flex;
        align-items: center;
        height: 26px;
        padding: 0 11px;
        border-radius: 999px;
        background: var(--green-soft);
        border: 1px solid #BFE3D1;
        color: var(--green);
        font-size: 14px;
        font-weight: 600;
      }
      [data-slide="5"] .r-shrink-hint {
        position: absolute;
        left: calc(6.6% + 16px);
        top: -1px;
        font-size: 0;
      }
      [data-slide="5"].is-active .r-bar.old {
        animation: s4-oldbar .7s cubic-bezier(.22, .8, .24, 1) both;
        animation-delay: .1s;
      }
      [data-slide="5"].is-active .r-bar.new {
        animation: s4-ruler 1.05s cubic-bezier(.22, .8, .24, 1) .85s both;
      }
      @keyframes s4-oldbar {
        from { opacity: .25; transform: scaleX(.05); transform-origin: left center; }
        to   { opacity: 1; transform: scaleX(1); transform-origin: left center; }
      }
      @keyframes s4-ruler {
        from { width: 100%; opacity: .3; }
        to   { width: 6.6%; opacity: 1; }
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 01 · 为什么放弃纯 Transformer</div>
          <h1 class="slide-title">DNA 不能打包成词：<span class="hl">单字母硬读</span>逼出 <span class="hl-amber">StripedHyena</span> 混合架构</h1>
          <div class="premise">
            前提：DNA 只有 4 个字母，错 1 位就可能把整个蛋白搞报废 —— 必须<b>一个字母一个 Token</b>；序列长度 L 动辄数万
          </div>
        </div>

        <div class="content">
          <!-- 1. 分词颗粒度对照 -->
          <div class="token-cmp">
            <div class="card cmp-card">
              <div class="cmp-row en">
                <div class="cmp-label">
                  <b>英语 LLM</b>
                  <span>TEXT TOKENS</span>
                </div>
                <div class="cmp-track">
                  <span class="word-token">[protein]</span>
                  <span class="token-note">7 个字母打包成 <b>1 个 Token</b></span>
                </div>
              </div>
              <div class="cmp-row dna">
                <div class="cmp-label">
                  <b>DNA 模型</b>
                  <span>BASE-BY-BASE</span>
                </div>
                <div class="cmp-track">
                  <div class="dna-tokens" data-shared-id="shared-dna-tokens">${DNA_TOKENS_03}<span class="t" style="border-style:dashed;color:var(--gray-2);background:#fff;">…</span></div>
                  <span class="token-note danger">错 1 位即报废 · 序列长度 L 暴涨至数万</span>
                </div>
              </div>
            </div>

            <div class="card bottleneck">
              <div class="thumb img-cover"><span class="thumb-src">测序色谱 · 图源 Wikimedia Commons</span></div>
              <div class="bn-flow">
                <div class="bn-red">纯 Transformer 算力爆炸</div>
                <div class="bn-arrow">↓ 转向新方案</div>
                <div class="bn-blue">StripedHyena 混合架构</div>
              </div>
            </div>
          </div>

          <!-- 2. 32 层堆叠架构 -->
          <div class="card arch">
            <div class="arch-head">
              <div class="arch-title">32 层堆叠：<b>29 层 Hyena 长卷积</b> + <b class="hot">3 层 Transformer 注意力</b></div>
              <div class="arch-meta">总参数 <b>7B</b></div>
            </div>
            <div class="arch-legend">
              <span class="lg cy"><i></i>Hyena 长卷积 ×29 · 90% 广播</span>
              <span class="lg or"><i></i>Transformer 注意力 ×3 · 第 9 / 17 / 25 层 · 10% 私聊</span>
            </div>
            <div class="layers" data-shared-id="shared-32-layers">${LAYERS_03}</div>
          </div>

          <!-- 3. 上下文窗口：不是缩回 -->
          <div class="card ruler" data-shared-id="shared-8k-ruler">
            <div class="ruler-head">
              <span class="ruler-title">上下文窗口：不是缩回</span>
              <span class="ruler-sub">Evo 1 同时有 8K / 131K 两版；Evo 1.5 在 8K 分支继续加数据</span>
            </div>
            <div class="r-row">
              <div class="r-tag red">Evo 1</div>
              <div class="r-track">
                <div class="r-bar old">131,000 字母版本（由 8K 扩展）</div>
              </div>
            </div>
            <div class="r-row">
              <div class="r-tag blue">Evo 1.5</div>
              <div class="r-track">
                <div class="r-bar new"></div>
                <div class="r-newlabels" data-anim="fade" style="--d:.95s">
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
