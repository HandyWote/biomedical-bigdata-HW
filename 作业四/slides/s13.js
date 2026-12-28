/* ============================================================
   Slide 13 · 拆解 3【技术取舍】Evo 1.0 → 1.5 → 2.0 演进视角
   ============================================================ */
DECK.define({
  id: 13,
  section: 'PART 02 · 拆解 3 · 工程取舍与演进',
  title: 'Evo 1.0 → 1.5 → 2.0：不是回缩，是 8K 分支加数据',
  steps: 0,
  css: `
    [data-slide="13"] .slide-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 24px;
    }
    [data-slide="13"] .head-main {
      flex: 1 1 auto;
      min-width: 0;
    }
    [data-slide="13"] .topic-card {
      flex: 0 0 264px;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
      padding: 16px 20px;
      border-radius: 14px;
      background: linear-gradient(135deg, #FFF7EA, #FDF0DC);
      border: 1.5px solid #E9C892;
      overflow: hidden;
    }
    [data-slide="13"] .topic-card::before {
      content: '';
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 5px;
      background: #E8730C;
    }
    [data-slide="13"] .topic-kicker {
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: #B86A05;
    }
    [data-slide="13"] .topic-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 28px;
      line-height: 1.15;
      color: #7A4400;
    }
    [data-slide="13"] .topic-sub {
      font-size: 14px;
      line-height: 1.4;
      color: #8A5A1E;
    }

    [data-slide="13"] .content {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    [data-slide="13"] .timeline {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
    }
    [data-slide="13"] .ver {
      position: relative;
      min-height: 0;
      padding: 26px 28px 26px;
      border-radius: 16px;
      border: 1px solid var(--line);
      background: #fff;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 18px;
      overflow: hidden;
    }
    [data-slide="13"] .ver::before {
      content: '';
      position: absolute;
      left: 0; top: 0; right: 0;
      height: 6px;
      background: var(--vc, var(--blue));
    }
    [data-slide="13"] .ver.v1 { --vc: #0B6AE9; }
    [data-slide="13"] .ver.v15 { --vc: #B86A05; }
    [data-slide="13"] .ver.v2 { --vc: #0E8F62; }

    [data-slide="13"] .ver-head {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    [data-slide="13"] .ver-date {
      display: inline-flex;
      align-items: center;
      height: 32px;
      padding: 0 13px;
      border-radius: 7px;
      background: var(--soft);
      border: 1px solid var(--line);
      font-family: 'Inter', monospace;
      font-size: 15px;
      font-weight: 700;
      color: var(--gray);
      white-space: nowrap;
    }
    [data-slide="13"] .ver-tag {
      display: inline-flex;
      align-items: center;
      height: 32px;
      padding: 0 13px;
      border-radius: 999px;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: .02em;
      white-space: nowrap;
    }
    [data-slide="13"] .ver.v1 .ver-tag { background: var(--blue-soft); color: var(--blue); }
    [data-slide="13"] .ver.v15 .ver-tag { background: var(--amber-soft); color: var(--amber); }
    [data-slide="13"] .ver.v2 .ver-tag { background: var(--green-soft); color: var(--green); }

    [data-slide="13"] .ver-name {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 42px;
      line-height: 1.05;
      color: var(--ink);
      letter-spacing: .01em;
    }
    [data-slide="13"] .ver-sub {
      font-size: 16px;
      color: var(--gray);
      line-height: 1.4;
    }
    [data-slide="13"] .ver-kpi {
      display: flex;
      align-items: baseline;
      gap: 11px;
      padding: 16px 20px;
      border-radius: 12px;
      background: var(--soft);
      border: 1px solid var(--line);
    }
    [data-slide="13"] .ver-kpi .n {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 42px;
      line-height: 1;
      color: var(--vc);
    }
    [data-slide="13"] .ver-kpi .u {
      font-size: 18px;
      font-weight: 600;
      color: var(--ink);
    }
    [data-slide="13"] .ver-kpi .plus {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      padding: 7px 18px;
      border-radius: 11px;
      background: var(--green-soft);
      border: 1.5px solid #BFE3D1;
      font-size: 34px;
      font-weight: 700;
      color: var(--green);
      white-space: nowrap;
    }

    [data-slide="13"] .ver-points {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    [data-slide="13"] .ver-points li {
      position: relative;
      padding-left: 22px;
      font-size: 18px;
      line-height: 1.55;
      color: #35415C;
    }
    [data-slide="13"] .ver-points li::before {
      content: '';
      position: absolute;
      left: 3px;
      top: 12px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--vc);
    }
    [data-slide="13"] .ver-points li .k {
      display: block;
      font-weight: 700;
      color: var(--ink);
      font-size: 19px;
      margin-bottom: 4px;
    }
    [data-slide="13"] .ver-points b { color: var(--ink); font-weight: 600; }

    [data-slide="13"] .concl {
      flex: 0 0 auto;
      padding: 18px 28px;
      border-radius: 14px;
      background: linear-gradient(90deg, #0F1A38, #1B2B74);
      color: #fff;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: 0 10px 22px rgba(15, 26, 56, .16);
    }
    [data-slide="13"] .concl .mark {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 44px;
      padding: 0 18px;
      border-radius: 10px;
      background: var(--amber);
      color: #fff;
      font-family: var(--serif);
      font-weight: 700;
      font-size: 22px;
      white-space: nowrap;
    }
    [data-slide="13"] .concl .t {
      font-size: 19px;
      font-weight: 600;
      line-height: 1.5;
      letter-spacing: .005em;
    }
    [data-slide="13"] .concl .t b { color: #FFD36A; font-weight: 700; }
    [data-slide="13"] .concl .t .arrow { color: #8DB7FF; font-weight: 700; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="head-main">
          <div class="eyebrow">PART 02 · 拆解 3 · 工程取舍与演进</div>
          <h1 class="slide-title">Evo <span class="hl-amber">1.0 → 1.5 → 2.0</span>：不是回缩，是 8K 分支加数据</h1>
          <div class="premise">
            先证明 8K 能扩到 131K，再固定 8K 加数据验证生成；确认路线后再扩到 100 万。Evo 1.5 不是从 131K 退回。
          </div>
        </div>
        <div class="topic-card" data-shared-id="shared-topic-3">
          <div class="topic-kicker">TOPIC 03 · 拆解 3</div>
          <div class="topic-title">技术取舍</div>
          <div class="topic-sub">8K 分支加数据 → 质量验证 → Evo 2 扩到 1M</div>
        </div>
      </div>

      <div class="content">
        <div class="timeline">
          <!-- Evo 1.0 -->
          <div class="ver v1" data-anim="rise" style="--d:.05s">
            <div class="ver-head">
              <span class="ver-date">2024.11 · Science</span>
              <span class="ver-tag">路线跑通</span>
            </div>
            <div class="ver-name">Evo 1.0</div>
            <div class="ver-sub">证明“8K 预训练 → 131K 扩展”这条路能跑通</div>
            <div class="ver-kpi"><span class="n">8K→131K</span><span class="u">上下文扩展</span></div>
            <ul class="ver-points">
              <li><span class="k">架构</span>StripedHyena 1：<b>32 层 = 29 Hyena + 3 注意力</b>（第 9/17/25 层）。</li>
              <li><span class="k">扩展</span>8K 预训练后，第二阶段用<b>线性位置插值</b>扩到 131K；两个版本都发布。</li>
              <li><span class="k">定位</span>全基因组尺度表征与预测，主要覆盖<b>原核生物和噬菌体</b>。</li>
            </ul>
          </div>

          <!-- Evo 1.5 -->
          <div class="ver v15" data-anim="rise" style="--d:.18s">
            <div class="ver-head">
              <span class="ver-date">2025.11 在线 / 2026.01 刊出</span>
              <span class="ver-tag">本期拆解</span>
            </div>
            <div class="ver-name">Evo 1.5</div>
            <div class="ver-sub">同一架构，8K 分支加数据，验证生成质量</div>
            <div class="ver-kpi"><span class="n">8K</span><span class="u">固定窗口</span><span class="plus">+50% 数据</span></div>
            <ul class="ver-points">
              <li><span class="k">数据</span>从 Evo 1 8K 继续训练：<b>315B → 470B token</b>（约 +50%，正文写 450B / Methods 写 470B）。</li>
              <li><span class="k">质量验证</span>基因补全：<b>rpoS 30% 提示恢复率 85%</b>，Evo 1 131K 为 65%；再做 trp 操纵子补全。</li>
              <li><span class="k">下游</span>通过补全后才做湿实验：抗 CRISPR 17%、解毒蛋白 50%、非编码 RNA。</li>
            </ul>
          </div>

          <!-- Evo 2.0 -->
          <div class="ver v2" data-anim="rise" style="--d:.31s">
            <div class="ver-head">
              <span class="ver-date">2026.03 在线 / 2026.04 刊出</span>
              <span class="ver-tag">全面扩容</span>
            </div>
            <div class="ver-name">Evo 2.0</div>
            <div class="ver-sub">换 StripedHyena 2，才把上下文扩到 100 万</div>
            <div class="ver-kpi"><span class="n">100 万</span><span class="u">上下文（bp）</span></div>
            <ul class="ver-points">
              <li><span class="k">架构</span><b>StripedHyena 2</b>：三种卷积算子（SE/MR/LI）+ 少量注意力。</li>
              <li><span class="k">扩容</span>8K 预训练 → 多阶段中期训练 → <b>1,048,576 bp</b>；7B/40B。</li>
              <li><span class="k">收益</span>40B、100 万上下文吞吐最高约 <b>3×</b>；整合病毒到人类全生命域数据。</li>
            </ul>
          </div>
        </div>

        <div class="concl" data-anim="fade" style="--d:.5s">
          <span class="mark">事实 / 推断</span>
          <div class="t">
            <b>事实：</b>Evo 1.5 是在 8K 分支加数据，不是从 131K 退回；论文没有解释为何不用 131K。<br>
            <b>合理推断：</b>131K 继续训练成本高、基因级任务 8K 够用、固定窗口便于控制变量。<b>“注意力涣散”目前只是猜测，不能写成结论。</b>
          </div>
        </div>
      </div>
    </div>
  `
});
