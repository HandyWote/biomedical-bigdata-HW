/* ============================================================
   Slide 19 · 支线 · 我们的判断：验证瓶颈
   ============================================================ */
(() => {
  const STEP_ICON = (n) => {
    const icons = {
      1: '<path d="M8 28c4-12 8-18 24-18M20 10l12 0 0 12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
      2: '<path d="M12 18h24M12 26h14M28 12l8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
      3: '<circle cx="18" cy="20" r="7" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="31" cy="28" r="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/>',
      4: '<path d="M10 30l6-10 6 6 10-14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 12h28" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>'
    };
    return `<svg viewBox="0 0 48 48" aria-hidden="true">${icons[n] || ''}</svg>`;
  };

  const STEPS = [
    { n: 1, t: '化学合成 DNA', d: '把虚拟字母变成真实 DNA 链，按长度付费' },
    { n: 2, t: '导入 / 转菌', d: '把合成片段塞进大肠杆菌等宿主' },
    { n: 3, t: '养大', d: '培养细胞、等待生长，再挑克隆' },
    { n: 4, t: '逐一测活', d: '看目标功能在活细胞里是否真的管用' }
  ];

  DECK.define({
    id: 19,
    section: '支线 · 我们的判断 02 · 验证瓶颈',
    title: '真正卡住落地的是验证：没有高效的生物编译器',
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
        gap: 16px;
        min-height: 0;
      }

      /* ---------- top two cards ---------- */
      [data-slide="19"] .top-grid {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: minmax(0, .96fr) minmax(0, 1.04fr);
        gap: 18px;
      }
      [data-slide="19"] .b-card {
        min-width: 0;
        min-height: 0;
        padding: 17px 20px 16px;
        border-radius: 16px;
        background: #fff;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="19"] .b-head {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 30px;
      }
      [data-slide="19"] .b-kicker {
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 10px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: .08em;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="19"] .b-kicker.amber { background: var(--amber-soft); color: var(--amber); }
      [data-slide="19"] .b-kicker.blue { background: var(--blue-soft); color: var(--blue); }
      [data-slide="19"] .b-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 24px;
        line-height: 1;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="19"] .b-head .pill { margin-left: auto; font-size: 12.5px; padding: 5px 11px; }

      /* left: annotation scarcity */
      [data-slide="19"] .anno-visual {
        flex: 0 0 auto;
        margin-top: 14px;
        padding: 12px 14px 10px;
        border-radius: 13px;
        background: #F8FAFD;
        border: 1px solid var(--line);
      }
      [data-slide="19"] .anno-visual svg { width: 100%; height: auto; display: block; }
      [data-slide="19"] .av-label { font-family: var(--sans); font-size: 13px; font-weight: 600; fill: var(--gray); }
      [data-slide="19"] .av-small { font-family: var(--sans); font-size: 12px; fill: var(--gray); }
      [data-slide="19"] .av-blue { font-family: var(--sans); font-size: 12.5px; font-weight: 700; fill: var(--blue); }
      [data-slide="19"] .av-red { font-family: var(--sans); font-size: 12.5px; font-weight: 700; fill: var(--red); }
      [data-slide="19"] .reason-list {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 13px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      [data-slide="19"] .reason {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 11px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 14.5px;
        line-height: 1.45;
        color: #35415C;
      }
      [data-slide="19"] .reason b { color: var(--ink); font-weight: 600; }
      [data-slide="19"] .reason .rno {
        flex: 0 0 auto;
        width: 23px;
        height: 23px;
        border-radius: 7px;
        background: var(--amber);
        color: #fff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: var(--serif);
        font-size: 14px;
        font-weight: 700;
        line-height: 1;
      }
      [data-slide="19"] .disc-note {
        flex: 0 0 auto;
        margin-top: 12px;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--amber-soft);
        border: 1px dashed #E4C48F;
        font-size: 13px;
        line-height: 1.42;
        color: #6A4A1F;
      }
      [data-slide="19"] .disc-note b { color: #7A4A06; font-weight: 600; }

      /* right: wet lab pipeline */
      [data-slide="19"] .lab-body {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 13px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 232px;
        gap: 14px;
      }
      [data-slide="19"] .pipeline {
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      [data-slide="19"] .pipe-step {
        flex: 1 1 0;
        min-height: 0;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 8px 11px;
        border-radius: 11px;
        background: #F8FAFD;
        border: 1px solid var(--line);
      }
      [data-slide="19"] .pipe-step.hot {
        background: #FFF7F5;
        border-color: #F0C8BF;
      }
      [data-slide="19"] .step-ico {
        flex: 0 0 38px;
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: var(--blue-soft);
        color: var(--blue);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      [data-slide="19"] .pipe-step.hot .step-ico {
        background: var(--red-soft);
        color: var(--red);
      }
      [data-slide="19"] .step-ico svg { width: 23px; height: 23px; display: block; }
      [data-slide="19"] .step-txt { min-width: 0; }
      [data-slide="19"] .step-no {
        display: inline-block;
        margin-right: 6px;
        font-family: 'Inter', monospace;
        font-size: 12px;
        font-weight: 700;
        color: var(--blue);
      }
      [data-slide="19"] .pipe-step.hot .step-no { color: var(--red); }
      [data-slide="19"] .step-name {
        display: inline;
        font-size: 16px;
        font-weight: 700;
        line-height: 1.25;
        color: var(--ink);
      }
      [data-slide="19"] .step-desc {
        margin-top: 3px;
        font-size: 12.5px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="19"] .lab-photo {
        position: relative;
        min-height: 0;
        border-radius: 13px;
        overflow: hidden;
        border: 1px solid var(--line);
        background-image: url('assets/images/p15-lab-robot.jpg');
        background-color: #DCE3EF;
      }
      [data-slide="19"] .lab-photo::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(15, 26, 56, .04) 25%, rgba(15, 26, 56, .78) 100%);
      }
      [data-slide="19"] .lab-photo .ph-tag {
        position: absolute;
        left: 10px;
        top: 10px;
        z-index: 1;
        padding: 5px 9px;
        border-radius: 7px;
        background: rgba(15, 26, 56, .72);
        color: #fff;
        font-size: 11px;
        font-weight: 600;
        line-height: 1;
      }
      [data-slide="19"] .lab-photo .ph-cap {
        position: absolute;
        left: 11px;
        right: 11px;
        bottom: 10px;
        z-index: 1;
        color: #fff;
        font-size: 12px;
        line-height: 1.4;
      }
      [data-slide="19"] .lab-photo .ph-cap b {
        display: block;
        margin-bottom: 2px;
        font-size: 13px;
        font-weight: 600;
      }
      [data-slide="19"] .lab-photo .ph-cap small {
        font-size: 10px;
        color: rgba(255, 255, 255, .72);
      }
      [data-slide="19"] .lab-foot {
        flex: 0 0 auto;
        margin-top: 11px;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 13px;
        line-height: 1.42;
        color: var(--gray);
      }
      [data-slide="19"] .lab-foot b { color: var(--ink); font-weight: 600; }

      /* ---------- bottom: time gap ---------- */
      [data-slide="19"] .gap-card {
        flex: 0 0 232px;
        padding: 15px 22px 16px;
        border-radius: 16px;
        background: #fff;
        border: 1px solid var(--line);
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      [data-slide="19"] .gap-head {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 14px;
        height: 32px;
      }
      [data-slide="19"] .gap-title {
        font-family: var(--serif);
        font-weight: 700;
        font-size: 24px;
        line-height: 1;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="19"] .gap-title span {
        margin-left: 8px;
        font-family: var(--sans);
        font-size: 13px;
        font-weight: 600;
        color: var(--gray);
      }
      [data-slide="19"] .harsh {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        height: 34px;
        padding: 0 16px;
        border-radius: 8px;
        background: linear-gradient(100deg, #D9482F, #B02A1D);
        color: #fff;
        font-size: 17px;
        font-weight: 700;
        white-space: nowrap;
        box-shadow: 0 7px 16px rgba(188, 51, 37, .24);
        transform: rotate(-1deg);
      }
      [data-slide="19"] .gap-rows {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: 9px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      [data-slide="19"] .gap-row {
        display: flex;
        align-items: stretch;
        gap: 14px;
        min-height: 0;
      }
      [data-slide="19"] .gap-row.small { flex: 0 0 38px; }
      [data-slide="19"] .gap-row.big { flex: 1 1 auto; }
      [data-slide="19"] .gap-lab {
        flex: 0 0 300px;
        display: flex;
        align-items: center;
        gap: 11px;
        min-width: 0;
      }
      [data-slide="19"] .gap-dot {
        flex: 0 0 10px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }
      [data-slide="19"] .gap-dot.blue { background: var(--blue); }
      [data-slide="19"] .gap-dot.red { background: var(--red); }
      [data-slide="19"] .gap-name {
        font-size: 16.5px;
        font-weight: 700;
        line-height: 1.2;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="19"] .gap-name small {
        margin-left: 6px;
        font-size: 12px;
        font-weight: 500;
        color: var(--gray);
      }
      [data-slide="19"] .gap-sub {
        margin-top: 3px;
        font-size: 12px;
        line-height: 1.3;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="19"] .gap-track {
        position: relative;
        flex: 1 1 auto;
        min-width: 0;
        border-radius: 12px;
        background: #F3F5FA;
        border: 1px dashed #D3DAE8;
        display: flex;
        align-items: center;
      }
      [data-slide="19"] .gap-bar.ai {
        width: 74px;
        height: 24px;
        margin-left: 6px;
        border-radius: 8px;
        background: linear-gradient(90deg, #0B6AE9, #3E8FF2);
        box-shadow: 0 4px 10px rgba(11, 106, 233, .26);
      }
      [data-slide="19"] .gap-tag {
        flex: 0 0 auto;
        margin-left: 12px;
        font-size: 18px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="19"] .gap-tag.blue { color: var(--blue); }
      [data-slide="19"] .gap-tag small {
        margin-left: 6px;
        font-size: 12.5px;
        font-weight: 500;
        color: var(--gray);
      }
      [data-slide="19"] .gap-bar.bio {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 12px;
        background: linear-gradient(90deg, #D9482F 0%, #BC3325 52%, #8E241A 100%);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 0 20px;
        box-shadow: 0 10px 22px rgba(188, 51, 37, .24), inset 0 1px 0 rgba(255, 255, 255, .2);
        overflow: hidden;
      }
      [data-slide="19"] .gap-bar.bio::before {
        content: '';
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(90deg, rgba(255, 255, 255, .07) 0 2px, transparent 2px 46px);
        pointer-events: none;
      }
      [data-slide="19"] .bio-step {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 18px;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="19"] .bio-step i { font-style: normal; opacity: .8; font-weight: 400; }
      [data-slide="19"] .bio-time {
        position: relative;
        z-index: 1;
        padding: 6px 13px;
        border-radius: 8px;
        background: rgba(15, 26, 56, .3);
        border: 1px solid rgba(255, 255, 255, .28);
        font-family: var(--serif);
        font-size: 23px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="19"].is-active .gap-bar.bio {
        animation: s19-stretch 2.5s cubic-bezier(.22, .8, .24, 1) both;
        animation-delay: .35s;
      }
      @keyframes s19-stretch {
        from { clip-path: inset(0 100% 0 0 round 12px); }
        to   { clip-path: inset(0 0 0 0 round 12px); }
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">支线 · 我们的判断 02 · 验证瓶颈</div>
          <h1 class="slide-title">真正卡住落地的是验证：缺一台高效的<span class="hl-amber">“生物编译器”</span></h1>
          <div class="premise">
            论文 <b>Discussion 也承认：生成之后仍需要 in silico 筛选 + 实验验证</b>。AI 写序列只要几分钟，把它变成活细胞里可测的功能却要数周至数月。
          </div>
        </div>

        <div class="content">
          <div class="top-grid">
            <!-- LEFT: annotation scarcity -->
            <div class="b-card" data-anim="rise" style="--d:.06s">
              <div class="b-head">
                <span class="b-kicker amber">瓶颈 1 · 功能标注稀缺</span>
                <span class="b-title">能用的“标准答案”太少</span>
                <span class="pill pill-amber">专家 + 湿实验都贵</span>
              </div>

              <div class="anno-visual">
                <svg viewBox="0 0 660 176" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                  <text x="4" y="18" class="av-label">自然界微生物基因：绝大多数功能未知</text>
                  <rect x="4" y="30" width="652" height="54" rx="12" fill="#EEF1F6" stroke="#D8DEEA" stroke-width="1.5"/>
                  <rect x="4" y="30" width="72" height="54" rx="12" fill="#0B6AE9"/>
                  <path d="M 76 30 H 656 V 84 H 76 Z" fill="none"/>
                  <path d="M 110 57 H 640" stroke="#C6CEDD" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/>
                  <text x="40" y="64" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">少数</text>
                  <text x="360" y="63" text-anchor="middle" font-size="15" font-weight="600" fill="#5E687C">人类自己也没研究明白“它是干嘛的”</text>
                  <path d="M 40 90 L 40 112" stroke="#0B6AE9" stroke-width="1.5" stroke-dasharray="3 3"/>
                  <text x="4" y="132" class="av-blue">已有可靠功能标注（需专家解读 + 湿实验验证）</text>
                  <text x="4" y="158" class="av-red">→ 缺少足够的“序列 ↔ 功能”对照，筛选与训练都缺监督信号</text>
                </svg>
              </div>

              <div class="reason-list">
                <div class="reason">
                  <span class="rno">1</span>
                  <div><b>功能标签靠人 + 实验堆出来：</b>精确标注依赖专家解读与湿实验验证，成本高、速度慢，覆盖不了海量未知序列。</div>
                </div>
                <div class="reason">
                  <span class="rno">2</span>
                  <div><b>没有现成的“序列 ↔ 功能”词典：</b>绝大多数微生物基因连人类都没研究明白，很难直接做语义对齐或大规模监督。</div>
                </div>
                <div class="reason">
                  <span class="rno">3</span>
                  <div><b>生成后仍要筛：</b>模型吐出几万条候选，只能先用脚本做 in silico 粗筛，再挑少量送进湿实验。</div>
                </div>
              </div>

              <div class="disc-note">
                <b>论文 Discussion：</b>方法产出之后仍需要 in silico 筛选与实验验证；这说明瓶颈在验证侧，而不在生成侧。
              </div>
            </div>

            <!-- RIGHT: wet lab pipeline -->
            <div class="b-card" data-anim="rise" style="--d:.14s">
              <div class="b-head">
                <span class="b-kicker blue">瓶颈 2 · 湿实验慢、贵</span>
                <span class="b-title">合成 → 转菌 → 养大 → 测活</span>
                <span class="pill pill-red">每一步都要真钱真时间</span>
              </div>

              <div class="lab-body">
                <div class="pipeline">
                  ${STEPS.map((s, i) => `
                    <div class="pipe-step${i === 3 ? ' hot' : ''}" data-anim="left" style="--d:${0.18 + i * 0.08}s">
                      <span class="step-ico">${STEP_ICON(s.n)}</span>
                      <div class="step-txt">
                        <span class="step-no">0${s.n}</span><span class="step-name">${s.t}</span>
                        <div class="step-desc">${s.d}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
                <div class="lab-photo" data-anim="fade" style="--d:.34s">
                  <span class="ph-tag">实拍 · 自动化设备</span>
                  <div class="ph-cap">
                    <b>合成与移液，全靠真机器真耗材</b>
                    <small>图源：Wikimedia Commons</small>
                  </div>
                </div>
              </div>

              <div class="lab-foot">
                <b>论文里的现实流程：</b>模型吐出几万条序列 → 人类写脚本粗筛 → 花钱合成真实 DNA → 放进大肠杆菌养着测活。
              </div>
            </div>
          </div>

          <!-- BOTTOM: time & cost gap -->
          <div class="gap-card" data-anim="rise" style="--d:.24s">
            <div class="gap-head">
              <div class="gap-title">时间与成本鸿沟<span>同一批候选序列 · 同一把尺</span></div>
              <div class="harsh">卡住落地的是验证，不是生成器</div>
            </div>
            <div class="gap-rows">
              <div class="gap-row small">
                <div class="gap-lab">
                  <span class="gap-dot blue"></span>
                  <div>
                    <div class="gap-name">AI 生成 1 万条序列<small>显卡上接龙输出</small></div>
                  </div>
                </div>
                <div class="gap-track">
                  <div class="gap-bar ai" data-anim="growX" style="--d:.1s"></div>
                  <span class="gap-tag blue" data-anim="fade" style="--d:.35s">GPU 几分钟</span>
                </div>
              </div>

              <div class="gap-row big">
                <div class="gap-lab">
                  <span class="gap-dot red"></span>
                  <div>
                    <div class="gap-name">生物编译器<small>把虚拟字符变成真蛋白</small></div>
                    <div class="gap-sub">合成、转菌、养大、测活：每一步都慢、都贵</div>
                  </div>
                </div>
                <div class="gap-track">
                  <div class="gap-bar bio">
                    <span class="bio-step">化学合成 DNA <i>→</i> 转菌 <i>→</i> 养大 <i>→</i> 测活</span>
                    <span class="bio-time">数周至数月 · 烧钱如流水</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
