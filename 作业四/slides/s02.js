/* ============================================================
   Slide 02 · 论文问题：只给一段碱基，能续写出有功能的新基因吗？
   ============================================================ */
DECK.define({
  id: 2,
  section: 'PART 01 · 论文问题',
  title: '不看 3D、不做微调：只给一段碱基，能续写出有功能的新基因吗？',
  steps: 0,
  css: `
    [data-slide="2"] .head-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }
    [data-slide="2"] .paper-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 15px;
      border-radius: 999px;
      border: 1px solid var(--blue-line);
      background: #EFF5FF;
      color: var(--navy);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: .01em;
      white-space: nowrap;
    }
    [data-slide="2"] .paper-pill .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--blue);
      flex: 0 0 auto;
    }
    [data-slide="2"] .paper-pill .sep { color: var(--gray-2); }
    [data-slide="2"] .paper-pill .venue { color: var(--blue); }

    [data-slide="2"] .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    [data-slide="2"] .q-flow {
      flex: 1 1 auto;
      min-height: 0;
      padding: 20px 24px 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      overflow: hidden;
    }
    [data-slide="2"] .flow-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    [data-slide="2"] .flow-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="2"] .flow-title b { color: var(--blue); }
    [data-slide="2"] .flow-sub {
      font-size: 14px;
      color: var(--gray);
      white-space: nowrap;
    }
    [data-slide="2"] .flow-track {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: 1.08fr 48px 1fr 48px 1fr 48px 1fr;
      align-items: stretch;
      gap: 0;
    }
    [data-slide="2"] .stage {
      min-width: 0;
      padding: 18px 18px 16px;
      border-radius: 14px;
      border: 1.5px solid var(--line);
      background: #fff;
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="2"] .stage.input {
      background: #F8FAFF;
      border-color: var(--blue-line);
    }
    [data-slide="2"] .stage.model {
      background: linear-gradient(145deg, #0F1A38, #1B2B74);
      border-color: #1B2B74;
      color: #fff;
      box-shadow: 0 12px 26px rgba(15, 26, 56, .20);
    }
    [data-slide="2"] .stage.output {
      background: #F4FBF7;
      border-color: #BFE3D1;
    }
    [data-slide="2"] .stage.verify {
      background: #FFF7EC;
      border-color: #EED3A8;
    }
    [data-slide="2"] .st-top {
      display: flex;
      align-items: center;
      gap: 9px;
    }
    [data-slide="2"] .st-no {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: var(--blue-soft);
      color: var(--blue);
      font-family: var(--serif);
      font-weight: 700;
      font-size: 17px;
      flex: 0 0 auto;
    }
    [data-slide="2"] .stage.model .st-no { background: rgba(110, 168, 255, .22); color: #B9D4FF; }
    [data-slide="2"] .stage.output .st-no { background: var(--green-soft); color: var(--green); }
    [data-slide="2"] .stage.verify .st-no { background: var(--amber-soft); color: var(--amber); }
    [data-slide="2"] .st-kicker {
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: .1em;
      text-transform: uppercase;
      color: var(--gray-2);
      white-space: nowrap;
    }
    [data-slide="2"] .stage.model .st-kicker { color: #8DB7FF; }
    [data-slide="2"] .st-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 25px;
      line-height: 1.18;
      color: var(--ink);
    }
    [data-slide="2"] .stage.model .st-title { color: #fff; }
    [data-slide="2"] .st-desc {
      font-size: 14.5px;
      line-height: 1.45;
      color: #4B5770;
    }
    [data-slide="2"] .stage.model .st-desc { color: #C7D5F5; }

    /* input DNA sequence bar — shared element */
    [data-slide="2"] .input-dna {
      margin-top: auto;
      padding: 12px 14px;
      border-radius: 11px;
      background: #fff;
      border: 1.5px solid var(--blue-line);
      box-shadow: 0 4px 12px rgba(11, 106, 233, .08);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    [data-slide="2"] .input-dna .seq-label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: .08em;
      color: var(--gray-2);
      text-transform: uppercase;
    }
    [data-slide="2"] .input-dna .seq-label b { color: var(--blue); }
    [data-slide="2"] .seq-bases {
      display: flex;
      gap: 4px;
      align-items: center;
    }
    [data-slide="2"] .seq-bases i {
      font-style: normal;
      width: 28px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 7px;
      font-family: 'Inter', monospace;
      font-weight: 700;
      font-size: 17px;
    }
    [data-slide="2"] .seq-bases i.a { color: #0B6AE9; background: #EAF1FE; border: 1px solid #C9DBFC; }
    [data-slide="2"] .seq-bases i.t { color: #0E8F62; background: #E6F5EE; border: 1px solid #BFE3D1; }
    [data-slide="2"] .seq-bases i.g { color: #B86A05; background: #FDF3E3; border: 1px solid #F3DFC0; }
    [data-slide="2"] .seq-bases i.c { color: #BC3325; background: #FBEBE8; border: 1px solid #F0CFC9; }
    [data-slide="2"] .seq-bases .cont {
      white-space: nowrap;
      margin-left: 2px;
      color: var(--blue);
      font-size: 15px;
      font-weight: 700;
      letter-spacing: .12em;
    }

    [data-slide="2"] .model-core {
      margin-top: auto;
      padding: 14px;
      border-radius: 12px;
      background: rgba(255, 255, 255, .09);
      border: 1px solid rgba(141, 183, 255, .30);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    [data-slide="2"] .model-core .big {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 30px;
      line-height: 1.05;
      color: #fff;
    }
    [data-slide="2"] .model-core .sub {
      font-size: 12.5px;
      color: #9DB9FF;
      letter-spacing: .04em;
    }

    [data-slide="2"] .output-dna {
      margin-top: auto;
      padding: 12px 14px;
      border-radius: 11px;
      background: #fff;
      border: 1.5px solid #BFE3D1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    [data-slide="2"] .output-dna .seq-label {
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: .08em;
      color: var(--green);
      text-transform: uppercase;
    }
    [data-slide="2"] .out-bases {
      font-family: 'Inter', monospace;
      font-size: 17px;
      font-weight: 700;
      letter-spacing: .12em;
      color: var(--green);
      white-space: nowrap;
    }
    [data-slide="2"] .out-bases span { color: var(--gray-2); }

    [data-slide="2"] .verify-visual {
      margin-top: auto;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 11px;
      background: #fff;
      border: 1.5px solid #EED3A8;
    }
    [data-slide="2"] .verify-visual svg { width: 42px; height: 42px; flex: 0 0 auto; color: var(--amber); }
    [data-slide="2"] .verify-visual .vv-text {
      font-size: 13px;
      line-height: 1.35;
      color: #6B4A17;
      font-weight: 600;
    }
    [data-slide="2"] .verify-visual .vv-text span { display: block; font-weight: 400; color: #8A6A3C; font-size: 12px; margin-top: 2px; }

    [data-slide="2"] .flow-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--blue);
      font-size: 24px;
      font-weight: 700;
    }
    [data-slide="2"] .flow-foot {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 14px;
      border-radius: 10px;
      background: var(--soft);
      border: 1px solid var(--line);
      font-size: 14.5px;
      line-height: 1.35;
      color: #35415C;
    }
    [data-slide="2"] .flow-foot b { color: var(--ink); font-weight: 600; }
    [data-slide="2"] .flow-foot .tag {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      height: 26px;
      padding: 0 10px;
      border-radius: 999px;
      background: var(--blue);
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .04em;
    }

    /* bottom constraints */
    [data-slide="2"] .constraints {
      flex: 0 0 246px;
      min-height: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr) 1.08fr;
      gap: 16px;
    }
    [data-slide="2"] .con-card {
      padding: 20px 22px;
      border-radius: 16px;
      border: 1px solid var(--line);
      background: #fff;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 9px;
      overflow: hidden;
    }
    [data-slide="2"] .con-card .no {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--red-soft);
      border: 1px solid rgba(188, 51, 37, .24);
      color: var(--red);
      font-family: var(--serif);
      font-weight: 700;
      font-size: 20px;
      flex: 0 0 auto;
    }
    [data-slide="2"] .con-card .ct {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.15;
      color: var(--ink);
    }
    [data-slide="2"] .con-card .cd {
      font-size: 15px;
      line-height: 1.5;
      color: #4B5770;
    }
    [data-slide="2"] .con-card .cd b { color: var(--ink); font-weight: 600; }
    [data-slide="2"] .only-card {
      padding: 20px 22px;
      border-radius: 16px;
      background: linear-gradient(140deg, #0F1A38, #1B2B74);
      color: #fff;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 12px 26px rgba(15, 26, 56, .20);
      overflow: hidden;
    }
    [data-slide="2"] .only-card .ok {
      display: inline-flex;
      align-items: center;
      align-self: flex-start;
      gap: 7px;
      height: 28px;
      padding: 0 11px;
      border-radius: 999px;
      background: rgba(110, 168, 255, .22);
      border: 1px solid rgba(141, 183, 255, .4);
      color: #B9D4FF;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .06em;
    }
    [data-slide="2"] .only-card .ot {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 27px;
      line-height: 1.16;
      color: #fff;
    }
    [data-slide="2"] .only-card .od {
      font-size: 14.5px;
      line-height: 1.45;
      color: #C7D5F5;
    }
    [data-slide="2"] .only-card .od b { color: #fff; font-weight: 600; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="head-top">
          <div class="eyebrow">PART 01 · 论文问题</div>
          <div class="paper-pill" data-shared-id="shared-paper-pill">
            <span class="dot"></span>
            <span>Nature 649, 749–758 (2026)</span>
            <span class="sep">·</span>
            <span class="venue">Evo 1.5</span>
            <span class="sep">·</span>
            <span>2025-11-19 在线</span>
            <span class="sep">·</span>
            <span>Stanford &amp; Arc Institute</span>
          </div>
        </div>
        <h1 class="slide-title">只给一段碱基序列，能续写出<span class="hl">有功能的新基因</span>吗？</h1>
        <div class="premise">
          论文问题：不依赖 3D 结构、不做任务微调，仅凭已知 DNA 上下文让模型往下续写，再把候选序列送进活细菌验证功能。
        </div>
      </div>

      <div class="content">
        <div class="card q-flow">
          <div class="flow-head">
            <div class="flow-title">论文要回答的核心问题：<b>只看一维字母，能不能写出真能干活的新基因？</b></div>
            <div class="flow-sub">输入序列 → 模型 → 输出序列 → 功能验证</div>
          </div>

          <div class="flow-track">
            <div class="stage input">
              <div class="st-top"><span class="st-no">1</span><span class="st-kicker">INPUT · 已知上下文</span></div>
              <div class="st-title">一段已知功能的 DNA</div>
              <div class="st-desc">从公开基因数据库取一段研究明白的功能基因，当作题干。</div>
              <div class="input-dna" data-shared-id="shared-dna-ribbon" aria-label="输入 DNA 序列条">
                <div class="seq-label"><span>已知 DNA 序列</span><b>5′ → 3′</b></div>
                <div class="seq-bases">
                  <i class="a">A</i><i class="t">T</i><i class="g">G</i><i class="c">C</i><i class="g">G</i><i class="a">A</i><i class="t">T</i><i class="a">A</i>
                  <span class="cont">→ 续写</span>
                </div>
              </div>
            </div>

            <div class="flow-arrow" aria-hidden="true">→</div>

            <div class="stage model">
              <div class="st-top"><span class="st-no">2</span><span class="st-kicker">MODEL · Evo 1.5</span></div>
              <div class="st-title">Evo 1.5 往下续写</div>
              <div class="st-desc">只学过“看到前面一串 A/T/C/G，猜下一个字母”，不看 3D 立体结构。</div>
              <div class="model-core">
                <span class="big">Evo 1.5</span>
                <span class="sub">BASE MODEL · 8K CONTEXT · 1D DNA</span>
              </div>
            </div>

            <div class="flow-arrow" aria-hidden="true">→</div>

            <div class="stage output">
              <div class="st-top"><span class="st-no">3</span><span class="st-kicker">OUTPUT · 新序列</span></div>
              <div class="st-title">续写出全新 DNA</div>
              <div class="st-desc">一次生成成千上万条后续序列，再筛掉长度不对、中途出现终止符号的候选。</div>
              <div class="output-dna">
                <div class="seq-label">De novo 候选序列</div>
                <div class="out-bases">ATGCGTACGTTAGCC<span> ···</span></div>
              </div>
            </div>

            <div class="flow-arrow" aria-hidden="true">→</div>

            <div class="stage verify">
              <div class="st-top"><span class="st-no">4</span><span class="st-kicker">VERIFY · 湿实验</span></div>
              <div class="st-title">塞进活细菌测功能</div>
              <div class="st-desc">把候选序列合成真 DNA，导入大肠杆菌，看它是否真的管用。</div>
              <div class="verify-visual">
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="24" cy="25" r="16"/>
                  <circle cx="24" cy="25" r="10" opacity=".5"/>
                  <circle cx="19" cy="22" r="2.1" fill="currentColor" stroke="none"/>
                  <circle cx="28" cy="19" r="1.6" fill="currentColor" stroke="none"/>
                  <circle cx="27" cy="30" r="2.2" fill="currentColor" stroke="none"/>
                  <circle cx="18" cy="30" r="1.5" fill="currentColor" stroke="none"/>
                </svg>
                <div class="vv-text">活细菌功能验证<span>只有真管用，才算回答了问题</span></div>
              </div>
            </div>
          </div>

          <div class="flow-foot">
            <span class="tag">一句话</span>
            <span>不看 3D 结构，只输入一段碱基序列，就能<b>续写下一段有功能的碱基序列</b>——这是论文全篇要回答的问题。</span>
          </div>
        </div>

        <div class="constraints">
          <div class="con-card">
            <span class="no">✕</span>
            <div class="ct">不看 3D 结构</div>
            <div class="cd">模型从头到尾<b>没见过任何蛋白质立体长相</b>，只读一维 DNA 字母串。</div>
          </div>
          <div class="con-card">
            <span class="no">✕</span>
            <div class="ct">不做指令微调</div>
            <div class="cd">不是 ChatGPT 式对话模型，<b>听不懂人类指令</b>，只做“猜下一个字母”。</div>
          </div>
          <div class="con-card">
            <span class="no">✕</span>
            <div class="ct">不做任务微调</div>
            <div class="cd">没有针对某类蛋白“开小灶”，也<b>没拿特定任务去专门微调</b>。</div>
          </div>
          <div class="only-card">
            <span class="ok">唯一会做的事</span>
            <div class="ot">看到前面的 A/T/C/G，猜下一个是什么</div>
            <div class="od">只做完<b>预训练</b>的毛坯 Base 模型：靠已知基因作为上下文，把瞎猜范围缩小。</div>
          </div>
        </div>
      </div>
    </div>
  `
});
