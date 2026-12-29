/* ============================================================
   Slide 03 · 论文假设：细菌里功能相关基因常相邻
   ============================================================ */
DECK.define({
  id: 3,
  section: 'PART 01 · 论文假设',
  title: '论文假设：细菌里功能相关的基因常相邻排列',
  steps: 0,
  css: `
    [data-slide="3"] .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    [data-slide="3"] .operon-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 18px 24px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="3"] .op-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    [data-slide="3"] .op-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 25px;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="3"] .op-title b { color: var(--green); }
    [data-slide="3"] .op-tags {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 0 0 auto;
    }
    [data-slide="3"] .operon-svg {
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      display: block;
    }
    [data-slide="3"] .operon-svg text {
      font-family: var(--sans);
    }
    [data-slide="3"] .operon-svg .gene-box {
      transform-box: fill-box;
      transform-origin: center;
    }
    [data-slide="3"] .op-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--soft);
      border: 1px solid var(--line);
      font-size: 14.5px;
      line-height: 1.35;
      color: #35415C;
    }
    [data-slide="3"] .op-foot b { color: var(--ink); font-weight: 600; }
    [data-slide="3"] .op-foot .src { font-size: 12px; color: var(--gray-2); white-space: nowrap; }

    [data-slide="3"] .lower {
      flex: 0 0 258px;
      min-height: 0;
      display: grid;
      grid-template-columns: 1.16fr 1fr;
      gap: 16px;
    }
    [data-slide="3"] .mech-card {
      padding: 18px 22px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      overflow: hidden;
    }
    [data-slide="3"] .card-kicker {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 12.5px;
      font-weight: 700;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--blue);
    }
    [data-slide="3"] .card-kicker::before {
      content: '';
      width: 20px;
      height: 3px;
      border-radius: 2px;
      background: var(--blue);
    }
    [data-slide="3"] .mech-title {
      font-family: var(--sans);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.18;
      color: var(--ink);
    }
    [data-slide="3"] .mech-steps {
      flex: 1 1 auto;
      display: grid;
      grid-template-columns: 1fr 34px 1fr 34px 1fr;
      align-items: center;
      gap: 0;
    }
    [data-slide="3"] .ms {
      height: 100%;
      padding: 10px 12px;
      border-radius: 12px;
      background: #F8FAFD;
      border: 1.5px solid var(--line);
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
    }
    [data-slide="3"] .ms.hi {
      background: var(--green-soft);
      border-color: #BFE3D1;
    }
    [data-slide="3"] .ms .mt {
      font-size: 15px;
      font-weight: 700;
      line-height: 1.25;
      color: var(--ink);
    }
    [data-slide="3"] .ms.hi .mt { color: var(--green); }
    [data-slide="3"] .ms .md {
      font-size: 12.5px;
      line-height: 1.35;
      color: var(--gray);
    }
    [data-slide="3"] .marr {
      text-align: center;
      font-size: 20px;
      font-weight: 700;
      color: var(--blue);
    }
    [data-slide="3"] .ex-card {
      padding: 18px 22px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="3"] .ex-row {
      padding: 12px 14px;
      border-radius: 12px;
      background: #F8FAFD;
      border: 1px solid var(--line);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    [data-slide="3"] .ex-row .left {
      flex: 0 0 108px;
      font-size: 13px;
      font-weight: 700;
      color: var(--blue);
      line-height: 1.25;
    }
    [data-slide="3"] .ex-row .pair {
      flex: 1 1 auto;
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      font-size: 13.5px;
      color: #35415C;
    }
    [data-slide="3"] .ex-row .g {
      padding: 5px 9px;
      border-radius: 7px;
      background: #fff;
      border: 1px solid var(--line);
      font-weight: 600;
      color: var(--ink);
      white-space: nowrap;
    }
    [data-slide="3"] .ex-row .g.hot {
      background: var(--green-soft);
      border-color: #BFE3D1;
      color: var(--green);
    }
    [data-slide="3"] .ex-row .ar { color: var(--gray-2); font-weight: 700; }
    [data-slide="3"] .ex-note {
      font-size: 12.5px;
      line-height: 1.4;
      color: var(--gray-2);
    }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · 论文假设</div>
        <h1 class="slide-title">论文假设：细菌里<span class="hl-green">功能相关的基因常相邻排列</span></h1>
        <div class="premise">
          出发点：同一套功能流水线的基因，在细菌基因组里常紧挨着排；因此邻居 DNA 可以作为功能的提示。
        </div>
      </div>

      <div class="content">
        <div class="card operon-card">
          <div class="op-head">
            <div class="op-title">假设的起点：<b>功能相关的基因，常像流水线一样紧挨着排</b></div>
            <div class="op-tags">
              <span class="pill pill-blue">假设 · Hypothesis</span>
              <span class="pill pill-green">邻居 = 功能线索</span>
            </div>
          </div>

          <svg class="operon-svg" viewBox="0 0 1620 286" preserveAspectRatio="xMidYMid meet" role="img" aria-label="细菌基因簇相邻排列的假设示意">
            <defs>
              <linearGradient id="s3-g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#EAF1FE"/>
                <stop offset="1" stop-color="#D9E7FF"/>
              </linearGradient>
              <linearGradient id="s3-g2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#E6F5EE"/>
                <stop offset="1" stop-color="#CDEEDD"/>
              </linearGradient>
              <marker id="s3-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="#0B6AE9"/>
              </marker>
              <marker id="s3-arrow-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="#0E8F62"/>
              </marker>
            </defs>

            <!-- backbone -->
            <line x1="70" y1="176" x2="1550" y2="176" stroke="#C7D2E4" stroke-width="8" stroke-linecap="round"/>
            <text x="70" y="228" font-size="15" fill="#8A93A6">细菌基因组 DNA · 一段连续的碱基序列</text>

            <!-- bracket over gene1 + gene2 -->
            <path d="M110 86 L110 68 L600 68 L600 86" fill="none" stroke="#0B6AE9" stroke-width="2.5" stroke-dasharray="7 6" data-anim="fade" style="--d:.15s"/>
            <rect x="230" y="46" width="250" height="34" rx="17" fill="#EAF1FE" stroke="#C9DBFC" data-anim="pop" style="--d:.22s"/>
            <text x="355" y="69" text-anchor="middle" font-size="17" font-weight="600" fill="#0B6AE9">相邻的两个基因 = 上下文</text>

            <!-- gene 1: known upstream -->
            <g class="gene-box" data-anim="rise" style="--d:.05s">
              <rect x="110" y="108" width="220" height="104" rx="14" fill="url(#s3-g1)" stroke="#0B6AE9" stroke-width="2.5"/>
              <text x="220" y="148" text-anchor="middle" font-size="22" font-weight="700" fill="#0F1A38">已知功能基因</text>
              <text x="220" y="176" text-anchor="middle" font-size="15" fill="#35415C">人类已经研究明白</text>
              <text x="220" y="198" text-anchor="middle" font-size="13" fill="#0B6AE9" font-weight="600">作为续写的开头</text>
            </g>

            <!-- hint arrow -->
            <path d="M346 160 L424 160" fill="none" stroke="#0B6AE9" stroke-width="4" marker-end="url(#s3-arrow)" data-anim="draw" pathLength="1" style="--d:.30s"/>
            <rect x="302" y="200" width="132" height="30" rx="15" fill="#0B6AE9" data-anim="pop" style="--d:.36s"/>
            <text x="368" y="221" text-anchor="middle" font-size="14" font-weight="600" fill="#FFFFFF">邻居上下文</text>

            <!-- gene 2: hypothesis target -->
            <g class="gene-box" data-anim="rise" style="--d:.14s">
              <rect x="446" y="96" width="244" height="128" rx="16" fill="url(#s3-g2)" stroke="#0E8F62" stroke-width="3.5"/>
              <rect x="456" y="106" width="224" height="108" rx="11" fill="none" stroke="#0E8F62" stroke-width="1.5" stroke-dasharray="5 5" opacity=".55"/>
              <text x="568" y="141" text-anchor="middle" font-size="23" font-weight="700" fill="#0E8F62">紧邻的下一个基因</text>
              <text x="568" y="170" text-anchor="middle" font-size="15" fill="#2B5B47">假设：与它功能配套</text>
              <text x="568" y="195" text-anchor="middle" font-size="13" fill="#0E8F62" font-weight="600">所以邻居序列能提供提示</text>
            </g>

            <!-- gene 3 -->
            <g class="gene-box" data-anim="rise" style="--d:.22s">
              <rect x="726" y="126" width="180" height="84" rx="12" fill="#F1F4F9" stroke="#C7D2E4" stroke-width="2"/>
              <text x="816" y="162" text-anchor="middle" font-size="18" font-weight="600" fill="#7C879B">后续基因</text>
              <text x="816" y="186" text-anchor="middle" font-size="13" fill="#9AA3B5">同一套功能流水线</text>
            </g>

            <!-- gene 4 -->
            <g class="gene-box" data-anim="rise" style="--d:.28s">
              <rect x="942" y="126" width="200" height="84" rx="12" fill="#F1F4F9" stroke="#C7D2E4" stroke-width="2"/>
              <text x="1042" y="162" text-anchor="middle" font-size="18" font-weight="600" fill="#7C879B">再下一个基因</text>
              <text x="1042" y="186" text-anchor="middle" font-size="13" fill="#9AA3B5">紧挨着，功能继续配套</text>
            </g>

            <!-- gene 5 -->
            <g class="gene-box" data-anim="rise" style="--d:.34s">
              <rect x="1178" y="126" width="170" height="84" rx="12" fill="#F1F4F9" stroke="#C7D2E4" stroke-width="2"/>
              <text x="1263" y="162" text-anchor="middle" font-size="18" font-weight="600" fill="#7C879B">末端基因</text>
              <text x="1263" y="186" text-anchor="middle" font-size="13" fill="#9AA3B5">操纵子边界</text>
            </g>

            <!-- continuation arrow -->
            <path d="M1382 168 L1500 168" fill="none" stroke="#8A93A6" stroke-width="2.5" stroke-dasharray="6 6" marker-end="url(#s3-arrow)" data-anim="fade" style="--d:.40s"/>
            <text x="1441" y="148" text-anchor="middle" font-size="14" fill="#8A93A6">基因组继续</text>

            <!-- bottom labels under genes -->
            <text x="220" y="258" text-anchor="middle" font-size="14" fill="#5E687C">已知 DNA 片段</text>
            <text x="568" y="258" text-anchor="middle" font-size="14" fill="#0E8F62" font-weight="600">假设：邻居与它功能相关</text>
          </svg>

          <div class="op-foot">
            <span><b>假设：</b>同一个“活”的基因往往和邻居功能相关——前一个造毒药，紧挨着的下一个往往就是解药。</span>
            <span class="src">依据：论文第 1 部分 · 论文出发点</span>
          </div>
        </div>

        <div class="lower">
          <div class="card mech-card">
            <div class="card-kicker">Hypothesis · 假设链条</div>
            <div class="mech-title">从生物学规律到论文假设</div>
            <div class="mech-steps">
              <div class="ms">
                <div class="mt">基因组很紧凑</div>
                <div class="md">细菌基因组里编码基因占比高</div>
              </div>
              <div class="marr">→</div>
              <div class="ms">
                <div class="mt">功能基因常相邻</div>
                <div class="md">同一套流水线的基因喜欢排在一起</div>
              </div>
              <div class="marr">→</div>
              <div class="ms hi">
                <div class="mt">邻居就是线索</div>
                <div class="md">知道一个基因，就可能推断紧邻基因的功能</div>
              </div>
            </div>
          </div>

          <div class="card ex-card">
            <div class="card-kicker">Hypothesis · 直观例子</div>
            <div class="ex-row">
              <div class="left">同一套系统</div>
              <div class="pair">
                <span class="g hot">造毒药的基因</span>
                <span class="ar">→</span>
                <span class="g">紧邻造解药的基因</span>
              </div>
            </div>
            <div class="ex-note">这只是论文的生物学假设：功能相关的基因在细菌基因组里常相邻。下一页起才进入任务路线与实验。</div>
          </div>
        </div>
      </div>
    </div>
  `
});
