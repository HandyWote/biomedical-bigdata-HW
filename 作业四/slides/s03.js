/* ============================================================
   Slide 03 · 论文假设：邻近基因就是功能提示
   ============================================================ */
DECK.define({
  id: 3,
  section: 'PART 01 · 论文假设',
  title: '细菌的基因像流水线紧挨着排：邻居 DNA 就是功能提示',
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
      font-family: var(--serif);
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
      flex: 0 0 284px;
      min-height: 0;
      display: grid;
      grid-template-columns: 1.12fr 1fr;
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
      font-family: var(--serif);
      font-weight: 700;
      font-size: 25px;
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
      padding: 12px 12px;
      border-radius: 12px;
      background: #F8FAFD;
      border: 1.5px solid var(--line);
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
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
    [data-slide="3"] .ex-list {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    [data-slide="3"] .ex-row {
      flex: 1 1 0;
      min-height: 0;
      padding: 10px 14px;
      border-radius: 12px;
      background: #F8FAFD;
      border: 1px solid var(--line);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    [data-slide="3"] .ex-row .left {
      flex: 0 0 122px;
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
      line-height: 1.35;
      color: var(--gray-2);
    }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · 论文假设</div>
        <h1 class="slide-title">细菌的基因像流水线紧挨着排：<span class="hl-green">邻居 DNA 就是功能提示</span></h1>
        <div class="premise">
          论文假设：功能相关的基因在细菌基因组里常相邻排列——给一段已知功能的基因当下文，模型续写出的邻居更可能和它配套干活。
        </div>
      </div>

      <div class="content">
        <div class="card operon-card">
          <div class="op-head">
            <div class="op-title">操纵子式排布：<b>同一套活的基因，常紧挨着排成流水线</b></div>
            <div class="op-tags">
              <span class="pill pill-blue">guilt by association</span>
              <span class="pill pill-green">semantic design</span>
            </div>
          </div>

          <svg class="operon-svg" viewBox="0 0 1620 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="细菌基因簇与上下文提示示意">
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
            <line x1="70" y1="188" x2="1550" y2="188" stroke="#C7D2E4" stroke-width="8" stroke-linecap="round"/>
            <text x="70" y="238" font-size="15" fill="#8A93A6">细菌基因组 DNA · 一段连续的碱基序列</text>

            <!-- bracket over gene1 + gene2 -->
            <path d="M110 96 L110 78 L600 78 L600 96" fill="none" stroke="#0B6AE9" stroke-width="2.5" stroke-dasharray="7 6"/>
            <rect x="248" y="56" width="214" height="34" rx="17" fill="#EAF1FE" stroke="#C9DBFC"/>
            <text x="355" y="79" text-anchor="middle" font-size="17" font-weight="600" fill="#0B6AE9">相邻的功能基因 = 上下文</text>

            <!-- gene 1: known upstream -->
            <rect x="110" y="120" width="220" height="104" rx="14" fill="url(#s3-g1)" stroke="#0B6AE9" stroke-width="2.5"/>
            <text x="220" y="160" text-anchor="middle" font-size="22" font-weight="700" fill="#0F1A38">已知功能基因</text>
            <text x="220" y="188" text-anchor="middle" font-size="15" fill="#35415C">上游 · 人类已研究明白</text>
            <text x="220" y="210" text-anchor="middle" font-size="13" fill="#0B6AE9" font-weight="600">当作“题干”输入模型</text>

            <!-- hint arrow -->
            <path d="M346 172 L424 172" fill="none" stroke="#0B6AE9" stroke-width="4" marker-end="url(#s3-arrow)"/>
            <rect x="332" y="212" width="128" height="30" rx="15" fill="#0B6AE9"/>
            <text x="396" y="233" text-anchor="middle" font-size="14" font-weight="600" fill="#FFFFFF">上下文提示</text>

            <!-- gene 2: target -->
            <rect x="446" y="108" width="244" height="128" rx="16" fill="url(#s3-g2)" stroke="#0E8F62" stroke-width="3.5"/>
            <rect x="456" y="118" width="224" height="108" rx="11" fill="none" stroke="#0E8F62" stroke-width="1.5" stroke-dasharray="5 5" opacity=".55"/>
            <text x="568" y="153" text-anchor="middle" font-size="23" font-weight="700" fill="#0E8F62">紧邻的下一个基因</text>
            <text x="568" y="182" text-anchor="middle" font-size="15" fill="#2B5B47">功能配套 · 顺路续写目标</text>
            <text x="568" y="207" text-anchor="middle" font-size="13" fill="#0E8F62" font-weight="600">问 Evo 1.5：接下来写什么？</text>

            <!-- gene 3 -->
            <rect x="726" y="138" width="180" height="84" rx="12" fill="#F1F4F9" stroke="#C7D2E4" stroke-width="2"/>
            <text x="816" y="174" text-anchor="middle" font-size="18" font-weight="600" fill="#7C879B">下游基因</text>
            <text x="816" y="198" text-anchor="middle" font-size="13" fill="#9AA3B5">同一套代谢/防御流水线</text>

            <!-- gene 4 -->
            <rect x="942" y="138" width="200" height="84" rx="12" fill="#F1F4F9" stroke="#C7D2E4" stroke-width="2"/>
            <text x="1042" y="174" text-anchor="middle" font-size="18" font-weight="600" fill="#7C879B">再下一个基因</text>
            <text x="1042" y="198" text-anchor="middle" font-size="13" fill="#9AA3B5">紧挨着，功能继续配套</text>

            <!-- gene 5 -->
            <rect x="1178" y="138" width="170" height="84" rx="12" fill="#F1F4F9" stroke="#C7D2E4" stroke-width="2"/>
            <text x="1263" y="174" text-anchor="middle" font-size="18" font-weight="600" fill="#7C879B">末端基因</text>
            <text x="1263" y="198" text-anchor="middle" font-size="13" fill="#9AA3B5">操纵子边界</text>

            <!-- continuation arrow -->
            <path d="M1382 180 L1490 180" fill="none" stroke="#8A93A6" stroke-width="2.5" stroke-dasharray="6 6" marker-end="url(#s3-arrow)"/>
            <text x="1438" y="160" text-anchor="middle" font-size="14" fill="#8A93A6">基因组继续</text>

            <!-- bottom labels under genes -->
            <text x="220" y="272" text-anchor="middle" font-size="14" fill="#5E687C">已知 DNA 片段</text>
            <text x="568" y="272" text-anchor="middle" font-size="14" fill="#0E8F62" font-weight="600">Evo 1.5 续写出新基因</text>
          </svg>

          <div class="op-foot">
            <span><b>逻辑：</b>同一个“活”的基因往往和邻居功能相关——前一个造毒药，紧挨着的下一个往往就是解药；所以邻居序列能当作功能提示。</span>
            <span class="src">依据：论文第 1 部分 · 新基因制造流程</span>
          </div>
        </div>

        <div class="lower">
          <div class="card mech-card">
            <div class="card-kicker">Hypothesis · 机制</div>
            <div class="mech-title">上下文如何缩小生成范围</div>
            <div class="mech-steps">
              <div class="ms">
                <div class="mt">已知功能基因</div>
                <div class="md">一段研究明白的 DNA，作为题干</div>
              </div>
              <div class="marr">→</div>
              <div class="ms">
                <div class="mt">作为上下文输入</div>
                <div class="md">让模型看到“前一个基因在干什么”</div>
              </div>
              <div class="marr">→</div>
              <div class="ms hi">
                <div class="mt">续写配套邻居</div>
                <div class="md">更可能写出功能相关的全新基因</div>
              </div>
            </div>
          </div>

          <div class="card ex-card">
            <div class="card-kicker">论文里的两个典型例子</div>
            <div class="ex-list">
              <div class="ex-row">
                <div class="left">毒素-抗毒素系统</div>
                <div class="pair">
                  <span class="g hot">毒素 EvoRelE1</span>
                  <span class="ar">→</span>
                  <span class="g">紧邻抗毒素 EvoAT</span>
                </div>
              </div>
              <div class="ex-row">
                <div class="left">抗 CRISPR 系统</div>
                <div class="pair">
                  <span class="g hot">Cas9 抑制蛋白邻近基因</span>
                  <span class="ar">→</span>
                  <span class="g">抗 CRISPR 候选</span>
                </div>
              </div>
            </div>
            <div class="ex-note">论文把这种“借邻居功能写下一段”的方法称为 semantic design；它成立的前提是细菌基因组里功能相关基因确实常相邻。</div>
          </div>
        </div>
      </div>
    </div>
  `
});
