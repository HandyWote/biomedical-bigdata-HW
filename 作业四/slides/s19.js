/* ============================================================
   Slide 21 · 支线 · 后续版本：Evo 2 架构与 100 万上下文
   ============================================================ */
(() => {
  const mk = (n, typeFn) => Array.from({ length: n }, (_, i) => {
    const t = typeFn(i);
    const label = { hyena: 'Hyena', attn: '注意力', se: 'SE', mr: 'MR', li: 'LI' }[t] || t;
    return `<span class="abar ${t}" style="--i:${i}" title="Layer ${i + 1}: ${label}"></span>`;
  }).join('');

  const evo1 = mk(32, i => [8, 16, 24].includes(i) ? 'attn' : 'hyena');

  const se7 = [0, 4, 7, 11, 14, 18, 21, 25, 28];
  const mr7 = [1, 5, 8, 12, 15, 19, 22, 26, 29];
  const li7 = [2, 6, 9, 13, 16, 20, 23, 27, 30];
  const at7 = [3, 10, 17, 24, 31];
  const evo2_7b = mk(32, i => at7.includes(i) ? 'attn' : se7.includes(i) ? 'se' : mr7.includes(i) ? 'mr' : 'li');

  const se40 = [0, 4, 7, 11, 14, 18, 21, 25, 28, 32, 36, 39, 43, 46];
  const mr40 = [1, 5, 8, 12, 15, 19, 22, 26, 29, 33, 37, 40, 44, 47];
  const li40 = [2, 6, 9, 13, 16, 20, 23, 27, 30, 34, 38, 41, 45, 48];
  const at40 = [3, 10, 17, 24, 31, 35, 42, 49];
  const evo2_40b = mk(50, i => at40.includes(i) ? 'attn' : se40.includes(i) ? 'se' : mr40.includes(i) ? 'mr' : 'li');

  const steps7 = ['8K 预训练', '32.8K', '65.5K', '131.1K', '262.1K', '524.3K', '1048.6K'];
  const steps40 = ['8K 预训练', '131.1K', '262.1K', '1048.6K'];

  DECK.define({
    id: 19,
    section: '支线 · 后续版本 · Evo 2 架构与 100 万上下文',
    title: 'Evo 2 把上下文扩到 100 万，但跨物种功能仍待验证',
    steps: 0,
    css: `
      [data-slide="19"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
      }
      [data-slide="19"] .eyebrow { color: var(--amber); }
      [data-slide="19"] .eyebrow::before { background: var(--amber); }
      [data-slide="19"] .slide-title .hl-amber { color: var(--amber); }
      [data-slide="19"] .premise {
        border-left-color: var(--amber);
        background: var(--amber-soft);
        color: #4A3A20;
      }
      [data-slide="19"] .premise b { color: #6E4300; }
      [data-slide="19"] .content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-height: 0;
      }

      /* ---------- top: three architecture cards ---------- */
      [data-slide="19"] .arch-grid {
        flex: 0 0 300px;
        min-height: 0;
        display: grid;
        grid-template-columns: 1.04fr 1.04fr .92fr;
        gap: 16px;
      }
      [data-slide="19"] .arch-card {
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
      [data-slide="19"] .arch-card.v1 { border-top: 5px solid #17A2B8; }
      [data-slide="19"] .arch-card.v2 { border-top: 5px solid #0B6AE9; }
      [data-slide="19"] .arch-card.v3 { border-top: 5px solid #0E8F62; }
      [data-slide="19"] .ac-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
      }
      [data-slide="19"] .ac-name {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 25px;
        line-height: 1.05;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="19"] .ac-meta {
        font-size: 14px;
        font-weight: 600;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="19"] .ac-sub {
        font-size: 14.5px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="19"] .bars {
        flex: 1 1 auto;
        min-height: 92px;
        display: flex;
        align-items: stretch;
        gap: 2px;
        padding: 8px 6px 6px;
        border-radius: 10px;
        background: #F7F9FD;
        border: 1px solid var(--line);
      }
      [data-slide="19"] .abar {
        flex: 1 1 0;
        min-width: 2px;
        border-radius: 2px 2px 1px 1px;
        align-self: stretch;
      }
      [data-slide="19"] .abar.hyena { background: #17A2B8; }
      [data-slide="19"] .abar.attn { background: #E8730C; box-shadow: 0 0 0 1px rgba(232, 115, 12, .25); }
      [data-slide="19"] .abar.se { background: #0B6AE9; }
      [data-slide="19"] .abar.mr { background: #5A8DEE; }
      [data-slide="19"] .abar.li { background: #9AB8F5; }
      [data-slide="19"] .ac-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 5px 11px;
        font-size: 12.5px;
        color: var(--gray);
        line-height: 1.3;
      }
      [data-slide="19"] .ac-legend i {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 2px;
        margin-right: 5px;
        vertical-align: -1px;
      }
      [data-slide="19"] .ac-facts {
        font-size: 13.5px;
        line-height: 1.42;
        color: #35415C;
      }
      [data-slide="19"] .ac-facts b { color: var(--ink); font-weight: 600; }

      /* ---------- bottom: ladder + ops ---------- */
      [data-slide="19"] .bottom-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 1.12fr .88fr;
        gap: 16px;
      }
      [data-slide="19"] .b-card {
        min-width: 0;
        min-height: 0;
        padding: 17px 22px 15px;
        border-radius: 16px;
        border: 1px solid var(--line);
        background: #fff;
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="19"] .b-title {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: var(--sans);
        font-weight: 700;
        font-size: 23px;
        line-height: 1.18;
        color: var(--ink);
      }
      [data-slide="19"] .b-title .pill { margin-left: auto; font-size: 12.5px; padding: 5px 10px; }
      [data-slide="19"] .b-sub {
        margin-top: 6px;
        font-size: 13.5px;
        line-height: 1.4;
        color: var(--gray);
      }
      [data-slide="19"] .b-sub b { color: var(--ink); font-weight: 600; }
      [data-slide="19"] .ladder-wrap {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 11px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        justify-content: center;
      }
      [data-slide="19"] .lad-group {
        padding: 11px 13px 10px;
        border-radius: 12px;
        background: #F8FAFD;
        border: 1px solid var(--line);
      }
      [data-slide="19"] .lad-group.hot {
        background: #FFFBF4;
        border-color: #EAD2AA;
      }
      [data-slide="19"] .lad-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 8px;
      }
      [data-slide="19"] .lad-name {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="19"] .lad-note {
        font-size: 12px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="19"] .lad-track {
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: 4px;
      }
      [data-slide="19"] .lad-step {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 27px;
        padding: 0 7px;
        border-radius: 7px;
        background: var(--blue-soft);
        border: 1px solid var(--blue-line);
        color: var(--blue);
        font-family: 'Inter', monospace;
        font-weight: 600;
        font-size: 12px;
        white-space: nowrap;
      }
      [data-slide="19"] .lad-step.hot {
        background: var(--amber-soft);
        border-color: #E9C892;
        color: var(--amber);
        font-weight: 700;
      }
      [data-slide="19"] .lad-step.pretrain {
        background: #EEF1F6;
        border-color: #D8DEEA;
        color: #5E687C;
      }
      [data-slide="19"] .lad-arrow { color: var(--gray-2); font-size: 12px; line-height: 1; }
      [data-slide="19"] .ladder-foot {
        margin-top: 9px;
        padding-top: 9px;
        border-top: 1px dashed var(--line);
        font-size: 13px;
        line-height: 1.42;
        color: var(--gray);
      }
      [data-slide="19"] .ladder-foot b { color: var(--ink); font-weight: 600; }

      [data-slide="19"] .op-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 9px;
        background: var(--soft);
        border: 1px solid var(--line);
      }
      [data-slide="19"] .op-row + .op-row { margin-top: 8px; }
      [data-slide="19"] .op-tag {
        flex: 0 0 auto;
        width: 58px;
        height: 32px;
        border-radius: 7px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-family: 'Inter', monospace;
        font-weight: 700;
        font-size: 14px;
      }
      [data-slide="19"] .op-tag.se { background: #0B6AE9; }
      [data-slide="19"] .op-tag.mr { background: #5A8DEE; }
      [data-slide="19"] .op-tag.li { background: #9AB8F5; color: #0F1A38; }
      [data-slide="19"] .op-txt {
        font-size: 13.5px;
        line-height: 1.38;
        color: #35415C;
      }
      [data-slide="19"] .op-txt b { color: var(--ink); font-weight: 600; }
      [data-slide="19"] .metric-row {
        margin-top: 11px;
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 13px;
        padding: 10px 13px;
        border-radius: 11px;
        background: var(--green-soft);
        border: 1px solid #BFE3D1;
      }
      [data-slide="19"] .metric-num {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 42px;
        line-height: 1;
        color: var(--green);
        white-space: nowrap;
      }
      [data-slide="19"] .metric-txt {
        font-size: 13.5px;
        line-height: 1.45;
        color: #255544;
      }
      [data-slide="19"] .metric-txt b { color: #0C5B3E; font-weight: 700; }
      [data-slide="19"] .scale-note {
        margin-top: auto;
        padding-top: 9px;
        border-top: 1px dashed var(--line);
        font-size: 12.5px;
        line-height: 1.45;
        color: var(--gray);
      }
      [data-slide="19"] .scale-note b { color: var(--ink); font-weight: 600; }
      [data-slide="19"] .caveat-bar {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 11px 18px;
        border-radius: 12px;
        background: #FDF4F2;
        border: 1px solid #F0CFC9;
        border-left: 5px solid var(--red);
        font-size: 16px;
        line-height: 1.4;
        color: #4B3532;
      }
      [data-slide="19"] .caveat-bar .tag {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        height: 26px;
        padding: 0 10px;
        border-radius: 7px;
        background: var(--red);
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .06em;
        white-space: nowrap;
      }
      [data-slide="19"] .caveat-bar b { color: #7F241A; font-weight: 700; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 后续版本 · Evo 2 架构与 100 万上下文</div>
          <h1 class="slide-title">Evo 2 把上下文扩到 <span class="hl-amber">100 万</span>，但跨物种功能仍待验证</h1>
          <div class="premise">
            对照三代架构：Evo 1.0 / 1.5 是 <b>StripedHyena 1</b>；Evo 2 换成 <b>StripedHyena 2</b>，并用多阶段中期训练把 8K 逐步扩到 1,048,576 bp；<b>跨物种功能仍待验证</b>。
          </div>
        </div>

        <div class="content">
          <div class="arch-grid">
            <!-- Evo 1.0 / 1.5 with shared-32-layers (target, from slide 10) -->
            <div class="arch-card v1">
              <div class="ac-head">
                <div class="ac-name">Evo 1.0 / 1.5</div>
                <div class="ac-meta">32 层 · 7B</div>
              </div>
              <div class="ac-sub">StripedHyena 1：29 层 Hyena + 3 层注意力</div>
              <div class="bars layers" data-shared-id="shared-32-layers" aria-label="32 层堆叠：29 层 Hyena + 3 层注意力，注意力位于第 9、17、25 层">${evo1}</div>
              <div class="ac-legend">
                <span><i style="background:#17A2B8"></i>Hyena ×29</span>
                <span><i style="background:#E8730C"></i>注意力 ×3 · 第 9 / 17 / 25 层</span>
              </div>
              <div class="ac-facts">
                排列：<b>8 Hyena → Attn → 7 Hyena → Attn → 7 Hyena → Attn → 7 Hyena</b>。Evo 1.5 沿用同一架构，只继续增加数据。
              </div>
            </div>

            <!-- Evo 2 7B -->
            <div class="arch-card v2" data-anim="rise" style="--d:.1s">
              <div class="ac-head">
                <div class="ac-name">Evo 2 · 7B</div>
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
                注意力在<b>第 4 / 11 / 18 / 25 / 32 层</b>；其余为三种输入依赖卷积，按距离尺度分工。
              </div>
            </div>

            <!-- Evo 2 40B -->
            <div class="arch-card v3" data-anim="rise" style="--d:.2s">
              <div class="ac-head">
                <div class="ac-name">Evo 2 · 40B</div>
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
                注意力在<b>第 4 / 11 / 18 / 25 / 32 / 36 / 43 / 50 层</b>；7B 与 40B 共用同一套混合架构思路。
              </div>
            </div>
          </div>

          <div class="bottom-grid">
            <!-- left: 1M context ladder -->
            <div class="b-card" data-anim="rise" style="--d:.28s">
              <div class="b-title">
                100 万上下文：多阶段中期训练
                <span class="pill pill-amber">8K → 1,048.6K</span>
              </div>
              <div class="b-sub">
                先在 <b>8K</b> 预训练，再分段拉长上下文；同时调整<b>位置插值</b>和 <b>RoPE 基频</b>，数据换成更多完整基因组与更长序列。
              </div>

              <div class="ladder-wrap">
                <div class="lad-group">
                  <div class="lad-head">
                    <span class="lad-name">7B · 32 层</span>
                    <span class="lad-note">每阶段 50B token · 共 300B</span>
                  </div>
                  <div class="lad-track">
                    ${steps7.map((s, i) => `<span class="lad-step${i === 0 ? ' pretrain' : ''}${i === steps7.length - 1 ? ' hot' : ''}">${s}</span>${i < steps7.length - 1 ? '<span class="lad-arrow">→</span>' : ''}`).join('')}
                  </div>
                </div>

                <div class="lad-group hot">
                  <div class="lad-head">
                    <span class="lad-name">40B · 50 层</span>
                    <span class="lad-note">每阶段 200B token · 共 600B</span>
                  </div>
                  <div class="lad-track">
                    ${steps40.map((s, i) => `<span class="lad-step${i === 0 ? ' pretrain' : ''}${i === steps40.length - 1 ? ' hot' : ''}">${s}</span>${i < steps40.length - 1 ? '<span class="lad-arrow">→</span>' : ''}`).join('')}
                  </div>
                </div>
              </div>

              <div class="ladder-foot">
                最终把上下文扩到 <b>1,048,576 bp（约 100 万）</b>；Evo 2 论文 2026-03 在线、2026-04 刊出。
              </div>
            </div>

            <!-- right: ops + metrics -->
            <div class="b-card" data-anim="rise" style="--d:.36s">
              <div class="b-title">
                三种卷积 + 少量注意力
                <span class="pill pill-green">对比 Evo 1</span>
              </div>
              <div style="margin-top:11px;">
                <div class="op-row">
                  <span class="op-tag se">SE</span>
                  <div class="op-txt"><b>短显式卷积：</b>内核长度 <b>7</b>，抓很近的局部模式。</div>
                </div>
                <div class="op-row">
                  <span class="op-tag mr">MR</span>
                  <div class="op-txt"><b>中等正则化卷积：</b>内核长度 <b>128</b>，抓中等距离模式。</div>
                </div>
                <div class="op-row">
                  <span class="op-tag li">LI</span>
                  <div class="op-txt"><b>长隐式卷积：</b>负责更长距离关系；再加少量注意力做内容匹配。</div>
                </div>
              </div>

              <div class="metric-row">
                <div class="metric-num">~3×</div>
                <div class="metric-txt">40B、100 万上下文下，<b>吞吐最高约 3 倍</b>（Evo 2 论文报告）。</div>
              </div>

              <div class="scale-note">
                <b>scaling 信号：</b>同样 400B token 下，7B 模型 loss 低于 Transformer 和 StripedHyena 1；配套系统论文报告 40B 端到端比优化 Transformer 快 1.2–2.9×。
              </div>
            </div>
          </div>

          <div class="caveat-bar" data-anim="rise" style="--d:.44s">
            <span class="tag">边界 · 仍待验证</span>
            <span><b>架构与 100 万上下文</b>是 Evo 2 论文已报告的进展；但<b>跨物种（尤其真核 / 人类）的功能是否同样成立，仍缺系统实验验证</b>，不能把原核结果直接外推。</span>
          </div>
        </div>
      </div>
    `
  });
})();
