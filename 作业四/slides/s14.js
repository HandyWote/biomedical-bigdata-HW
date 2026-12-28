/* ============================================================
   Slide 14 · 三代架构拆开看：29+3 与 9+9+9+5
   ============================================================ */
(() => {
  const mk = (n, typeFn) => Array.from({ length: n }, (_, i) => {
    const t = typeFn(i);
    return `<span class="abar ${t}" style="--i:${i}" title="Layer ${i + 1}: ${t}"></span>`;
  }).join('');

  const evo1 = mk(32, i => [8, 16, 24].includes(i) ? 'attn' : 'hyena');

  const se7 = [0,4,7,11,14,18,21,25,28];
  const mr7 = [1,5,8,12,15,19,22,26,29];
  const li7 = [2,6,9,13,16,20,23,27,30];
  const at7 = [3,10,17,24,31];
  const evo2_7b = mk(32, i => at7.includes(i) ? 'attn' : se7.includes(i) ? 'se' : mr7.includes(i) ? 'mr' : 'li');

  const se40 = [0,4,7,11,14,18,21,25,28,32,36,39,43,46];
  const mr40 = [1,5,8,12,15,19,22,26,29,33,37,40,44,47];
  const li40 = [2,6,9,13,16,20,23,27,30,34,38,41,45,48];
  const at40 = [3,10,17,24,31,35,42,49];
  const evo2_40b = mk(50, i => at40.includes(i) ? 'attn' : se40.includes(i) ? 'se' : mr40.includes(i) ? 'mr' : 'li');

  DECK.define({
    id: 14,
    section: 'PART 02 · 拆解 3 · 三代架构对比',
    title: '三代架构拆开看：29+3 与 9+9+9+5',
    steps: 0,
    css: `
      [data-slide="14"] .content {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      [data-slide="14"] .arch-grid {
        flex: 0 0 336px;
        min-height: 0;
        display: grid;
        grid-template-columns: 1.05fr 1.05fr 0.9fr;
        gap: 16px;
      }
      [data-slide="14"] .arch-card {
        min-height: 0;
        padding: 18px 22px 16px;
        border-radius: 16px;
        border: 1px solid var(--line);
        background: #fff;
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="14"] .arch-card.v1 { border-top: 5px solid #0B6AE9; }
      [data-slide="14"] .arch-card.v2 { border-top: 5px solid #B86A05; }
      [data-slide="14"] .arch-card.v3 { border-top: 5px solid #0E8F62; }
      [data-slide="14"] .ac-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      [data-slide="14"] .ac-name {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 26px;
        line-height: 1.05;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="14"] .ac-meta {
        font-size: 14px;
        font-weight: 600;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="14"] .ac-sub {
        font-size: 15px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="14"] .bars {
        flex: 1 1 auto;
        min-height: 96px;
        display: flex;
        align-items: stretch;
        gap: 2px;
        padding: 8px 6px 6px;
        border-radius: 10px;
        background: #F7F9FD;
        border: 1px solid var(--line);
      }
      [data-slide="14"] .abar {
        flex: 1 1 0;
        min-width: 2px;
        border-radius: 2px 2px 1px 1px;
        align-self: stretch;
      }
      [data-slide="14"] .abar.hyena { background: #17A2B8; }
      [data-slide="14"] .abar.attn { background: #E8730C; box-shadow: 0 0 0 1px rgba(232,115,12,.25); }
      [data-slide="14"] .abar.se { background: #0B6AE9; }
      [data-slide="14"] .abar.mr { background: #5A8DEE; }
      [data-slide="14"] .abar.li { background: #9AB8F5; }
      [data-slide="14"] .ac-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        font-size: 13px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="14"] .ac-legend i {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 2px;
        margin-right: 5px;
        vertical-align: -1px;
      }
      [data-slide="14"] .ac-facts {
        font-size: 14.5px;
        line-height: 1.42;
        color: #35415C;
      }
      [data-slide="14"] .ac-facts b { color: var(--ink); font-weight: 600; }

      [data-slide="14"] .arch-bottom {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 1.02fr 1.02fr 0.9fr;
        gap: 16px;
      }
      [data-slide="14"] .ab-card {
        min-height: 0;
        padding: 18px 22px;
        border-radius: 16px;
        border: 1px solid var(--line);
        background: #fff;
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="14"] .ab-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 24px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="14"] .op-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 9px;
        background: var(--soft);
        border: 1px solid var(--line);
      }
      [data-slide="14"] .op-tag {
        flex: 0 0 auto;
        width: 64px;
        height: 34px;
        border-radius: 7px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-family: 'Inter', monospace;
        font-weight: 700;
        font-size: 15px;
      }
      [data-slide="14"] .op-tag.se { background: #0B6AE9; }
      [data-slide="14"] .op-tag.mr { background: #5A8DEE; }
      [data-slide="14"] .op-tag.li { background: #9AB8F5; color: #0F1A38; }
      [data-slide="14"] .op-txt {
        font-size: 14.5px;
        line-height: 1.38;
        color: #35415C;
      }
      [data-slide="14"] .op-txt b { color: var(--ink); font-weight: 600; }
      [data-slide="14"] .speed-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      [data-slide="14"] .speed-list li {
        position: relative;
        padding-left: 18px;
        font-size: 15px;
        line-height: 1.48;
        color: #35415C;
      }
      [data-slide="14"] .speed-list li::before {
        content: '';
        position: absolute;
        left: 3px;
        top: 8px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--green);
      }
      [data-slide="14"] .speed-list b { color: var(--ink); font-weight: 600; }
      [data-slide="14"] .big-metric {
        display: flex;
        align-items: baseline;
        gap: 10px;
        padding: 4px 0 2px;
      }
      [data-slide="14"] .big-metric .num {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 48px;
        line-height: 1;
        color: var(--green);
      }
      [data-slide="14"] .big-metric .lab {
        font-size: 15px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="14"] .ladder {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      [data-slide="14"] .lad-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      [data-slide="14"] .lad-step {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 26px;
        padding: 0 8px;
        border-radius: 6px;
        background: var(--blue-soft);
        border: 1px solid var(--blue-line);
        color: var(--blue);
        font-family: 'Inter', monospace;
        font-weight: 600;
        font-size: 12.5px;
        white-space: nowrap;
      }
      [data-slide="14"] .lad-step.hot { background: var(--amber-soft); border-color: #E9C892; color: var(--amber); }
      [data-slide="14"] .lad-arrow { color: var(--gray-2); font-size: 14px; }
      [data-slide="14"] .ladder-note {
        margin-top: 4px;
        font-size: 13.5px;
        line-height: 1.42;
        color: var(--gray);
      }
      [data-slide="14"] .ladder-note b { color: var(--ink); font-weight: 600; }
      [data-slide="14"] .ctx-legend {
        margin-top: auto;
        padding-top: 8px;
        border-top: 1px dashed var(--line);
        font-size: 13px;
        line-height: 1.35;
        color: var(--gray);
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">PART 02 · 拆解 3 · 三代架构对比</div>
          <h1 class="slide-title">三代架构拆开看：<span class="hl">29+3</span> 与 <span class="hl-amber">9+9+9+5</span></h1>
          <div class="premise">
            Evo 1.0 / 1.5 是 StripedHyena 1；Evo 2.0 换 StripedHyena 2：把一种 Hyena 卷积拆成三种尺度，再加少量注意力。
          </div>
        </div>

        <div class="content">
          <div class="arch-grid">
            <div class="arch-card v1" data-anim="rise" style="--d:.05s">
              <div class="ac-head">
                <div class="ac-name">Evo 1.0 / 1.5</div>
                <div class="ac-meta">32 层 · 7B</div>
              </div>
              <div class="ac-sub">StripedHyena 1：29 层 Hyena + 3 层注意力</div>
              <div class="bars">${evo1}</div>
              <div class="ac-legend">
                <span><i style="background:#17A2B8"></i>Hyena ×29</span>
                <span><i style="background:#E8730C"></i>注意力 ×3</span>
              </div>
              <div class="ac-facts">
                注意力在<b>第 9 / 17 / 25 层</b>（从 1 开始数）：8 Hyena → Attn → 7 Hyena → Attn → 7 Hyena → Attn → 7 Hyena。Evo 1.5 沿用同一架构，只继续加数据。
              </div>
            </div>

            <div class="arch-card v2" data-anim="rise" style="--d:.15s">
              <div class="ac-head">
                <div class="ac-name">Evo 2.0 · 7B</div>
                <div class="ac-meta">32 层</div>
              </div>
              <div class="ac-sub">StripedHyena 2：9 SE + 9 MR + 9 LI + 5 注意力</div>
              <div class="bars">${evo2_7b}</div>
              <div class="ac-legend">
                <span><i style="background:#0B6AE9"></i>SE ×9</span>
                <span><i style="background:#5A8DEE"></i>MR ×9</span>
                <span><i style="background:#9AB8F5"></i>LI ×9</span>
                <span><i style="background:#E8730C"></i>注意力 ×5</span>
              </div>
              <div class="ac-facts">
                注意力在<b>第 4 / 11 / 18 / 25 / 32 层</b>；其余为三种卷积，SE 内核 7、MR 内核 128、LI 长隐式。
              </div>
            </div>

            <div class="arch-card v3" data-anim="rise" style="--d:.25s">
              <div class="ac-head">
                <div class="ac-name">Evo 2.0 · 40B</div>
                <div class="ac-meta">50 层</div>
              </div>
              <div class="ac-sub">同为 StripedHyena 2，层数按规模放大</div>
              <div class="bars">${evo2_40b}</div>
              <div class="ac-legend">
                <span><i style="background:#0B6AE9"></i>SE ×14</span>
                <span><i style="background:#5A8DEE"></i>MR ×14</span>
                <span><i style="background:#9AB8F5"></i>LI ×14</span>
                <span><i style="background:#E8730C"></i>注意力 ×8</span>
              </div>
              <div class="ac-facts">
                注意力在<b>第 4 / 11 / 18 / 25 / 32 / 36 / 43 / 50 层</b>；7B/40B 的层组合随模型规模扩展。
              </div>
            </div>
          </div>

          <div class="arch-bottom">
            <div class="ab-card" data-anim="rise" style="--d:.3s">
              <div class="ab-title">StripedHyena 2 改了什么？</div>
              <div class="op-row">
                <span class="op-tag se">SE</span>
                <div class="op-txt"><b>短显式卷积</b>：内核长度 7，抓很近的局部模式。</div>
              </div>
              <div class="op-row">
                <span class="op-tag mr">MR</span>
                <div class="op-txt"><b>中等正则化卷积</b>：内核长度 128，抓中等距离模式。</div>
              </div>
              <div class="op-row">
                <span class="op-tag li">LI</span>
                <div class="op-txt"><b>长隐式卷积</b>：负责更长距离关系；再加少量注意力做内容匹配。</div>
              </div>
              <div class="ctx-legend">三种都是输入依赖卷积；不是把 Hyena 换掉，而是把它按距离尺度拆开分工。</div>
            </div>

            <div class="ab-card" data-anim="rise" style="--d:.38s">
              <div class="ab-title">为什么吞吐更高、scaling 更好？</div>
              <div class="big-metric">
                <span class="num">~3×</span>
                <span class="lab">40B、100 万上下文<br>吞吐最高提升（Evo 2 论文）</span>
              </div>
              <ul class="speed-list">
                <li>卷积层占多数，注意力的平方开销只落在少数层上。</li>
                <li>配套系统论文：40B 端到端比优化 Transformer 快 <b>1.2–2.9×</b>，比上一代混合架构快 <b>1.1–1.4×</b>。</li>
                <li>块状卷积内核 + 上下文并行 + 推理缓存；同样 400B token 下 7B loss 低于 Transformer 和 StripedHyena 1。</li>
              </ul>
            </div>

            <div class="ab-card" data-anim="rise" style="--d:.46s">
              <div class="ab-title">100 万上下文怎么扩？</div>
              <div class="ladder">
                <div class="lad-row"><span class="lad-step">8K 预训练</span><span class="lad-arrow">→</span><span class="lad-step">32.8K</span><span class="lad-arrow">→</span><span class="lad-step">65.5K</span></div>
                <div class="lad-row"><span class="lad-step">131.1K</span><span class="lad-arrow">→</span><span class="lad-step">262.1K</span><span class="lad-arrow">→</span><span class="lad-step">524.3K</span></div>
                <div class="lad-row"><span class="lad-step hot">1048.6K · 1M</span></div>
              </div>
              <div class="ladder-note">
                7B：每阶段 50B token，共 300B；40B：131.1K → 262.1K → 1048.6K，每阶段 200B，共 600B。
              </div>
              <div class="ladder-note">
                方法：位置插值 + 提高 RoPE 基频（每翻倍 ×10）；数据改为更多完整基因组和更长序列。
              </div>
              <div class="ctx-legend">验证：needle-in-a-haystack 在 1,048,576 bp 背景下找回 100 bp 目标。</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
})();
