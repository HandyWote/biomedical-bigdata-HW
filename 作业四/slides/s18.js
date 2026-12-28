/* ============================================================
   Slide 18 · 支线 · 我们的判断：物种局限
   ============================================================ */
DECK.define({
  id: 18,
  section: '支线 · 我们的判断 01 · 物种局限',
  title: '只在细菌好使，换到人类 DNA 大概率失灵',
  steps: 0,
  css: `
    [data-slide="18"] {
      background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
    }
    [data-slide="18"] .eyebrow { color: var(--red); }
    [data-slide="18"] .eyebrow::before { background: var(--red); }
    [data-slide="18"] .slide-title .hl-red { color: var(--red); }
    [data-slide="18"] .premise {
      border-left-color: var(--red);
      background: #FDF4F2;
      color: #4B3532;
    }
    [data-slide="18"] .premise b { color: #7F241A; }
    [data-slide="18"] .content {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 438px;
      gap: 24px;
      min-height: 0;
    }

    /* ---------- left: dual genome comparison ---------- */
    [data-slide="18"] .genome-card {
      position: relative;
      min-width: 0;
      min-height: 0;
      padding: 10px 12px;
      border-radius: 18px;
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }
    [data-slide="18"] .genome-card svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    [data-slide="18"] .g-track-t { font-family: var(--serif); font-size: 26px; font-weight: 700; fill: var(--ink); }
    [data-slide="18"] .g-badge-t { font-family: var(--sans); font-size: 17px; font-weight: 600; }
    [data-slide="18"] .g-sub { font-family: var(--sans); font-size: 14px; fill: var(--gray); }
    [data-slide="18"] .g-arc-t { font-family: var(--sans); font-size: 17px; font-weight: 600; }
    [data-slide="18"] .g-note { font-family: var(--sans); font-size: 14px; fill: var(--gray); }
    [data-slide="18"] .g-note-red { font-family: var(--sans); font-size: 14px; font-weight: 600; fill: var(--red); }

    /* ---------- right column ---------- */
    [data-slide="18"] .side-col {
      min-width: 0;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    [data-slide="18"] .side-img {
      position: relative;
      flex: 0 0 188px;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--line);
      background-image: url('assets/images/p10-human-genome.jpg');
      background-color: #DDE4F0;
    }
    [data-slide="18"] .side-img::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(15, 26, 56, .05) 25%, rgba(15, 26, 56, .78) 100%);
    }
    [data-slide="18"] .side-img .cap {
      position: absolute;
      left: 14px;
      right: 14px;
      bottom: 11px;
      z-index: 1;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 10px;
      color: #fff;
    }
    [data-slide="18"] .side-img .cap b {
      display: block;
      font-family: var(--serif);
      font-size: 22px;
      font-weight: 700;
      line-height: 1.2;
    }
    [data-slide="18"] .side-img .cap span {
      font-size: 11px;
      color: rgba(255, 255, 255, .76);
      white-space: nowrap;
      padding-bottom: 2px;
    }
    [data-slide="18"] .discussion-card {
      flex: 0 0 auto;
      padding: 15px 18px 14px;
      border-radius: 16px;
      background: var(--amber-soft);
      border: 1px solid #EAD2AA;
      border-left: 5px solid var(--amber);
    }
    [data-slide="18"] .dc-k {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--amber);
      line-height: 1.2;
    }
    [data-slide="18"] .dc-t {
      margin-top: 7px;
      font-family: var(--serif);
      font-size: 22px;
      font-weight: 700;
      line-height: 1.28;
      color: var(--ink);
    }
    [data-slide="18"] .dc-d {
      margin-top: 6px;
      font-size: 14px;
      line-height: 1.5;
      color: #6A4A1F;
    }
    [data-slide="18"] .insight-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 17px 19px 16px;
      border-radius: 16px;
      background: var(--blue-soft);
      border: 1px solid var(--blue-line);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    [data-slide="18"] .insight-k {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--blue);
      line-height: 1.2;
    }
    [data-slide="18"] .insight-t {
      margin-top: 8px;
      font-family: var(--serif);
      font-size: 25px;
      font-weight: 700;
      line-height: 1.3;
      color: var(--ink);
    }
    [data-slide="18"] .insight-t .hl { color: var(--blue); }
    [data-slide="18"] .reason-list {
      margin-top: 13px;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
    [data-slide="18"] .reason {
      display: flex;
      gap: 10px;
      padding: 11px 12px;
      border-radius: 11px;
      background: rgba(255, 255, 255, .72);
      border: 1px solid #CFE0FC;
      font-size: 14.5px;
      line-height: 1.48;
      color: #35415C;
    }
    [data-slide="18"] .reason b { color: var(--ink); font-weight: 600; }
    [data-slide="18"] .reason .no {
      flex: 0 0 auto;
      width: 24px;
      height: 24px;
      border-radius: 7px;
      background: var(--blue);
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--serif);
      font-size: 15px;
      font-weight: 700;
      line-height: 1;
    }
    [data-slide="18"] .insight-foot {
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px dashed #B9D3FB;
      font-size: 14px;
      line-height: 1.45;
      color: #2B3856;
    }
    [data-slide="18"] .insight-foot b { color: var(--red); font-weight: 600; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">支线 · 我们的判断 01 · 物种局限</div>
        <h1 class="slide-title">只在细菌好使，换到人类 DNA <strong class="hl-red">大概率失灵</strong></h1>
        <div class="premise">
          结论先说：这套方法不是通用基因组设计器。论文 <b>Discussion 也自述主要限于原核生物</b>——它靠的是细菌把基因写得极紧凑。
        </div>
      </div>

      <div class="content">
        <!-- LEFT: dual-track genome density comparison -->
        <div class="genome-card">
          <svg viewBox="0 0 1240 660" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <marker id="s18-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 Z" fill="#0E8F62"/>
              </marker>
              <marker id="s18-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 Z" fill="#BC3325"/>
              </marker>
              <marker id="s18-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 Z" fill="#8A93A6"/>
              </marker>
              <linearGradient id="s18-desert" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stop-color="#E7EAF1"/>
                <stop offset=".5" stop-color="#E0E4EC"/>
                <stop offset="1" stop-color="#E7EAF1"/>
              </linearGradient>
            </defs>

            <!-- ===== TOP TRACK: bacteria ===== -->
            <text x="24" y="42" class="g-track-t">细菌基因组</text>
            <rect x="176" y="15" width="228" height="36" rx="9" fill="#E6F5EE" stroke="#BFE3D1" stroke-width="1.5"/>
            <text x="290" y="39" text-anchor="middle" class="g-badge-t" fill="#0E8F62">85–95% 全是干货</text>
            <text x="1220" y="40" text-anchor="end" class="g-sub">干同一套活的基因，紧挨着排成流水线</text>

            <g>
              <rect x="20" y="76" width="1200" height="86" rx="11" fill="#E9EEF6" stroke="#D8DEEA" stroke-width="1.5"/>
              <rect x="28" y="82" width="35" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="66" y="82" width="33" height="74" rx="4" fill="#0E8F62"/>
              <rect x="102" y="82" width="45" height="74" rx="4" fill="#2E7DD1"/>
              <rect x="150" y="82" width="38" height="74" rx="4" fill="#0E8F62"/>
              <rect x="191" y="82" width="31" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="225" y="82" width="42" height="74" rx="4" fill="#2E7DD1"/>
              <rect x="270" y="82" width="36" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="309" y="82" width="43" height="74" rx="4" fill="#0E8F62"/>
              <rect x="355" y="82" width="35" height="74" rx="4" fill="#2E7DD1"/>
              <rect x="393" y="82" width="40" height="74" rx="4" fill="#0E8F62"/>
              <rect x="436" y="82" width="39" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="478" y="82" width="95" height="74" rx="4" fill="#B86A05"/>
              <text x="525" y="128" text-anchor="middle" fill="#fff" font-size="19" font-weight="600">毒素</text>
              <rect x="576" y="82" width="95" height="74" rx="4" fill="#0E8F62"/>
              <text x="623" y="128" text-anchor="middle" fill="#fff" font-size="19" font-weight="600">解药</text>
              <rect x="674" y="82" width="35" height="74" rx="4" fill="#0E8F62"/>
              <rect x="712" y="82" width="38" height="74" rx="4" fill="#2E7DD1"/>
              <rect x="753" y="82" width="45" height="74" rx="4" fill="#0E8F62"/>
              <rect x="801" y="82" width="33" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="837" y="82" width="40" height="74" rx="4" fill="#2E7DD1"/>
              <rect x="880" y="82" width="43" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="926" y="82" width="35" height="74" rx="4" fill="#0E8F62"/>
              <rect x="964" y="82" width="42" height="74" rx="4" fill="#2E7DD1"/>
              <rect x="1009" y="82" width="36" height="74" rx="4" fill="#0E8F62"/>
              <rect x="1048" y="82" width="38" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="1089" y="82" width="43" height="74" rx="4" fill="#2E7DD1"/>
              <rect x="1135" y="82" width="33" height="74" rx="4" fill="#0E8F9C"/>
              <rect x="1171" y="82" width="41" height="74" rx="4" fill="#0E8F62"/>
            </g>

            <rect x="24" y="148" width="1192" height="6" rx="3" fill="#4FC08D" opacity=".65" data-anim="growX" style="--d:.15s"/>
            <path d="M 525 160 Q 550 214 618 166" fill="none" stroke="#0E8F62" stroke-width="3.5" marker-end="url(#s18-green)" data-anim="draw" pathLength="1" style="--d:.25s"/>
            <g data-anim="pop" style="--d:.6s">
              <circle cx="645" cy="178" r="15" fill="#0E8F62"/>
              <path d="M 638 178 L 643 183 L 652 173" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="670" y="184" class="g-arc-t" fill="#0E8F62">续写一跳即中</text>
              <text x="670" y="207" class="g-sub">毒素后面紧挨着的就是解药</text>
            </g>

            <!-- ===== BOTTOM TRACK: human / eukaryote ===== -->
            <text x="24" y="296" class="g-track-t">人类 / 动植物基因组</text>
            <rect x="320" y="270" width="214" height="36" rx="9" fill="#FDF3E3" stroke="#EFD3A8" stroke-width="1.5"/>
            <text x="427" y="294" text-anchor="middle" class="g-badge-t" fill="#B86A05">约 98% 非编码留白</text>
            <text x="1220" y="293" text-anchor="end" class="g-sub">协同基因常常分散在不同染色体上</text>

            <rect x="20" y="326" width="1200" height="86" rx="11" fill="url(#s18-desert)" stroke="#D8DEEA" stroke-width="1.5"/>
            <rect x="40" y="344" width="18" height="50" rx="4" fill="#0E8F9C"/>
            <rect x="120" y="350" width="14" height="38" rx="4" fill="#2E7DD1"/>
            <rect x="330" y="342" width="20" height="54" rx="4" fill="#0E8F62"/>
            <rect x="530" y="350" width="16" height="38" rx="4" fill="#0E8F9C"/>
            <rect x="780" y="344" width="18" height="50" rx="4" fill="#2E7DD1"/>
            <rect x="1000" y="352" width="14" height="34" rx="4" fill="#0E8F62"/>
            <path d="M 176 370 H 310 M 366 372 H 510 M 566 368 H 760 M 818 372 H 980 M 1034 370 H 1190" stroke="#C9D0DD" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round"/>

            <rect x="24" y="366" width="514" height="6" rx="3" fill="#BC3325" opacity=".50" data-anim="growX" style="--d:.3s"/>
            <path d="M 350 414 Q 450 482 552 416" fill="none" stroke="#BC3325" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#s18-red)" data-anim="draw" pathLength="1" style="--d:.4s"/>
            <g data-anim="pop" style="--d:.75s">
              <circle cx="566" cy="366" r="17" fill="#BC3325"/>
              <path d="M 559 359 L 573 373 M 573 359 L 559 373" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
              <text x="612" y="316" class="g-arc-t" fill="#BC3325">续写扎进灰色空白区，撞毁</text>
              <text x="24" y="452" class="g-note">约 98% 不编码 → 下一个多半是废序列</text>
            </g>

            <path d="M 789 394 Q 838 468 900 512" fill="none" stroke="#8A93A6" stroke-width="2.2" stroke-dasharray="6 6" marker-end="url(#s18-gray)" data-anim="draw" pathLength="1" style="--d:.55s"/>
            <text x="910" y="588" class="g-note">虚线：配套基因在别处</text>
            <g data-anim="fade" style="--d:.65s">
              <text x="900" y="492" class="g-sub" style="font-weight:600; fill:#5E687C;">另一条完全不同的染色体</text>
              <rect x="900" y="504" width="300" height="50" rx="10" fill="#E9EEF6" stroke="#D8DEEA" stroke-width="1.5"/>
              <rect x="916" y="515" width="16" height="28" rx="4" fill="#0E8F9C"/>
              <rect x="1008" y="517" width="14" height="24" rx="4" fill="#2E7DD1"/>
              <rect x="1130" y="515" width="16" height="28" rx="4" fill="#0E8F62"/>
              <path d="M 944 529 H 996 M 1034 529 H 1118 M 1158 529 H 1184" stroke="#C9D0DD" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/>
            </g>

            <text x="24" y="638" class="g-note-red">旁注：就算在细菌里，许多候选也要靠湿实验筛掉（如 T2TA 解毒候选约 50% 救活）。</text>
            <text x="1220" y="638" text-anchor="end" class="g-note">能成，一半功劳归 AI，另一半靠细菌把代码写得极其紧凑。</text>
          </svg>
        </div>

        <!-- RIGHT: image + discussion + judgment -->
        <div class="side-col">
          <div class="side-img" data-anim="fade" style="--d:.12s">
            <div class="cap">
              <b>人类基因组<br>大面积非编码荒漠</b>
              <span>图源：Wikimedia Commons</span>
            </div>
          </div>

          <div class="discussion-card" data-anim="rise" style="--d:.22s">
            <div class="dc-k">论文 Discussion 自述</div>
            <div class="dc-t">方法主要限于原核生物</div>
            <div class="dc-d">论文自己也没有把它说成通用真核设计器：细菌/噬菌体才是这套训练与上下文补全的主场。</div>
          </div>

          <div class="insight-card" data-anim="rise" style="--d:.34s">
            <div class="insight-k">我们的判断 · 为什么换物种就失灵</div>
            <div class="insight-t">不是换个数据集，<br>而是<span class="hl">方法前提失效</span></div>
            <div class="reason-list">
              <div class="reason">
                <span class="no">1</span>
                <div><b>约 98% 是非编码区。</b>人类/动植物基因之间有大量空白，下一个基因后面大概率不是配套功能基因。</div>
              </div>
              <div class="reason">
                <span class="no">2</span>
                <div><b>协同基因可跨染色体。</b>“看邻居接龙”依赖基因相邻；在真核生物里，配套基因常不在同一条染色体上。</div>
              </div>
            </div>
            <div class="insight-foot">
              照搬到人类 DNA：<b>上下文不再能提示下一个功能基因</b>，这套玩法几乎肯定失灵。
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
