/* ============================================================
   Slide 02 · 一句话破题 + Evo 1.5 模型家底
   ============================================================ */
DECK.define({
  id: 2,
  section: 'PART 01 · 他们做出了什么',
  title: '只靠 1D 接龙，写出能干活的新基因',
  steps: 0,
  css: `
    [data-slide="2"] .flow-strip {
      display: flex;
      align-items: center;
      gap: 16px;
      height: 84px;
      padding: 0 18px;
      border: 1px solid var(--line);
      border-radius: 14px;
      background: #fff;
      box-shadow: var(--shadow-sm);
    }
    [data-slide="2"] .flow-node {
      display: flex;
      align-items: center;
      gap: 10px;
      height: 54px;
      padding: 0 16px;
      border-radius: 10px;
      font-size: 18px;
      font-weight: 600;
      white-space: nowrap;
    }
    [data-slide="2"] .flow-node.dna {
      background: var(--soft);
      border: 1px solid var(--line);
      color: var(--ink);
      min-width: 330px;
    }
    [data-slide="2"] .flow-node.gene {
      background: var(--green-soft);
      border: 1px solid #BFE3D1;
      color: var(--green);
      font-size: 20px;
    }
    [data-slide="2"] .flow-arrow {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      color: var(--gray);
      font-size: 13px;
      position: relative;
      min-width: 220px;
    }
    [data-slide="2"] .flow-arrow .line {
      position: relative;
      width: 100%;
      height: 2px;
      background: var(--blue);
      border-radius: 2px;
    }
    [data-slide="2"] .flow-arrow .line::after {
      content: '';
      position: absolute;
      right: -1px;
      top: -5px;
      border-left: 10px solid var(--blue);
      border-top: 6px solid transparent;
      border-bottom: 6px solid transparent;
    }
    [data-slide="2"] .flow-arrow .lbl {
      font-weight: 600;
      color: var(--blue);
      letter-spacing: .01em;
    }
    [data-slide="2"] .flow-strip .pill {
      margin-left: auto;
      flex: 0 0 auto;
    }
    [data-slide="2"] .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-top: 18px;
      height: calc(100% - 102px);
    }
    [data-slide="2"] .panel {
      position: relative;
      padding: 22px 26px 20px;
      overflow: hidden;
    }
    [data-slide="2"] .panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    [data-slide="2"] .panel-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 26px;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="2"] .panel-kicker {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--gray-2);
    }
    /* ---------- left: base model ---------- */
    [data-slide="2"] .base-wrap {
      position: relative;
      margin-top: 16px;
      height: 258px;
    }
    [data-slide="2"] .model-core {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      width: 290px;
      height: 118px;
      border-radius: 18px;
      background: linear-gradient(135deg, #0F1A38, #1B2B74);
      color: #fff;
      box-shadow: 0 16px 32px rgba(15, 26, 56, .25);
      z-index: 3;
    }
    [data-slide="2"] .model-core .name {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 30px;
      letter-spacing: .01em;
    }
    [data-slide="2"] .model-core .sub {
      font-size: 14px;
      color: #9DB9FF;
      letter-spacing: .06em;
      font-weight: 400;
    }
    [data-slide="2"] .cap-node {
      position: absolute;
      width: 246px;
      padding: 12px 14px;
      border-radius: 12px;
      font-size: 16px;
      line-height: 1.3;
      font-weight: 600;
      text-align: center;
      background: #fff;
      border: 1.5px solid var(--line);
      color: var(--gray-2);
    }
    [data-slide="2"] .cap-node.locked {
      border-style: dashed;
      background: #F8F9FC;
      text-decoration: line-through;
      text-decoration-color: rgba(138, 147, 166, .7);
    }
    [data-slide="2"] .cap-node.locked .x {
      display: inline-block;
      margin-left: 6px;
      color: var(--red);
      font-weight: 700;
      text-decoration: none;
    }
    [data-slide="2"] .cap-node.lit {
      border-color: var(--green);
      background: var(--green-soft);
      color: var(--green);
      box-shadow: 0 0 0 4px rgba(14, 143, 98, .12);
    }
    [data-slide="2"] .cap-tl { left: 18px; top: 0; }
    [data-slide="2"] .cap-tr { right: 18px; top: 0; }
    [data-slide="2"] .cap-bl { left: 18px; bottom: 0; }
    [data-slide="2"] .cap-br { right: 18px; bottom: 0; }
    [data-slide="2"] .cap-mid {
      left: 50%;
      top: 0;
      transform: translateX(-50%);
    }
    [data-slide="2"] .base-foot {
      margin-top: 12px;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 10px;
      background: var(--soft);
      font-size: 16px;
      color: #35415C;
      line-height: 1.4;
    }
    [data-slide="2"] .base-foot b { color: var(--ink); font-weight: 600; }
    [data-slide="2"] .base-quote {
      margin-top: 12px;
      font-size: 15px;
      color: var(--gray);
      line-height: 1.5;
    }
    /* ---------- right: data funnel ---------- */
    [data-slide="2"] .data-wrap {
      margin-top: 14px;
      display: grid;
      grid-template-columns: 1fr 208px;
      gap: 14px;
      height: 292px;
    }
    [data-slide="2"] .funnel {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    [data-slide="2"] .funnel-keep {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 8px;
      padding: 14px 18px;
      border-radius: 14px;
      background: linear-gradient(135deg, rgba(14,143,156,.11), rgba(14,143,98,.10));
      border: 1.5px solid rgba(14, 143, 98, .35);
    }
    [data-slide="2"] .funnel-keep .lbl {
      font-size: 13px;
      font-weight: 600;
      letter-spacing: .12em;
      color: var(--green);
      text-transform: uppercase;
    }
    [data-slide="2"] .keep-row {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 19px;
      font-weight: 600;
      color: var(--ink);
    }
    [data-slide="2"] .keep-row .num {
      font-family: var(--serif);
      font-size: 34px;
      font-weight: 700;
      color: var(--green);
      min-width: 120px;
    }
    [data-slide="2"] .keep-row .desc { font-weight: 400; color: #35415C; font-size: 16px; }
    [data-slide="2"] .microbe-bar {
      display: flex;
      height: 30px;
      border-radius: 8px;
      overflow: hidden;
      background: #E9EEF6;
    }
    [data-slide="2"] .microbe-bar .seg-b {
      width: 68%;
      background: linear-gradient(90deg, #0E8F9C, #12A7A0);
      display: flex;
      align-items: center;
      padding-left: 10px;
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: .02em;
    }
    [data-slide="2"] .microbe-bar .seg-p {
      width: 32%;
      background: linear-gradient(90deg, #0E8F62, #44B384);
      display: flex;
      align-items: center;
      padding-left: 10px;
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    [data-slide="2"] .funnel-drop {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 13px 18px;
      border-radius: 14px;
      background: var(--red-soft);
      border: 1.5px dashed rgba(188, 51, 37, .42);
      color: var(--red);
    }
    [data-slide="2"] .funnel-drop .icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 2px solid var(--red);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 700;
      flex: 0 0 auto;
    }
    [data-slide="2"] .funnel-drop .t {
      font-size: 17px;
      font-weight: 600;
      line-height: 1.3;
    }
    [data-slide="2"] .funnel-drop .d {
      font-size: 13px;
      color: #8E3A30;
      font-weight: 400;
      margin-top: 2px;
    }
    [data-slide="2"] .data-imgs {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    [data-slide="2"] .data-img {
      position: relative;
      flex: 1;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid var(--line);
    }
    [data-slide="2"] .data-img.bact { background-image: url('assets/images/p02-bacteria.jpg'); }
    [data-slide="2"] .data-img.phage { background-image: url('assets/images/p02-phage.jpg'); }
    [data-slide="2"] .data-img span {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 4px 8px;
      border-radius: 6px;
      background: rgba(15, 26, 56, .82);
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: .02em;
    }
    [data-slide="2"] .data-note {
      margin-top: 12px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 15px;
      line-height: 1.45;
      color: #35415C;
      padding: 11px 14px;
      border-radius: 10px;
      background: var(--blue-soft);
      border: 1px solid var(--blue-line);
    }
    [data-slide="2"] .data-note b { color: var(--blue); font-weight: 600; }
    [data-slide="2"] .head-pill {
      display: flex;
      justify-content: flex-end;
      margin-top: -64px;
      pointer-events: none;
    }
    [data-slide="2"] .mini-cite {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid var(--blue-line);
      background: var(--blue-soft);
      color: var(--navy);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: .02em;
    }
    [data-slide="2"] .input-stream {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 12px;
      height: 54px;
      border-radius: 10px;
      background: #fff;
      border: 1px solid var(--line);
    }
    [data-slide="2"] .input-stream .seq {
      font-family: 'Inter', monospace;
      font-size: 19px;
      font-weight: 600;
      letter-spacing: .08em;
      color: var(--ink);
      white-space: nowrap;
    }
    [data-slide="2"] .input-stream .seq b { color: var(--blue); }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · 原团队到底做出了什么</div>
        <h1 class="slide-title">只靠 1D 接龙，写出能在活细菌里干活的<strong class="hl">全新基因</strong></h1>
        <div class="premise">
          不微调 · 无 3D 结构输入 · 不做自然语言指令对齐 —— 只给一段已知 DNA，让模型往下续写
        </div>
      </div>

      <div class="content">
        <div class="head-pill">
          <span class="mini-cite" data-shared-id="shared-subtitle-pill">Nature 649 (2026) · 2025-11 在线 · Evo 1.5 · Stanford &amp; Arc Institute</span>
        </div>

        <div class="flow-strip">
          <div class="flow-node dna">
            <span style="font-size: 14px; color: var(--gray); font-weight: 400;">已知上下文</span>
            <span class="input-stream" data-shared-id="shared-dna-ribbon" style="border:none; height:auto; padding:0;">
              <span class="seq"><b>A</b>T<b>G</b>C<b>G</b>A<b>T</b>A<b>C</b>T<b>G</b>A<b>C</b>G<b>T</b>C</span>
            </span>
          </div>
          <div class="flow-arrow">
            <span class="line" data-anim="growX"></span>
            <span class="lbl">只靠接龙猜下一个字母 · 无 3D · 无微调</span>
          </div>
          <div class="flow-node gene" data-anim="pop" style="--d:.55s">
            <span>全新的活体功能基因</span>
          </div>
          <span class="pill pill-blue">Evo 1.5</span>
        </div>

        <div class="two-col">
          <!-- LEFT: base model -->
          <div class="card panel">
            <div class="panel-head">
              <div class="panel-title">毛坯 Base 模型：只会猜下一个字母</div>
              <div class="panel-kicker">MODEL STATE</div>
            </div>
            <div class="base-wrap">
              <div class="cap-node lit cap-mid" data-anim="pulse">预训练：猜下一个 A / T / C / G</div>
              <div class="cap-node locked cap-tl"><span>指令微调 SFT</span><span class="x">✕</span></div>
              <div class="cap-node locked cap-tr"><span>强化学习 RL</span><span class="x">✕</span></div>
              <div class="cap-node locked cap-bl"><span>3D 结构输入</span><span class="x">✕</span></div>
              <div class="cap-node locked cap-br"><span>特定任务微调</span><span class="x">✕</span></div>
              <div class="model-core" data-shared-id="shared-base-node">
                <div class="name">Evo 1.5</div>
                <div class="sub">BASE MODEL · 7B · 1D DNA</div>
              </div>
            </div>
            <div class="base-foot">
              <span class="badge-num" style="width:34px;height:34px;font-size:17px;border-radius:9px;">1</span>
              <span>只教了一件事：<b>看到前面一串 A/T/C/G，猜下一个是什么</b>。</span>
            </div>
            <div class="base-quote">
              它没听过人类指令，没有针对某类蛋白“开小灶”，也没见过任何蛋白质的立体长相。
            </div>
          </div>

          <!-- RIGHT: data funnel -->
          <div class="card panel">
            <div class="panel-head">
              <div class="panel-title">训练数据：只读微生物的 1D 序列</div>
              <div class="panel-kicker">TRAINING CORPUS</div>
            </div>
            <div class="data-wrap">
              <div class="funnel">
                <div class="funnel-keep" data-shared-id="shared-microbe-bar">
                  <div class="lbl">保留 · 纯 1D 序列</div>
                  <div class="keep-row">
                    <span class="num">8 万</span>
                    <span>种细菌与古菌</span>
                    <span class="desc">完整基因组</span>
                  </div>
                  <div class="keep-row">
                    <span class="num">200 万+</span>
                    <span>噬菌体 / 质粒</span>
                    <span class="desc">专门感染细菌的病毒与质粒</span>
                  </div>
                  <div class="microbe-bar">
                    <div class="seg-b">细菌与古菌</div>
                    <div class="seg-p">噬菌体 / 质粒</div>
                  </div>
                </div>
                <div class="funnel-drop" data-anim="rise" style="--d:.25s">
                  <span class="icon">✕</span>
                  <div>
                    <div class="t">感染人类 / 动植物的病毒</div>
                    <div class="d">数据清洗时刻意剔除，出于生物安全考虑</div>
                  </div>
                </div>
              </div>
              <div class="data-imgs">
                <div class="data-img img-cover bact"><span>细菌 · 8 万种</span></div>
                <div class="data-img img-cover phage"><span>噬菌体 · 200 万+</span></div>
              </div>
            </div>
            <div class="data-note">
              <span class="pill pill-blue" style="flex:0 0 auto;">安全剔除</span>
              <span>模型只读过<b>微生物世界</b>的 DNA；人类与动植物病毒序列在训练前就被移除。</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
