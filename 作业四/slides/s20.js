/* ============================================================
   Slide 20 · 支线 · 我们的判断：幽灵蛋白
   ============================================================ */
(() => {
  const SKULL = `
    <circle cx="0" cy="-3" r="9" fill="#fff" stroke="#BC3325" stroke-width="2.6"/>
    <circle cx="-3.3" cy="-4" r="1.9" fill="#BC3325"/>
    <circle cx="3.3" cy="-4" r="1.9" fill="#BC3325"/>
    <rect x="-2.6" y="2.5" width="5.2" height="4" rx="1" fill="#BC3325"/>
  `;

  DECK.define({
    id: 20,
    section: '支线 · 我们的判断 03 · 幽灵蛋白',
    title: '幽灵蛋白可能绕开现有 DNA 合成安检',
    steps: 0,
    css: `
      [data-slide="20"] {
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
      }
      [data-slide="20"] .eyebrow { color: var(--red); }
      [data-slide="20"] .eyebrow::before { background: var(--red); }
      [data-slide="20"] .slide-title .hl-red { color: var(--red); }
      [data-slide="20"] .premise {
        border-left-color: var(--red);
        background: #FDF4F2;
        color: #4B3532;
      }
      [data-slide="20"] .premise b { color: #7F241A; }
      [data-slide="20"] .content {
        display: grid;
        grid-template-columns: minmax(0, 1.32fr) minmax(0, .88fr);
        gap: 20px;
        min-height: 0;
      }

      /* ---------- left: security gate scene ---------- */
      [data-slide="20"] .radar-card {
        min-width: 0;
        min-height: 0;
        padding: 10px 12px;
        border-radius: 18px;
        background: #fff;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        overflow: hidden;
      }
      [data-slide="20"] .radar-card svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      [data-slide="20"] .beam {
        animation: s20-scan 2.2s ease-in-out infinite alternate;
      }
      @keyframes s20-scan {
        from { transform: translateX(0px); }
        to   { transform: translateX(136px); }
      }
      [data-slide="20"] .lamp-halo {
        transform-box: fill-box;
        transform-origin: center;
        animation: s20-lamp 1.9s ease-in-out infinite;
      }
      @keyframes s20-lamp {
        0%, 100% { opacity: .35; transform: scale(1); }
        50% { opacity: .75; transform: scale(1.28); }
      }
      [data-slide="20"] .ghost-float {
        animation: s20-float 3.2s ease-in-out infinite alternate;
      }
      @keyframes s20-float {
        from { transform: translateY(0px); }
        to   { transform: translateY(-10px); }
      }
      [data-slide="20"] .scene-cap { font-family: var(--sans); font-size: 13.5px; fill: #5E687C; }
      [data-slide="20"] .scene-small { font-family: var(--sans); font-size: 11.5px; fill: #8A93A6; }

      /* ---------- right: threat stack ---------- */
      [data-slide="20"] .side-col {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      [data-slide="20"] .fact-card {
        flex: 0 0 auto;
        padding: 14px 17px 13px;
        border-radius: 16px;
        background: var(--blue-soft);
        border: 1px solid var(--blue-line);
        border-left: 5px solid var(--blue);
      }
      [data-slide="20"] .fc-k {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: var(--blue);
        line-height: 1.2;
      }
      [data-slide="20"] .fc-t {
        margin-top: 6px;
        font-family: var(--serif);
        font-size: 22px;
        font-weight: 700;
        line-height: 1.24;
        color: var(--ink);
      }
      [data-slide="20"] .fc-d {
        margin-top: 5px;
        font-size: 13.5px;
        line-height: 1.45;
        color: #35415C;
      }
      [data-slide="20"] .threat-card {
        flex: 1 1 0;
        min-height: 0;
        padding: 15px 17px 14px;
        border-radius: 16px;
        background: #fff;
        border: 1px solid #F0C8BF;
        box-shadow: var(--shadow-sm);
        display: flex;
        gap: 13px;
        overflow: hidden;
      }
      [data-slide="20"] .threat-no {
        flex: 0 0 42px;
        width: 42px;
        height: 42px;
        border-radius: 12px;
        background: var(--red-soft);
        border: 1px solid #F0C4BD;
        color: var(--red);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--serif);
        font-size: 22px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="20"] .threat-body {
        min-width: 0;
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
      }
      [data-slide="20"] .threat-title {
        font-family: var(--serif);
        font-size: 22px;
        font-weight: 700;
        line-height: 1.22;
        color: var(--ink);
      }
      [data-slide="20"] .threat-desc {
        margin-top: 6px;
        font-size: 14px;
        line-height: 1.52;
        color: #35415C;
      }
      [data-slide="20"] .threat-desc b { color: var(--red); font-weight: 600; }
      [data-slide="20"] .threat-foot {
        margin-top: auto;
        padding: 9px 11px;
        border-radius: 9px;
        background: #FBEBE8;
        border: 1px dashed #E7B8B0;
        font-size: 12.5px;
        line-height: 1.42;
        color: #7B2E24;
      }
      [data-slide="20"] .threat-foot b { color: var(--red); font-weight: 700; }
      [data-slide="20"] .judge-note {
        flex: 0 0 auto;
        padding: 13px 16px 12px;
        border-radius: 14px;
        background: var(--ink);
        color: #fff;
      }
      [data-slide="20"] .jn-k {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: .12em;
        text-transform: uppercase;
        color: #8DB7FF;
        line-height: 1.2;
      }
      [data-slide="20"] .jn-t {
        margin-top: 5px;
        font-family: var(--serif);
        font-size: 20px;
        font-weight: 700;
        line-height: 1.32;
        color: #fff;
      }
      [data-slide="20"] .jn-t span { color: #FFB4A8; }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 我们的判断 03 · 幽灵蛋白</div>
          <h1 class="slide-title">“幽灵蛋白”可能绕开现有 <strong class="hl-red">DNA 合成安检</strong></h1>
          <div class="premise">
            现有合成公司的安检主要拿订单去比对<b>已知毒素 / 病毒黑名单的同源性</b>；AI 已经能造出功能相似、序列却全新的蛋白——安检可能直接“失明”放行。
          </div>
        </div>

        <div class="content">
          <!-- LEFT: gate scene -->
          <div class="radar-card" data-anim="fade" style="--d:.1s">
            <svg viewBox="0 0 900 600" preserveAspectRatio="xMidYMid meet" role="img" aria-label="一段序列全新的 AI 蛋白通过基因合成公司安检门，同源性比对查不到，门禁亮绿灯误放行">
              <defs>
                <linearGradient id="s20-gate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#1B2A6B"/>
                  <stop offset="1" stop-color="#0F1A38"/>
                </linearGradient>
                <linearGradient id="s20-pillar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#22337A"/>
                  <stop offset="1" stop-color="#121A5D"/>
                </linearGradient>
                <linearGradient id="s20-beam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#4FD1E8" stop-opacity="0"/>
                  <stop offset=".5" stop-color="#4FD1E8" stop-opacity=".5"/>
                  <stop offset="1" stop-color="#4FD1E8" stop-opacity="0"/>
                </linearGradient>
                <linearGradient id="s20-ghost" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#F7F4FF"/>
                  <stop offset="1" stop-color="#D8CFF7"/>
                </linearGradient>
                <linearGradient id="s20-floor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#EDF1F8"/>
                  <stop offset="1" stop-color="#F8FAFD"/>
                </linearGradient>
              </defs>

              <!-- floor -->
              <rect x="0" y="492" width="900" height="108" fill="url(#s20-floor)"/>
              <line x1="24" y1="492" x2="876" y2="492" stroke="#D3DAE8" stroke-width="2"/>

              <text x="28" y="42" font-size="12" font-weight="700" fill="#8A93A6" letter-spacing="2">GENE SYNTHESIS · SECURITY CHECK</text>
              <text x="872" y="42" text-anchor="end" class="scene-small">场景示意 · 非真实设备</text>

              <!-- left: AI order -->
              <g>
                <rect x="26" y="152" width="232" height="182" rx="13" fill="#FFFFFF" stroke="#C9D2E3" stroke-width="1.5"/>
                <rect x="26" y="152" width="232" height="36" rx="13" fill="#EAF1FE"/>
                <rect x="26" y="176" width="232" height="12" fill="#EAF1FE"/>
                <text x="42" y="176" font-size="14" font-weight="700" fill="#0B6AE9">订单：一段全新的 DNA</text>
                <text x="42" y="212" font-size="12.5" fill="#5E687C">来源：AI 生成 · 序列全新</text>
                <g transform="translate(42,232)">
                  <rect x="0" y="0" width="28" height="28" rx="6" fill="#EAF1FE" stroke="#C9DBFC"/>
                  <text x="14" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="#0B6AE9">A</text>
                  <rect x="34" y="0" width="28" height="28" rx="6" fill="#E6F5EE" stroke="#BFE3D1"/>
                  <text x="48" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="#0E8F62">T</text>
                  <rect x="68" y="0" width="28" height="28" rx="6" fill="#E6F5EE" stroke="#BFE3D1"/>
                  <text x="82" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="#0E8F62">G</text>
                  <rect x="102" y="0" width="28" height="28" rx="6" fill="#FDF3E3" stroke="#EFD3A8"/>
                  <text x="116" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="#B86A05">C</text>
                  <rect x="136" y="0" width="28" height="28" rx="6" fill="#EAF1FE" stroke="#C9DBFC"/>
                  <text x="150" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="#0B6AE9">A</text>
                  <rect x="170" y="0" width="28" height="28" rx="6" fill="#E6F5EE" stroke="#BFE3D1"/>
                  <text x="184" y="19" text-anchor="middle" font-size="13" font-weight="700" fill="#0E8F62">T</text>
                </g>
                <rect x="42" y="278" width="200" height="32" rx="8" fill="#FBEBE8" stroke="#F0C4BD"/>
                <text x="142" y="299" text-anchor="middle" font-size="12.5" font-weight="700" fill="#BC3325">没有现成同源序列可比</text>
                <path d="M 258 244 H 306" stroke="#A9B4C9" stroke-width="2.5" marker-end="url(#s20-arrow)"/>
                <defs>
                  <marker id="s20-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 Z" fill="#A9B4C9"/>
                  </marker>
                </defs>
              </g>

              <!-- gate: pillars + header + blacklist board -->
              <rect x="314" y="128" width="34" height="364" rx="8" fill="url(#s20-pillar)"/>
              <rect x="530" y="128" width="34" height="364" rx="8" fill="url(#s20-pillar)"/>
              <rect x="326" y="152" width="4" height="324" rx="2" fill="#4FD1E8" opacity=".45"/>
              <rect x="548" y="152" width="4" height="324" rx="2" fill="#4FD1E8" opacity=".45"/>
              <rect x="290" y="78" width="298" height="50" rx="12" fill="url(#s20-gate)"/>
              <rect x="290" y="78" width="298" height="50" rx="12" fill="none" stroke="#2C3F8F" stroke-width="1.5"/>
              <text x="439" y="109" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">基因合成公司 · 安检门</text>

              <rect x="360" y="152" width="158" height="116" rx="9" fill="#F7F9FC" stroke="#C9D2E3" stroke-width="1.5"/>
              <text x="439" y="177" text-anchor="middle" font-size="14.5" font-weight="700" fill="#0F1A38">序列黑名单</text>
              <text x="439" y="197" text-anchor="middle" font-size="11.5" font-weight="600" fill="#BC3325">已知毒素 / 病毒序列</text>
              <rect x="378" y="209" width="122" height="6" rx="3" fill="#D8DEEA"/>
              <rect x="378" y="220" width="96" height="6" rx="3" fill="#D8DEEA"/>
              <rect x="378" y="231" width="110" height="6" rx="3" fill="#D8DEEA"/>
              <text x="439" y="254" text-anchor="middle" font-size="10.5" fill="#8A93A6">比对方式：同源性 / 序列相似度</text>

              <!-- scan beam -->
              <g transform="translate(356, 0)">
                <g class="beam">
                  <rect x="0" y="150" width="30" height="334" fill="url(#s20-beam)"/>
                  <rect x="14" y="150" width="2" height="334" fill="#5FD0F0" opacity=".9"/>
                </g>
              </g>

              <!-- gate lamp + PASS -->
              <circle class="lamp-halo" cx="547" cy="162" r="15" fill="#0E8F62" opacity=".35"/>
              <circle cx="547" cy="162" r="9" fill="#17B57A" stroke="#FFFFFF" stroke-width="2.5"/>
              <rect x="592" y="138" width="278" height="60" rx="12" fill="#E6F5EE" stroke="#0E8F62" stroke-width="2"/>
              <circle cx="618" cy="168" r="7" fill="#0E8F62"/>
              <text x="635" y="176" font-size="24" font-weight="700" fill="#0E8F62">PASS（误放行）</text>
              <text x="439" y="292" text-anchor="middle" class="scene-small">扫描光束 · 反复比对</text>

              <!-- ghost protein on the right -->
              <g transform="translate(722, 314)">
                <g class="ghost-float">
                  <ellipse cx="0" cy="92" rx="64" ry="9" fill="#0F1A38" opacity=".10"/>

                  <rect x="-126" y="-104" width="252" height="34" rx="17" fill="#BC3325"/>
                  <g transform="translate(-102,-87)">
                    <circle cx="0" cy="-1.5" r="5.2" fill="#fff" stroke="#BC3325" stroke-width="1.6"/>
                    <circle cx="-1.9" cy="-2.2" r="1.1" fill="#BC3325"/>
                    <circle cx="1.9" cy="-2.2" r="1.1" fill="#BC3325"/>
                    <rect x="-1.5" y="1.6" width="3" height="2.2" rx=".6" fill="#BC3325"/>
                  </g>
                  <text x="12" y="-81" text-anchor="middle" font-size="13.5" font-weight="700" fill="#FFFFFF">危险功能 · 毒素 / 靶点漂移</text>

                  <path d="M -54,10 C -62,-18 -40,-44 -10,-42 C 12,-56 44,-42 50,-16 C 68,-6 64,24 42,34 C 32,52 2,56 -16,44 C -38,50 -58,36 -54,10 Z"
                        fill="url(#s20-ghost)" stroke="#7C5CD6" stroke-width="2.5" stroke-dasharray="7 5" opacity=".97"/>
                  <path d="M -32,18 C -22,-6 -8,28 4,8 C 14,-8 22,24 34,6" fill="none" stroke="#7C5CD6" stroke-width="3" stroke-linecap="round" opacity=".55"/>
                  <circle cx="0" cy="-8" r="20" fill="#FFFFFF" stroke="#BC3325" stroke-width="2.5"/>
                  <g transform="translate(0,-5)">${SKULL}</g>

                  <rect x="-94" y="52" width="188" height="62" rx="11" fill="#FFFFFF" stroke="#C9D2E3" stroke-width="1.5"/>
                  <text x="0" y="75" text-anchor="middle" font-size="18" font-weight="700" fill="#0F1A38">幽灵蛋白</text>
                  <text x="0" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#BC3325">序列全新 · 同源性查无此人</text>
                </g>
              </g>

              <!-- explanation strip -->
              <rect x="24" y="512" width="852" height="62" rx="12" fill="#FFFFFF" stroke="#F0C4BD" stroke-width="1.5"/>
              <text x="44" y="538" font-size="13" font-weight="700" fill="#BC3325" letter-spacing="1">安检为什么会失明</text>
              <text x="44" y="560" class="scene-cap">正规合成公司主要靠“拿订单比对已知致命毒素 / 病毒黑名单的相似度”；序列全新的 AI 蛋白对不上任何已知条目 → 系统误判为安全。</text>
            </svg>
          </div>

          <!-- RIGHT: fact + threats + judgment -->
          <div class="side-col">
            <div class="fact-card" data-anim="rise" style="--d:.1s">
              <div class="fc-k">论文已做的防线 · 事实</div>
              <div class="fc-t">训练时主动剔除人类 / 动植物病毒</div>
              <div class="fc-d">团队在数据里移除了能感染人类和动植物的病毒序列；这是克制的起点，但不是终点。</div>
            </div>

            <div class="threat-card" data-anim="rise" style="--d:.2s">
              <span class="threat-no">01</span>
              <div class="threat-body">
                <div class="threat-title">合成安检会“失明”</div>
                <div class="threat-desc">审核软件靠<b>同源性 / 序列相似度</b>比对已知毒素和病毒黑名单。面对序列全新的 AI 蛋白，黑名单里查无此人，安检可能直接 <b>PASS 误放行</b>。</div>
                <div class="threat-foot"><b>风险路径：</b>新序列 → 同源性比对 → 无匹配 → 误放行</div>
              </div>
            </div>

            <div class="threat-card" data-anim="rise" style="--d:.3s">
              <span class="threat-no">02</span>
              <div class="threat-body">
                <div class="threat-title">靶点漂移更难防</div>
                <div class="threat-desc">实验已经证明，AI 能造出“<b>功能跟天然蛋白一样、序列却全新</b>”的蛋白。若哪天泛化出毒性相似、但作用靶点漂移到人类细胞受体的变体，现有抗体、疫苗和医疗手段可能都认不出来。</div>
                <div class="threat-foot"><b>可能后果：</b>靶点漂移后，传统防御体系认不出新变体</div>
              </div>
            </div>

            <div class="judge-note" data-anim="rise" style="--d:.4s">
              <div class="jn-k">我们的判断 · 安全底线</div>
              <div class="jn-t">安检不能只问“像不像已知坏蛋”，<span>还要看功能与靶点。</span></div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
