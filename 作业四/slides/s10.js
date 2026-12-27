/* ============================================================
   Slide 10 · 拆解 1【先泼冷水】不是真的懂生物学，只是条件剪枝
   ============================================================ */
DECK.define({
  id: 10,
  section: 'PART 02 · 拆解 1 / 8',
  title: '先泼冷水：不是真的懂生物学，只是条件剪枝',
  steps: 0,
  css: `
    [data-slide="10"] .slide-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 24px;
    }
    [data-slide="10"] .head-main {
      flex: 1 1 auto;
      min-width: 0;
    }
    [data-slide="10"] .topic-chip {
      flex: 0 0 auto;
      width: 246px;
      padding: 14px 16px 13px;
      border-radius: 14px;
      background: #EAF1FE;
      border: 1.5px solid #B9D3FB;
      border-left: 5px solid var(--blue);
      box-shadow: var(--shadow-sm);
    }
    [data-slide="10"] .chip-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    [data-slide="10"] .chip-badge {
      display: inline-flex;
      align-items: center;
      padding: 5px 10px;
      border-radius: 999px;
      background: var(--blue);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: .02em;
      line-height: 1;
      white-space: nowrap;
    }
    [data-slide="10"] .chip-ico {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      background: #fff;
      border: 1px solid #B9D3FB;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--blue);
    }
    [data-slide="10"] .chip-ico svg { width: 22px; height: 22px; display: block; }
    [data-slide="10"] .chip-title {
      margin-top: 9px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 23px;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="10"] .chip-sub {
      margin-top: 4px;
      font-size: 12px;
      color: var(--gray);
      line-height: 1.35;
    }
    /* ---------- content grid ---------- */
    [data-slide="10"] .s09-grid {
      display: grid;
      grid-template-columns: 600px 1fr;
      gap: 24px;
      height: 100%;
    }
    [data-slide="10"] .left-col {
      display: flex;
      flex-direction: column;
      gap: 14px;
      height: 100%;
      min-height: 0;
    }
    [data-slide="10"] .vs-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      flex: 0 0 auto;
    }
    [data-slide="10"] .model-card {
      display: flex;
      flex-direction: column;
      min-height: 248px;
      padding: 18px 18px 16px;
      border-radius: 16px;
    }
    [data-slide="10"] .model-card.evo {
      background: linear-gradient(140deg, #0F1A38, #1B2B74);
      color: #fff;
      box-shadow: 0 14px 28px rgba(15, 26, 56, .24);
    }
    [data-slide="10"] .model-card.gpt {
      background: #F8F9FC;
      border: 1.5px solid var(--line);
      color: var(--ink);
    }
    [data-slide="10"] .mc-kicker {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: #9DB9FF;
    }
    [data-slide="10"] .model-card.gpt .mc-kicker { color: var(--gray-2); }
    [data-slide="10"] .mc-name {
      margin-top: 6px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 30px;
      line-height: 1.1;
      letter-spacing: .01em;
    }
    [data-slide="10"] .mc-sub {
      margin-top: 4px;
      font-size: 13px;
      color: #9DB9FF;
      letter-spacing: .04em;
      font-weight: 400;
    }
    [data-slide="10"] .model-card.gpt .mc-sub { color: var(--gray); }
    [data-slide="10"] .mc-desc {
      margin-top: 12px;
      font-size: 15px;
      line-height: 1.45;
      color: #C7D2E8;
    }
    [data-slide="10"] .model-card.gpt .mc-desc { color: #35415C; }
    [data-slide="10"] .mc-sample {
      margin-top: auto;
      padding: 9px 11px;
      border-radius: 9px;
      background: rgba(0, 0, 0, .28);
      border: 1px solid rgba(255, 255, 255, .12);
      font-family: 'DejaVu Sans Mono', 'Consolas', monospace;
      font-size: 13px;
      line-height: 1.45;
      color: #F7CE8C;
      white-space: nowrap;
      overflow: hidden;
    }
    [data-slide="10"] .model-card.gpt .mc-sample {
      background: #fff;
      border-color: var(--line);
      color: var(--red);
    }
    [data-slide="10"] .mc-sample span {
      display: block;
      margin-top: 3px;
      font-family: var(--sans);
      font-size: 12px;
      color: #A9B9D8;
      letter-spacing: .02em;
    }
    [data-slide="10"] .model-card.gpt .mc-sample span { color: var(--gray); }
    [data-slide="10"] .same-strip {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 13px 16px;
      border-radius: 14px;
      background: var(--blue-soft);
      border: 1px solid var(--blue-line);
    }
    [data-slide="10"] .same-strip .eq {
      flex: 0 0 auto;
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: var(--blue);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 24px;
      line-height: 1;
    }
    [data-slide="10"] .same-strip .t {
      font-size: 18px;
      font-weight: 600;
      line-height: 1.35;
      color: var(--ink);
    }
    [data-slide="10"] .same-strip .d {
      font-size: 13px;
      color: var(--gray);
      font-weight: 400;
      margin-top: 2px;
    }
    [data-slide="10"] .cold-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 18px 20px 16px;
      border-radius: 16px;
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
    }
    [data-slide="10"] .cold-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 22px;
      color: var(--ink);
      line-height: 1.2;
    }
    [data-slide="10"] .cold-title .pill { font-family: var(--sans); }
    [data-slide="10"] .cold-list {
      margin: 16px 0 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    [data-slide="10"] .cold-list li {
      position: relative;
      padding-left: 22px;
      font-size: 17px;
      line-height: 1.55;
      color: #35415C;
    }
    [data-slide="10"] .cold-list li::before {
      content: '';
      position: absolute;
      left: 2px;
      top: 10px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--blue);
    }
    [data-slide="10"] .cold-list b { font-weight: 600; color: var(--ink); }
    [data-slide="10"] .cold-flow {
      margin-top: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--soft);
      border: 1px solid var(--line);
    }
    [data-slide="10"] .cf-node {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 7px 11px;
      border-radius: 8px;
      background: #fff;
      border: 1px solid var(--line);
      font-size: 14px;
      font-weight: 600;
      color: var(--ink);
      white-space: nowrap;
    }
    [data-slide="10"] .cf-node.blue {
      background: var(--blue-soft);
      border-color: var(--blue-line);
      color: var(--blue);
    }
    [data-slide="10"] .cf-node.amber {
      background: var(--amber-soft);
      border-color: #EFD3A8;
      color: var(--amber);
    }
    [data-slide="10"] .cf-arrow {
      flex: 0 0 auto;
      font-size: 17px;
      font-weight: 600;
      color: var(--gray-2);
    }
    [data-slide="10"] .cold-foot {
      margin-top: 14px;
      padding-top: 10px;
      font-size: 13px;
      color: var(--gray);
      line-height: 1.4;
      border-top: 1px dashed var(--line);
    }
    [data-slide="10"] .cold-foot b { color: var(--blue); font-weight: 600; }
    /* ---------- right: sequence space pruning ---------- */
    [data-slide="10"] .universe-card {
      position: relative;
      height: 100%;
      min-height: 0;
      border-radius: 18px;
      background:
        radial-gradient(720px 420px at 52% 62%, rgba(11, 106, 233, .08), transparent 70%),
        linear-gradient(165deg, #F8FAFF 0%, #EEF3FC 100%);
      border: 1px solid var(--line);
      overflow: hidden;
    }
    [data-slide="10"] .universe-card svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    [data-slide="10"] .u-k { font-family: var(--sans); font-size: 15px; font-weight: 600; fill: var(--gray); letter-spacing: .04em; }
    [data-slide="10"] .u-big { font-family: var(--serif); font-size: 50px; font-weight: 700; fill: var(--ink); letter-spacing: -.01em; }
    [data-slide="10"] .u-big .sup { font-family: 'Inter', sans-serif; font-size: 22px; font-weight: 700; fill: var(--blue); }
    [data-slide="10"] .u-big .unit { font-family: var(--sans); font-size: 19px; font-weight: 400; fill: var(--gray); }
    [data-slide="10"] .u-red { font-family: var(--sans); font-size: 19px; font-weight: 600; fill: var(--red); }
    [data-slide="10"] .u-cap { font-family: var(--sans); font-size: 14px; fill: var(--gray); }
    [data-slide="10"] .u-source-t { font-family: var(--sans); font-size: 19px; font-weight: 600; fill: #fff; }
    [data-slide="10"] .u-source-s { font-family: var(--sans); font-size: 12px; fill: #9DB9FF; letter-spacing: .04em; }
    [data-slide="10"] .u-target-t { font-family: var(--sans); font-size: 23px; font-weight: 700; fill: #fff; letter-spacing: .04em; }
    [data-slide="10"] .u-target-s { font-family: var(--sans); font-size: 16px; fill: #35415C; font-weight: 400; }
    [data-slide="10"] .u-anno { font-family: var(--sans); font-size: 15px; font-weight: 600; fill: var(--amber); }
    [data-slide="10"] .shrink-ring {
      transform-box: fill-box;
      transform-origin: center;
    }
    [data-slide="10"] .slide.is-active .shrink-ring {
      animation: s10-shrink 1.15s cubic-bezier(.2, .8, .2, 1) both;
      animation-delay: .3s;
    }
    @keyframes s10-shrink {
      from { transform: scale(2.35); opacity: 0; }
      to   { transform: scale(1); opacity: .5; }
    }
    [data-slide="10"] .s09-legend {
      position: absolute;
      left: 22px;
      bottom: 18px;
      display: flex;
      align-items: center;
      gap: 18px;
      padding: 8px 14px;
      border-radius: 10px;
      background: rgba(255, 255, 255, .82);
      border: 1px solid var(--line);
      font-size: 13px;
      color: var(--gray);
      backdrop-filter: blur(2px);
    }
    [data-slide="10"] .s09-legend i {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-right: 6px;
      vertical-align: -1px;
    }
    [data-slide="10"] .s09-legend .g { background: #8A93A6; }
    [data-slide="10"] .s09-legend .k { background: #B86A05; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="head-main">
          <div class="eyebrow">PART 02 · 拆解 1 / 8 · 先泼冷水</div>
          <h1 class="slide-title">不是真懂生物学，只是用上文把瞎猜<strong class="hl">剪枝</strong></h1>
          <div class="premise">
            第 2 页说过它是个只会猜字母的毛坯模型 —— <b>那为什么喂一段“邻近基因”当开头，它就能写出有功能的蛋白？</b>不是它懂生化原理，而是<b>一次极强的条件剪枝</b>。
          </div>
        </div>
        <div class="topic-chip" data-shared-id="shared-topic-1">
          <div class="chip-top">
            <span class="chip-badge">01 · 先泼冷水</span>
            <span class="chip-ico">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="13" r="6"/><circle cx="12" cy="35" r="6"/>
                <path d="M17.2 17.2 L40 36 M17.2 30.8 L40 12"/>
              </svg>
            </span>
          </div>
          <div class="chip-title">条件剪枝</div>
          <div class="chip-sub">把 20<sup>100</sup> 的瞎猜空间切到极小一块</div>
        </div>
      </div>

      <div class="content">
        <div class="s09-grid">
          <!-- LEFT: model comparison -->
          <div class="left-col">
            <div class="vs-row">
              <div class="model-card evo" data-shared-id="shared-base-node">
                <div class="mc-kicker">PRETRAINED BASE · 7B · 1D DNA</div>
                <div class="mc-name">Evo 1.5</div>
                <div class="mc-sub">毛坯 Base 模型 · 2026</div>
                <div class="mc-desc">只做完“猜下一个 A/T/C/G”的预训练，没碰指令微调和 3D 结构。</div>
                <div class="mc-sample">
                  …ATCGAT<em>??</em>GCTA…
                  <span>常吐病句 / 乱码</span>
                </div>
              </div>
              <div class="model-card gpt" data-anim="rise" style="--d:.12s">
                <div class="mc-kicker">PRETRAINED BASE · TEXT</div>
                <div class="mc-name">GPT-3 Base</div>
                <div class="mc-sub">2020 年刚出炉的底座</div>
                <div class="mc-desc">同样的毛坯底座：只做文字接龙，听不懂人类想让它干什么。</div>
                <div class="mc-sample">
                  …the of and <em>??</em> it…
                  <span>常吐病句 / 乱码</span>
                </div>
              </div>
            </div>

            <div class="same-strip" data-anim="rise" style="--d:.22s">
              <span class="eq">=</span>
              <div>
                <div class="t">都只是“文字接龙”：看到前文，猜下一个字母 / 词</div>
                <div class="d">大致相当于 2020 年的 GPT-3 底座 —— 没学过指令，也没见过 3D 长相</div>
              </div>
            </div>

            <div class="cold-card" data-anim="rise" style="--d:.32s">
              <div class="cold-title">
                <span>那为什么接得出抗 CRISPR 蛋白？</span>
                <span class="pill pill-blue" style="margin-left:auto;">不是懂了生化原理</span>
              </div>
              <ul class="cold-list">
                <li>一个 100 个氨基酸的蛋白，排列组合有 <b>20<sup>100</sup></b> 种，盲猜中奖率几乎为零。</li>
                <li>喂一段已知功能的邻近基因当上文，等于靠统计规律把搜索空间<b>死死锁在“大概率配套”的极小一块</b>里抽样。</li>
                <li>本质是一次极强的<b>条件剪枝</b>：不是 AI 看懂了生物学，而是把中奖率强行拉高。</li>
              </ul>
              <div class="cold-flow" data-anim="fade" style="--d:.5s">
                <span class="cf-node">20<sup>100</sup> 种排列</span>
                <span class="cf-arrow">→</span>
                <span class="cf-node blue">用已知上文剪枝</span>
                <span class="cf-arrow">→</span>
                <span class="cf-node amber">极小候选区</span>
              </div>
              <div class="cold-foot">论文把方法叫“语义设计”，拆开看，<b>仍是条件概率 + 大规模抽样</b>。</div>
            </div>
          </div>

          <!-- RIGHT: sequence space pruning map -->
          <div class="universe-card">
            <svg viewBox="0 0 1100 690" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <linearGradient id="s10-beam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#0B6AE9" stop-opacity=".40"/>
                  <stop offset="1" stop-color="#0B6AE9" stop-opacity=".08"/>
                </linearGradient>
                <marker id="s10-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 Z" fill="#B86A05"/>
                </marker>
              </defs>

              <!-- stats -->
              <text x="34" y="52" class="u-k">全部可能序列</text>
              <text x="34" y="108" class="u-big">20<tspan class="sup" dy="-24">100</tspan><tspan class="unit" dy="24"> 种</tspan></text>
              <text x="34" y="146" class="u-red">盲猜中奖率 ≈ 0</text>

              <!-- beam from known context -->
              <path d="M 528 86 L 384 352 L 736 352 L 592 86 Z" fill="url(#s10-beam)" data-anim="fade" style="--d:.15s"/>
              <path d="M 528 86 L 384 352 M 592 86 L 736 352" fill="none" stroke="#0B6AE9" stroke-width="2" stroke-dasharray="7 7" opacity=".55" data-anim="draw" pathLength="1" style="--d:.25s"/>

              <!-- all possible sequences: gray random dots -->
              <g fill="#8A93A6" fill-opacity=".58" data-anim="fade" style="--d:.02s">
                <circle cx="365" cy="131" r="1.8"/><circle cx="588" cy="259" r="2"/><circle cx="87" cy="344" r="2.2"/><circle cx="65" cy="300" r="2"/><circle cx="471" cy="536" r="2.4"/><circle cx="156" cy="174" r="2.2"/><circle cx="684" cy="609" r="2.4"/><circle cx="631" cy="278" r="2"/><circle cx="1049" cy="68" r="2.8"/><circle cx="926" cy="214" r="2.8"/><circle cx="349" cy="530" r="2.8"/><circle cx="215" cy="389" r="2.4"/><circle cx="696" cy="263" r="2.2"/><circle cx="88" cy="164" r="1.8"/><circle cx="739" cy="297" r="2.2"/><circle cx="355" cy="391" r="1.8"/><circle cx="501" cy="220" r="2"/><circle cx="859" cy="459" r="2.4"/><circle cx="282" cy="385" r="1.8"/><circle cx="576" cy="565" r="2.2"/><circle cx="790" cy="213" r="1.8"/><circle cx="1053" cy="111" r="1.8"/><circle cx="464" cy="494" r="2.2"/><circle cx="185" cy="333" r="1.8"/><circle cx="67" cy="441" r="2.8"/><circle cx="827" cy="384" r="2"/><circle cx="944" cy="228" r="1.8"/><circle cx="755" cy="397" r="2.2"/><circle cx="634" cy="314" r="1.8"/><circle cx="906" cy="607" r="2.4"/><circle cx="523" cy="438" r="1.8"/><circle cx="90" cy="461" r="2.2"/><circle cx="704" cy="636" r="2.8"/><circle cx="887" cy="211" r="2.4"/><circle cx="430" cy="441" r="2.2"/><circle cx="50" cy="317" r="2.8"/><circle cx="88" cy="501" r="2"/><circle cx="162" cy="189" r="1.8"/><circle cx="436" cy="563" r="2.8"/><circle cx="110" cy="310" r="2"/><circle cx="602" cy="570" r="1.8"/><circle cx="885" cy="558" r="2"/><circle cx="318" cy="289" r="2.2"/><circle cx="402" cy="571" r="1.8"/><circle cx="1030" cy="131" r="2"/><circle cx="211" cy="179" r="2"/><circle cx="271" cy="331" r="2.2"/><circle cx="643" cy="198" r="2.2"/><circle cx="30" cy="291" r="2.8"/><circle cx="413" cy="380" r="2"/><circle cx="1025" cy="454" r="2.2"/><circle cx="566" cy="411" r="2.4"/><circle cx="969" cy="508" r="2.8"/><circle cx="942" cy="519" r="2"/><circle cx="437" cy="279" r="2.2"/><circle cx="135" cy="421" r="2.2"/><circle cx="132" cy="258" r="1.8"/><circle cx="53" cy="565" r="2.2"/><circle cx="670" cy="129" r="1.8"/><circle cx="290" cy="248" r="1.8"/><circle cx="408" cy="114" r="1.8"/><circle cx="916" cy="636" r="2.8"/><circle cx="514" cy="330" r="2.8"/><circle cx="385" cy="199" r="2"/><circle cx="895" cy="137" r="2.8"/><circle cx="50" cy="611" r="2.4"/><circle cx="579" cy="627" r="2.4"/><circle cx="931" cy="458" r="1.8"/><circle cx="300" cy="260" r="2.4"/><circle cx="201" cy="503" r="2.4"/><circle cx="584" cy="507" r="2.8"/><circle cx="371" cy="174" r="2.4"/><circle cx="876" cy="631" r="2.8"/><circle cx="920" cy="524" r="2.2"/><circle cx="884" cy="484" r="2"/><circle cx="264" cy="351" r="2"/><circle cx="55" cy="208" r="2.2"/><circle cx="298" cy="456" r="2"/><circle cx="1028" cy="308" r="2"/><circle cx="1008" cy="633" r="2.4"/><circle cx="1027" cy="259" r="2.2"/><circle cx="257" cy="176" r="1.8"/><circle cx="232" cy="163" r="2"/><circle cx="680" cy="580" r="1.8"/><circle cx="907" cy="328" r="1.8"/><circle cx="710" cy="520" r="2.2"/><circle cx="115" cy="436" r="2.4"/><circle cx="979" cy="509" r="2"/><circle cx="812" cy="327" r="1.8"/><circle cx="213" cy="513" r="1.8"/><circle cx="374" cy="520" r="2.4"/><circle cx="1044" cy="278" r="2.8"/><circle cx="447" cy="608" r="2.2"/><circle cx="786" cy="142" r="2.8"/><circle cx="974" cy="524" r="2"/><circle cx="179" cy="536" r="2.2"/><circle cx="1053" cy="434" r="1.8"/><circle cx="393" cy="369" r="2.4"/><circle cx="1043" cy="430" r="2"/><circle cx="578" cy="600" r="2"/><circle cx="481" cy="563" r="2.2"/><circle cx="892" cy="167" r="2.4"/><circle cx="290" cy="216" r="1.8"/><circle cx="278" cy="392" r="2.2"/><circle cx="298" cy="291" r="2.2"/><circle cx="163" cy="586" r="2.2"/><circle cx="397" cy="315" r="2.8"/><circle cx="637" cy="583" r="2.2"/><circle cx="467" cy="591" r="2"/><circle cx="552" cy="359" r="1.8"/><circle cx="487" cy="150" r="2.2"/><circle cx="30" cy="520" r="2"/><circle cx="207" cy="324" r="2.2"/><circle cx="786" cy="374" r="2"/><circle cx="368" cy="351" r="1.8"/><circle cx="608" cy="511" r="2.2"/><circle cx="137" cy="376" r="2.4"/><circle cx="286" cy="206" r="1.8"/><circle cx="835" cy="345" r="2.4"/><circle cx="615" cy="496" r="2.2"/><circle cx="982" cy="306" r="2.8"/><circle cx="668" cy="343" r="2"/><circle cx="563" cy="456" r="2"/><circle cx="500" cy="360" r="2.8"/><circle cx="527" cy="605" r="1.8"/><circle cx="759" cy="566" r="1.8"/><circle cx="1013" cy="196" r="2.2"/><circle cx="612" cy="606" r="1.8"/><circle cx="906" cy="122" r="2"/><circle cx="153" cy="305" r="2.4"/><circle cx="102" cy="184" r="2.8"/><circle cx="103" cy="442" r="1.8"/><circle cx="848" cy="578" r="2.4"/><circle cx="188" cy="470" r="1.8"/><circle cx="718" cy="126" r="2.2"/><circle cx="951" cy="621" r="2.2"/><circle cx="256" cy="612" r="2"/><circle cx="443" cy="332" r="1.8"/><circle cx="1063" cy="539" r="2.8"/><circle cx="195" cy="299" r="2.8"/><circle cx="566" cy="243" r="2"/><circle cx="231" cy="231" r="2.8"/><circle cx="783" cy="52" r="2.4"/><circle cx="607" cy="304" r="2.2"/><circle cx="45" cy="239" r="2.4"/><circle cx="680" cy="347" r="2"/><circle cx="93" cy="631" r="2.2"/><circle cx="852" cy="623" r="2.8"/><circle cx="136" cy="199" r="2"/>
              </g>

              <!-- shrinking dashed mask ring -->
              <circle class="shrink-ring" cx="560" cy="405" r="150" fill="none" stroke="#B86A05" stroke-width="2.5" stroke-dasharray="10 9"/>

              <!-- target: pruned, highlighted region -->
              <g data-anim="pop" style="--d:.42s">
                <circle cx="560" cy="405" r="112" fill="#FFF8EA" stroke="#B86A05" stroke-width="3"/>
                <circle cx="560" cy="405" r="97" fill="none" stroke="rgba(184,106,5,.35)" stroke-width="1.5" stroke-dasharray="4 6"/>
                <g fill="#B86A05" fill-opacity=".82">
                  <circle cx="510" cy="421" r="4"/><circle cx="599" cy="385" r="5"/><circle cx="505" cy="402" r="4"/><circle cx="579" cy="449" r="4.5"/><circle cx="509" cy="351" r="4"/><circle cx="584" cy="421" r="5"/><circle cx="624" cy="446" r="4"/><circle cx="559" cy="401" r="5"/><circle cx="650" cy="395" r="4"/><circle cx="527" cy="357" r="4"/><circle cx="603" cy="413" r="5"/><circle cx="486" cy="434" r="5"/><circle cx="535" cy="412" r="5"/><circle cx="596" cy="349" r="4"/><circle cx="551" cy="425" r="5"/><circle cx="564" cy="368" r="4.5"/><circle cx="581" cy="375" r="4.5"/><circle cx="613" cy="431" r="5"/><circle cx="629" cy="389" r="4"/><circle cx="521" cy="390" r="4.5"/><circle cx="585" cy="469" r="4"/><circle cx="601" cy="449" r="4"/><circle cx="532" cy="483" r="4"/><circle cx="562" cy="461" r="4"/><circle cx="531" cy="436" r="5"/><circle cx="487" cy="368" r="4.5"/>
                </g>
                <!-- axis ticks around target -->
                <circle cx="560" cy="405" r="6" fill="#0B6AE9"/>
                <circle cx="560" cy="405" r="6" fill="none" stroke="#0B6AE9" stroke-width="8" opacity=".18"/>
              </g>

              <!-- source label at top -->
              <g data-anim="rise" style="--d:.05s">
                <rect x="380" y="20" width="360" height="66" rx="14" fill="#0F1A38"/>
                <text x="560" y="47" text-anchor="middle" class="u-source-t">已知上文基因（邻近基因）</text>
                <text x="560" y="69" text-anchor="middle" class="u-source-s">一段已知功能的 DNA · 起点</text>
              </g>

              <!-- callout to target -->
              <g data-anim="fade" style="--d:.65s">
                <path d="M 800 405 H 700" fill="none" stroke="#B86A05" stroke-width="2.5" marker-end="url(#s10-arrow)"/>
                <text x="812" y="399" class="u-anno">按统计规律一刀切</text>
                <text x="812" y="424" class="u-cap">只留下“大概率配套”的候选</text>
              </g>

              <!-- target label -->
              <g data-anim="pop" style="--d:.7s">
                <rect x="442" y="540" width="236" height="48" rx="24" fill="#0F1A38"/>
                <text x="560" y="572" text-anchor="middle" class="u-target-t">条件剪枝</text>
                <text x="560" y="618" text-anchor="middle" class="u-target-s">把搜索空间锁进极小一块地盘</text>
              </g>
            </svg>
            <div class="s09-legend">
              <span><i class="g"></i>灰点 = 随机排列组合（20<sup>100</sup> 种）</span>
              <span><i class="k"></i>高亮区 = 用上文剪枝后的候选区</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
