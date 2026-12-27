/* ============================================================
   Slide 14 · 拆解 2【客观局限】只在细菌好使，人类 DNA 大概率失灵
   ============================================================ */
DECK.define({
  id: 14,
  section: 'PART 02 · 拆解 2 / 8',
  title: '客观局限：只在细菌好使，人类 DNA 大概率失灵',
  steps: 0,
  css: `
    [data-slide="14"] .slide-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 24px;
    }
    [data-slide="14"] .head-main {
      flex: 1 1 auto;
      min-width: 0;
    }
    [data-slide="14"] .topic-chip {
      flex: 0 0 auto;
      width: 246px;
      padding: 14px 16px 13px;
      border-radius: 14px;
      background: #EAF1FE;
      border: 1.5px solid #B9D3FB;
      border-left: 5px solid var(--blue);
      box-shadow: var(--shadow-sm);
    }
    [data-slide="14"] .chip-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    [data-slide="14"] .chip-badge {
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
    [data-slide="14"] .chip-ico {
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
    [data-slide="14"] .chip-ico svg { width: 22px; height: 22px; display: block; }
    [data-slide="14"] .chip-title {
      margin-top: 9px;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 23px;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="14"] .chip-sub {
      margin-top: 4px;
      font-size: 12px;
      color: var(--gray);
      line-height: 1.35;
    }
    /* ---------- layout ---------- */
    [data-slide="14"] .s14-grid {
      display: grid;
      grid-template-columns: 1fr 430px;
      gap: 24px;
      height: 100%;
    }
    [data-slide="14"] .genome-card {
      position: relative;
      height: 100%;
      min-height: 0;
      padding: 10px 12px;
      border-radius: 18px;
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }
    [data-slide="14"] .genome-card svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    [data-slide="14"] .g-track-t { font-family: var(--serif); font-size: 26px; font-weight: 700; fill: var(--ink); }
    [data-slide="14"] .g-badge-t { font-family: var(--sans); font-size: 17px; font-weight: 600; }
    [data-slide="14"] .g-sub { font-family: var(--sans); font-size: 14px; fill: var(--gray); }
    [data-slide="14"] .g-arc-t { font-family: var(--sans); font-size: 17px; font-weight: 600; }
    [data-slide="14"] .g-note { font-family: var(--sans); font-size: 14px; fill: var(--gray); }
    [data-slide="14"] .g-note-red { font-family: var(--sans); font-size: 14px; font-weight: 600; fill: var(--red); }
    /* right column */
    [data-slide="14"] .side-col {
      display: flex;
      flex-direction: column;
      gap: 14px;
      height: 100%;
      min-height: 0;
    }
    [data-slide="14"] .side-img {
      position: relative;
      flex: 0 0 268px;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--line);
      background-image: url('assets/images/p10-human-genome.jpg');
      background-color: #DDE4F0;
    }
    [data-slide="14"] .side-img::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(15, 26, 56, .05) 30%, rgba(15, 26, 56, .74) 100%);
    }
    [data-slide="14"] .side-img .cap {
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
    [data-slide="14"] .side-img .cap b {
      display: block;
      font-family: var(--serif);
      font-size: 21px;
      font-weight: 700;
      line-height: 1.2;
    }
    [data-slide="14"] .side-img .cap span {
      font-size: 11px;
      color: rgba(255, 255, 255, .74);
      white-space: nowrap;
      padding-bottom: 2px;
    }
    [data-slide="14"] .risk-card {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 18px;
      border-radius: 16px;
      background: var(--red-soft);
      border: 1.5px dashed rgba(188, 51, 37, .42);
    }
    [data-slide="14"] .risk-num {
      flex: 0 0 auto;
      font-family: var(--serif);
      font-size: 58px;
      font-weight: 700;
      line-height: .9;
      letter-spacing: -.02em;
      color: var(--red);
    }
    [data-slide="14"] .risk-num small { font-size: 26px; font-weight: 700; }
    [data-slide="14"] .risk-t {
      font-size: 18px;
      font-weight: 600;
      line-height: 1.35;
      color: var(--ink);
    }
    [data-slide="14"] .risk-d {
      margin-top: 4px;
      font-size: 14px;
      line-height: 1.45;
      color: #8E3A30;
    }
    [data-slide="14"] .insight-card {
      flex: 1 1 auto;
      min-height: 0;
      padding: 16px 18px;
      border-radius: 16px;
      background: var(--blue-soft);
      border: 1px solid var(--blue-line);
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    [data-slide="14"] .insight-k {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--blue);
    }
    [data-slide="14"] .insight-t {
      margin-top: 8px;
      font-family: var(--serif);
      font-size: 23px;
      font-weight: 700;
      line-height: 1.34;
      color: var(--ink);
    }
    [data-slide="14"] .insight-t .hl { color: var(--blue); }
    [data-slide="14"] .insight-d {
      margin-top: 8px;
      font-size: 14px;
      line-height: 1.5;
      color: #35415C;
    }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="head-main">
          <div class="eyebrow">PART 02 · 拆解 2 / 8 · 客观局限</div>
          <h1 class="slide-title">只在细菌好使，人类 DNA <strong class="hl-red">大概率失灵</strong></h1>
          <div class="premise">
            拆解 6 说它拼出的是“混血儿” —— <b>那这招到底靠不靠得住？</b>一半功劳归 AI，另一半全靠细菌把代码写得极紧凑。换成人类 DNA，面对 98% 非编码荒漠，这套玩法几乎肯定失灵。
          </div>
        </div>
        <div class="topic-chip" data-shared-id="shared-topic-2">
          <div class="chip-top">
            <span class="chip-badge">02 · 客观局限</span>
            <span class="chip-ico">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 41 H43"/><circle cx="37" cy="12" r="4.6"/>
                <path d="M14 41 V21 M14 28 H9 V34 M14 26 H19 V33"/>
                <path d="M28 41 V32 M31 41 V34" stroke-dasharray="2 4"/>
              </svg>
            </span>
          </div>
          <div class="chip-title">客观局限</div>
          <div class="chip-sub">靠的是细菌把代码写得足够紧凑</div>
        </div>
      </div>

      <div class="content">
        <div class="s14-grid">
          <!-- LEFT: dual-track genome density comparison -->
          <div class="genome-card">
            <svg viewBox="0 0 1240 660" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <marker id="s14-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 Z" fill="#0E8F62"/>
                </marker>
                <marker id="s14-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 Z" fill="#BC3325"/>
                </marker>
                <marker id="s14-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 Z" fill="#8A93A6"/>
                </marker>
                <linearGradient id="s14-desert" x1="0" y1="0" x2="1" y2="0">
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

              <!-- upper bar (shared with s02) -->
              <g data-shared-id="shared-microbe-bar">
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

              <!-- upper green beam + hit arc -->
              <rect x="24" y="148" width="1192" height="6" rx="3" fill="#4FC08D" opacity=".65" data-anim="growX" style="--d:.15s"/>
              <path d="M 525 160 Q 550 214 618 166" fill="none" stroke="#0E8F62" stroke-width="3.5" marker-end="url(#s14-green)" data-anim="draw" pathLength="1" style="--d:.25s"/>
              <g data-anim="pop" style="--d:.6s">
                <circle cx="645" cy="178" r="15" fill="#0E8F62"/>
                <path d="M 638 178 L 643 183 L 652 173" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                <text x="670" y="184" class="g-arc-t" fill="#0E8F62">续写一跳即中</text>
                <text x="670" y="207" class="g-sub">毒素后面紧挨着的就是解药</text>
              </g>

              <!-- ===== BOTTOM TRACK: human / eukaryote ===== -->
              <text x="24" y="296" class="g-track-t">人类 / 动植物基因组</text>
              <rect x="320" y="270" width="214" height="36" rx="9" fill="#FDF3E3" stroke="#EFD3A8" stroke-width="1.5"/>
              <text x="427" y="294" text-anchor="middle" class="g-badge-t" fill="#B86A05">98% 非编码留白</text>
              <text x="1220" y="293" text-anchor="end" class="g-sub">协同基因常常分散在不同染色体上</text>

              <rect x="20" y="326" width="1200" height="86" rx="11" fill="url(#s14-desert)" stroke="#D8DEEA" stroke-width="1.5"/>
              <!-- sparse gene islands -->
              <rect x="40" y="344" width="18" height="50" rx="4" fill="#0E8F9C"/>
              <rect x="120" y="350" width="14" height="38" rx="4" fill="#2E7DD1"/>
              <rect x="330" y="342" width="20" height="54" rx="4" fill="#0E8F62"/>
              <rect x="530" y="350" width="16" height="38" rx="4" fill="#0E8F9C"/>
              <rect x="780" y="344" width="18" height="50" rx="4" fill="#2E7DD1"/>
              <rect x="1000" y="352" width="14" height="34" rx="4" fill="#0E8F62"/>
              <!-- faint desert texture -->
              <path d="M 176 370 H 310 M 366 372 H 510 M 566 368 H 760 M 818 372 H 980 M 1034 370 H 1190" stroke="#C9D0DD" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round"/>

              <!-- lower red beam + miss arc -->
              <rect x="24" y="366" width="514" height="6" rx="3" fill="#BC3325" opacity=".50" data-anim="growX" style="--d:.3s"/>
              <path d="M 350 414 Q 450 482 552 416" fill="none" stroke="#BC3325" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#s14-red)" data-anim="draw" pathLength="1" style="--d:.4s"/>
              <g data-anim="pop" style="--d:.75s">
                <circle cx="566" cy="366" r="17" fill="#BC3325"/>
                <path d="M 559 359 L 573 373 M 573 359 L 559 373" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
                <text x="612" y="316" class="g-arc-t" fill="#BC3325">续写扎进灰色空白区，撞毁</text>
                <text x="24" y="452" class="g-note">98% 不编码 → 下一个多半是废序列</text>
              </g>

              <!-- dashed link to another chromosome -->
              <path d="M 789 394 Q 838 468 900 512" fill="none" stroke="#8A93A6" stroke-width="2.2" stroke-dasharray="6 6" marker-end="url(#s14-gray)" data-anim="draw" pathLength="1" style="--d:.55s"/>
              <text x="910" y="588" class="g-note">虚线：配套基因在别处</text>
              <g data-anim="fade" style="--d:.65s">
                <text x="900" y="492" class="g-sub" style="font-weight:600; fill:#5E687C;">另一条完全不同的染色体</text>
                <rect x="900" y="504" width="300" height="50" rx="10" fill="#E9EEF6" stroke="#D8DEEA" stroke-width="1.5"/>
                <rect x="916" y="515" width="16" height="28" rx="4" fill="#0E8F9C"/>
                <rect x="1008" y="517" width="14" height="24" rx="4" fill="#2E7DD1"/>
                <rect x="1130" y="515" width="16" height="28" rx="4" fill="#0E8F62"/>
                <path d="M 944 529 H 996 M 1034 529 H 1118 M 1158 529 H 1184" stroke="#C9D0DD" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/>
              </g>

              <!-- bottom note -->
              <text x="24" y="638" class="g-note-red">旁注：就算在细菌里，也有约 50% 接废的风险。</text>
              <text x="1220" y="638" text-anchor="end" class="g-note">这事能成，一半功劳归 AI，另一半全靠细菌把代码写得极其紧凑。</text>
            </svg>
          </div>

          <!-- RIGHT: image + risk + insight -->
          <div class="side-col">
            <div class="side-img img-cover" data-anim="fade" style="--d:.15s">
              <div class="cap">
                <b>人类基因组<br>大面积非编码荒漠</b>
                <span>图源：Wikimedia Commons</span>
              </div>
            </div>

            <div class="risk-card" data-anim="rise" style="--d:.3s">
              <div class="risk-num">50<small>%</small></div>
              <div>
                <div class="risk-t">就算在细菌里，也有约 50% 接废</div>
                <div class="risk-d">最成功的实验里，依然有一半候选者是无效的：AI 偶尔也会接出“毒药后面还是毒药”或直接报废的序列。</div>
              </div>
            </div>

            <div class="insight-card" data-anim="rise" style="--d:.42s">
              <div class="insight-k">CONCLUSION · 客观局限</div>
              <div class="insight-t">不是 AI 懂基因组，是细菌<span class="hl">把代码写得太紧凑</span></div>
              <div class="insight-d">照搬到人类基因组：98% 非编码荒漠 + 协同基因分散在不同染色体 → 这套“看邻居接龙”几乎肯定失灵。</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
