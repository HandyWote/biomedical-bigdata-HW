/* ============================================================
   Slide 12 · 拆解 3【技术取舍】Evo 1.0 → 1.5 → 2.0 演进视角
   ============================================================ */
DECK.define({
  id: 12,
  section: 'PART 02 · 拆解 3 · 工程取舍与演进',
  title: '从 Evo 1.0 → 1.5 → 2.0：先缩回 8K，再扩到 100 万',
  steps: 0,
  css: `
    [data-slide="12"] .slide-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 24px;
    }
    [data-slide="12"] .head-main {
      flex: 1 1 auto;
      min-width: 0;
    }
    [data-slide="12"] .topic-card {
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
    [data-slide="12"] .topic-card::before {
      content: '';
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 5px;
      background: #E8730C;
    }
    [data-slide="12"] .topic-kicker {
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: #B86A05;
    }
    [data-slide="12"] .topic-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 28px;
      line-height: 1.15;
      color: #7A4400;
    }
    [data-slide="12"] .topic-sub {
      font-size: 14px;
      line-height: 1.4;
      color: #8A5A1E;
    }

    [data-slide="12"] .content {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    [data-slide="12"] .timeline {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
    }
    [data-slide="12"] .ver {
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
    [data-slide="12"] .ver::before {
      content: '';
      position: absolute;
      left: 0; top: 0; right: 0;
      height: 6px;
      background: var(--vc, var(--blue));
    }
    [data-slide="12"] .ver.v1 { --vc: #0B6AE9; }
    [data-slide="12"] .ver.v15 { --vc: #B86A05; }
    [data-slide="12"] .ver.v2 { --vc: #0E8F62; }

    [data-slide="12"] .ver-head {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    [data-slide="12"] .ver-date {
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
    [data-slide="12"] .ver-tag {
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
    [data-slide="12"] .ver.v1 .ver-tag { background: var(--blue-soft); color: var(--blue); }
    [data-slide="12"] .ver.v15 .ver-tag { background: var(--amber-soft); color: var(--amber); }
    [data-slide="12"] .ver.v2 .ver-tag { background: var(--green-soft); color: var(--green); }

    [data-slide="12"] .ver-name {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 42px;
      line-height: 1.05;
      color: var(--ink);
      letter-spacing: .01em;
    }
    [data-slide="12"] .ver-sub {
      font-size: 16px;
      color: var(--gray);
      line-height: 1.4;
    }
    [data-slide="12"] .ver-kpi {
      display: flex;
      align-items: baseline;
      gap: 11px;
      padding: 16px 20px;
      border-radius: 12px;
      background: var(--soft);
      border: 1px solid var(--line);
    }
    [data-slide="12"] .ver-kpi .n {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 42px;
      line-height: 1;
      color: var(--vc);
    }
    [data-slide="12"] .ver-kpi .u {
      font-size: 18px;
      font-weight: 600;
      color: var(--ink);
    }
    [data-slide="12"] .ver-kpi .plus {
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

    [data-slide="12"] .ver-points {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    [data-slide="12"] .ver-points li {
      position: relative;
      padding-left: 22px;
      font-size: 18px;
      line-height: 1.55;
      color: #35415C;
    }
    [data-slide="12"] .ver-points li::before {
      content: '';
      position: absolute;
      left: 3px;
      top: 12px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--vc);
    }
    [data-slide="12"] .ver-points li .k {
      display: block;
      font-weight: 700;
      color: var(--ink);
      font-size: 19px;
      margin-bottom: 4px;
    }
    [data-slide="12"] .ver-points b { color: var(--ink); font-weight: 600; }

    [data-slide="12"] .concl {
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
    [data-slide="12"] .concl .mark {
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
    [data-slide="12"] .concl .t {
      font-size: 19px;
      font-weight: 600;
      line-height: 1.5;
      letter-spacing: .005em;
    }
    [data-slide="12"] .concl .t b { color: #FFD36A; font-weight: 700; }
    [data-slide="12"] .concl .t .arrow { color: #8DB7FF; font-weight: 700; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="head-main">
          <div class="eyebrow">PART 02 · 拆解 3 · 工程取舍与演进</div>
          <h1 class="slide-title">从 <span class="hl-amber">Evo 1.0 → 1.5 → 2.0</span>：先缩回 8K，再扩到 100 万</h1>
          <div class="premise">
            并非“没钱 / 倒退”，而是<b>同架构下先控变量验证生成能力</b>，确认可行后再投钱扩充上下文的科研工程节奏。
          </div>
        </div>
        <div class="topic-card" data-shared-id="shared-topic-3">
          <div class="topic-kicker">TOPIC 03 · 拆解 3</div>
          <div class="topic-title">技术取舍</div>
          <div class="topic-sub">先缩回 8K 加量验证生成，验证成功后再扩容到 1M Token</div>
        </div>
      </div>

      <div class="content">
        <div class="timeline">
          <!-- Evo 1.0 -->
          <div class="ver v1" data-anim="rise" style="--d:.05s">
            <div class="ver-head">
              <span class="ver-date">2024.11 · Science 封面</span>
              <span class="ver-tag">初代验证</span>
            </div>
            <div class="ver-name">Evo 1.0</div>
            <div class="ver-sub">解决单碱基长序列算力爆炸，验证全基因组尺度表征</div>
            <div class="ver-kpi"><span class="n">131K</span><span class="u">上下文窗口（字母）</span></div>
            <ul class="ver-points">
              <li><span class="k">架构</span><b>StripedHyena 混合架构</b>（29 层 Hyena + 3 层注意力）。</li>
              <li><span class="k">定位</span>验证<b>全基因组尺度的表征与预测能力</b>，主要覆盖<b>原核生物与噬菌体</b>。</li>
            </ul>
          </div>

          <!-- Evo 1.5 -->
          <div class="ver v15" data-anim="rise" style="--d:.18s">
            <div class="ver-head">
              <span class="ver-date">2025.11 在线 / 2026.01 刊出</span>
              <span class="ver-tag">本期拆解</span>
            </div>
            <div class="ver-name">Evo 1.5</div>
            <div class="ver-sub">刻意收缩窗口，换取稳健生成</div>
            <div class="ver-kpi"><span class="n">8K</span><span class="u">上下文窗口</span><span class="plus">+50% 数据</span></div>
            <ul class="ver-points">
              <li><span class="k">为何收缩</span>仅有 <b>3 层注意力</b>，窗口拉到 131K 易<b>注意力涣散</b>，邻居配套信号被噪音淹没。</li>
              <li><span class="k">战略意图</span>在同架构下加大样本量、聚焦局部 <b>8K 舒适区</b>，低成本验证 <b>de novo 基因生成</b>是否可行。</li>
            </ul>
          </div>

          <!-- Evo 2.0 -->
          <div class="ver v2" data-anim="rise" style="--d:.31s">
            <div class="ver-head">
              <span class="ver-date">2026.03 · Nature（最新进展）</span>
              <span class="ver-tag">全面扩容</span>
            </div>
            <div class="ver-name">Evo 2.0</div>
            <div class="ver-sub">验证生成路线可行后，团队确实投钱弄了更大的模型</div>
            <div class="ver-kpi"><span class="n">100 万</span><span class="u">Token 超长上下文</span></div>
            <ul class="ver-points">
              <li><span class="k">路径兑现</span>在 <b>Evo 1.5 验证生成路线可行</b>后，才重金推进到超长上下文。</li>
              <li><span class="k">突破</span>整合<b>病毒到人类全生命域</b>的多尺度特征，实现统一表征与建模。</li>
            </ul>
          </div>
        </div>

        <div class="concl" data-anim="fade" style="--d:.5s">
          <span class="mark">一句话结论</span>
          <div class="t">
            <b>131K → 8K 不是技术退步</b>：受限于算力选择 Hyena 混合架构 <span class="arrow">→</span> 发现长窗口注意力涣散 <span class="arrow">→</span> 先用 <b>Evo 1.5 (8K)</b> 集中火力验证“造出活基因” <span class="arrow">→</span> 验证成功后，再重金推进到 <b>Evo 2.0 (1M Token)</b>。
          </div>
        </div>
      </div>
    </div>
  `
});
