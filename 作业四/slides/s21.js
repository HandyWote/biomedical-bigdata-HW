/* ============================================================
   Slide 21 · 支线 · 我们的判断：安全审查
   ============================================================ */
(() => {
  DECK.define({
    id: 21,
    section: '支线 · 我们的判断 · 安全审查',
    title: '序列相似度不足以判断功能：安全审查还需要哪些证据',
    steps: 0,
    css: `
      [data-slide="21"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F7FAFE 100%);
      }
      [data-slide="21"] .eyebrow { color: var(--blue); }
      [data-slide="21"] .eyebrow::before { background: var(--blue); }
      [data-slide="21"] .slide-title .hl-red { color: var(--red); }
      [data-slide="21"] .premise {
        border-left-color: var(--blue);
        background: var(--blue-soft);
        color: #263A63;
      }
      [data-slide="21"] .premise b { color: #0B3C8C; }
      [data-slide="21"] .content {
        display: grid;
        grid-template-columns: minmax(0, .88fr) minmax(0, 1.42fr);
        grid-template-rows: minmax(0, 1fr) auto;
        gap: 16px;
        min-height: 0;
      }

      /* ---------- left: what similarity can / cannot tell ---------- */
      [data-slide="21"] .sim-card {
        min-width: 0;
        min-height: 0;
        padding: 18px 20px 17px;
        border-radius: 17px;
        background: #fff;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="21"] .sec-head {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
      }
      [data-slide="21"] .sec-head .bar {
        width: 5px;
        height: 26px;
        border-radius: 3px;
        background: var(--blue);
      }
      [data-slide="21"] .sec-title {
        font-family: var(--sans);
        font-size: 24px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="21"] .sim-visual {
        flex: 0 0 auto;
        padding: 10px 12px;
        border-radius: 13px;
        background: #F7F9FD;
        border: 1px solid var(--line);
        margin-bottom: 12px;
      }
      [data-slide="21"] .sim-visual svg { width: 100%; display: block; }
      [data-slide="21"] .sim-rows {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 12px;
      }
      [data-slide="21"] .sim-row {
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--line);
        background: #FBFCFE;
      }
      [data-slide="21"] .sim-row.high { border-left: 4px solid var(--cyan); }
      [data-slide="21"] .sim-row.low { border-left: 4px solid var(--red); }
      [data-slide="21"] .sr-q {
        font-size: 13px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.3;
      }
      [data-slide="21"] .sr-a {
        margin-top: 4px;
        font-size: 13px;
        line-height: 1.45;
        color: #42506B;
      }
      [data-slide="21"] .sr-a b { color: var(--ink); font-weight: 600; }
      [data-slide="21"] .sim-foot {
        margin-top: auto;
        padding-top: 10px;
        border-top: 1px dashed var(--line);
        font-size: 12px;
        line-height: 1.4;
        color: var(--gray);
      }

      /* ---------- right: four evidence cards ---------- */
      [data-slide="21"] .evidence-card {
        min-width: 0;
        min-height: 0;
        padding: 15px 18px 14px;
        border-radius: 17px;
        background: #fff;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="21"] .ev-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-template-rows: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      [data-slide="21"] .ev-item {
        min-width: 0;
        min-height: 0;
        padding: 13px 15px 12px;
        border-radius: 13px;
        background: #F8FAFE;
        border: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="21"] .ev-item.e1 { border-top: 4px solid var(--blue); }
      [data-slide="21"] .ev-item.e2 { border-top: 4px solid var(--cyan); }
      [data-slide="21"] .ev-item.e3 { border-top: 4px solid var(--amber); }
      [data-slide="21"] .ev-item.e4 { border-top: 4px solid var(--navy); }
      [data-slide="21"] .ev-top {
        display: flex;
        align-items: center;
        gap: 9px;
        margin-bottom: 7px;
      }
      [data-slide="21"] .ev-icon {
        flex: 0 0 34px;
        width: 34px;
        height: 34px;
        border-radius: 9px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-slide="21"] .ev-item.e1 .ev-icon { background: var(--blue-soft); color: var(--blue); }
      [data-slide="21"] .ev-item.e2 .ev-icon { background: var(--cyan-soft); color: var(--cyan); }
      [data-slide="21"] .ev-item.e3 .ev-icon { background: var(--amber-soft); color: var(--amber); }
      [data-slide="21"] .ev-item.e4 .ev-icon { background: #E8ECF7; color: var(--navy); }
      [data-slide="21"] .ev-icon svg { width: 21px; height: 21px; display: block; }
      [data-slide="21"] .ev-name {
        font-family: var(--sans);
        font-size: 19.5px;
        font-weight: 700;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="21"] .ev-desc {
        font-size: 13.5px;
        line-height: 1.5;
        color: #42506B;
      }
      [data-slide="21"] .ev-desc b { color: var(--ink); font-weight: 600; }
      [data-slide="21"] .ev-ask {
        margin-top: 9px;
        padding: 7px 10px;
        border-radius: 8px;
        background: #FFFFFF;
        border: 1px solid var(--line);
        font-size: 12.5px;
        line-height: 1.38;
        color: #2E3C58;
      }
      [data-slide="21"] .ev-ask b { color: var(--blue); font-weight: 700; }
      [data-slide="21"] .ev-limit {
        margin-top: auto;
        padding-top: 7px;
        font-size: 11.5px;
        line-height: 1.35;
        color: #7A8497;
        border-top: 1px dashed #DCE2EE;
      }
      [data-slide="21"] .ev-limit b { color: #5B6578; font-weight: 600; }

      /* ---------- bottom defensive principle ---------- */
      [data-slide="21"] .principle {
        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 14px 20px;
        border-radius: 16px;
        background: linear-gradient(90deg, #EEF5FF 0%, #F4F8FF 100%);
        border: 1px solid #C9DDFB;
      }
      [data-slide="21"] .pr-mark {
        flex: 0 0 auto;
        width: 42px;
        height: 42px;
        border-radius: 12px;
        background: var(--blue);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-slide="21"] .pr-mark svg { width: 25px; height: 25px; display: block; }
      [data-slide="21"] .pr-text {
        flex: 1 1 auto;
        font-family: var(--sans);
        font-size: 20px;
        font-weight: 700;
        line-height: 1.25;
        color: var(--ink);
      }
      [data-slide="21"] .pr-text em { font-style: normal; color: var(--red); }
      [data-slide="21"] .pr-note {
        flex: 0 0 auto;
        max-width: 360px;
        padding-left: 16px;
        border-left: 1px solid #C9DDFB;
        font-size: 12.5px;
        line-height: 1.42;
        color: #4A5B78;
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 我们的判断 · 安全审查</div>
          <h1 class="slide-title">序列相似度<span class="hl-red">不足以判断功能</span>：安全审查还需要哪些证据</h1>
          <div class="premise">
            <b>论文事实：</b>AI 能生成序列相似度低、三维结构陌生但仍有功能的蛋白。同源性比对只能给出“像不像已知序列”的线索，不能单独回答“有没有功能、是否危险”。
          </div>
        </div>

        <div class="content">
          <div class="sim-card" data-anim="rise" style="--d:.06s">
            <div class="sec-head">
              <span class="bar"></span>
              <div class="sec-title">相似度不是功能判决</div>
            </div>

            <div class="sim-visual">
              <svg viewBox="0 0 340 132" role="img" aria-label="序列相似度与功能判断关系示意">
                <defs>
                  <linearGradient id="s21-sim" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#0B6AE9"/>
                    <stop offset="1" stop-color="#3E8FF5"/>
                  </linearGradient>
                </defs>
                <rect x="8" y="10" width="324" height="112" rx="12" fill="#FFFFFF" stroke="#D8DEEA"/>
                <rect x="26" y="28" width="122" height="40" rx="9" fill="#EAF8FA" stroke="#0E8F9C"/>
                <text x="87" y="53" text-anchor="middle" font-size="14" font-weight="700" fill="#0E8F9C">相似度比对</text>
                <text x="87" y="88" text-anchor="middle" font-size="11.5" fill="#5E687C">已知序列黑名单 / 同源库</text>
                <path d="M 158 48 H 192" stroke="#A9B4C9" stroke-width="2.5" marker-end="url(#s21-arrow)"/>
                <marker id="s21-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#A9B4C9"/>
                </marker>
                <rect x="202" y="28" width="116" height="40" rx="9" fill="#FDF2F0" stroke="#E7B6AE"/>
                <text x="260" y="53" text-anchor="middle" font-size="14" font-weight="700" fill="#BC3325">功能 ≠ 相似</text>
                <text x="259" y="88" text-anchor="middle" font-size="11.5" fill="#5E687C">还有结构、活性与上下文</text>
                <rect x="26" y="98" width="292" height="12" rx="6" fill="#EEF2F8"/>
                <rect x="26" y="98" width="76" height="12" rx="6" fill="url(#s21-sim)"/>
                <text x="326" y="108" text-anchor="end" font-size="10.5" fill="#7A8497">一个分数，不是全部证据</text>
              </svg>
            </div>

            <div class="sim-rows">
              <div class="sim-row high">
                <div class="sr-q">相似度高，能说明什么？</div>
                <div class="sr-a">提示可能来自已知家族或具有相似机制；<b>仍不能证明具体功能、活性强弱或实际风险</b>。</div>
              </div>
              <div class="sim-row low">
                <div class="sr-q">相似度低，能排除什么？</div>
                <div class="sr-a"><b>不能排除新功能或危险功能。</b>论文里的功能蛋白已经出现序列新颖、结构陌生的例子。</div>
              </div>
            </div>

            <div class="sim-foot">依据：论文中 EvoAcr1/2 等候选序列新颖、无显著序列同一性 / 强结构匹配，但活细菌实验仍显示功能。</div>
          </div>

          <div class="evidence-card" data-anim="rise" style="--d:.14s">
            <div class="sec-head">
              <span class="bar"></span>
              <div class="sec-title">审查还需要哪些证据</div>
            </div>

            <div class="ev-grid">
              <div class="ev-item e1">
                <div class="ev-top">
                  <div class="ev-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M9 3h6M10 3v6l-5 8a3 3 0 0 0 2.5 4.5h9A3 3 0 0 0 19 17l-5-8V3"/>
                      <path d="M7.5 15h9"/>
                    </svg>
                  </div>
                  <div class="ev-name">功能实验证据</div>
                </div>
                <div class="ev-desc">在受控条件下测<b>活性或表型</b>，直接观察序列是否真的产生某种功能。</div>
                <div class="ev-ask"><b>回答：</b>它到底有没有这套功能？</div>
                <div class="ev-limit"><b>局限：</b>慢、贵、通量有限，不能覆盖海量候选。</div>
              </div>

              <div class="ev-item e2">
                <div class="ev-top">
                  <div class="ev-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4 7c3-3 5 3 8 0s5 3 8 0M4 12c3-3 5 3 8 0s5 3 8 0M4 17c3-3 5 3 8 0s5 3 8 0"/>
                    </svg>
                  </div>
                  <div class="ev-name">结构 / 基序证据</div>
                </div>
                <div class="ev-desc">实验结构、结构预测、<b>保守位点与结构域</b>，用来判断可能的作用机制。</div>
                <div class="ev-ask"><b>回答：</b>它可能怎么起作用？</div>
                <div class="ev-limit"><b>局限：</b>预测不等于功能；陌生结构更难判断。</div>
              </div>

              <div class="ev-item e3">
                <div class="ev-top">
                  <div class="ev-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/>
                      <circle cx="12" cy="18" r="2.5"/>
                      <path d="M8 7.5l2.8 8M16 7.5l-2.8 8M8.5 6h7"/>
                    </svg>
                  </div>
                  <div class="ev-name">来源与上下文证据</div>
                </div>
                <div class="ev-desc">序列<b>来源、生成记录、邻近基因与已知功能注释</b>，以及数据是否做过筛除。</div>
                <div class="ev-ask"><b>回答：</b>它从哪来、上下文是否可信？</div>
                <div class="ev-limit"><b>局限：</b>上下文只是提示，不能替代功能验证。</div>
              </div>

              <div class="ev-item e4">
                <div class="ev-top">
                  <div class="ev-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M12 3l8 3v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3z"/>
                      <path d="M9 12l2.2 2.2 4-4.2"/>
                    </svg>
                  </div>
                  <div class="ev-name">专家与用途审查</div>
                </div>
                <div class="ev-desc">领域专家独立复核、<b>使用场景与风险分级</b>，对未知功能序列采取审慎默认。</div>
                <div class="ev-ask"><b>回答：</b>谁在什么场景下使用它？</div>
                <div class="ev-limit"><b>局限：</b>需要标准与责任机制，不能靠单一自动分数。</div>
              </div>
            </div>
          </div>

          <div class="principle" data-anim="rise" style="--d:.24s">
            <div class="pr-mark">
              <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 3l9 3.5v7.2c0 5.8-3.8 9.8-9 11.8-5.2-2-9-6-9-11.8V6.5L14 3z"/>
                <path d="M9.5 14l3 3 6-6.5"/>
              </svg>
            </div>
            <div class="pr-text">审查原则：<em>“比对没命中”不等于安全</em>；结论应来自多类证据交叉，而不是单一相似度分数。</div>
            <div class="pr-note">这是防御性审查视角：把未知功能序列当作需要更多证据的对象，而不是直接放行或直接定罪。</div>
          </div>
        </div>
      </div>
    `
  });
})();
