/* ============================================================
   Slide 04 · Results 任务地图
   ============================================================ */
DECK.define({
  id: 4,
  section: 'PART 01 · Results 任务地图',
  title: '四步任务链：验证仅靠基因组上下文，能否造出真能干活的新基因',
  steps: 0,
  css: `
    [data-slide="4"] .content {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    [data-slide="4"] .base-band {
      flex: 0 0 126px;
      min-height: 0;
      padding: 14px 20px;
      display: grid;
      grid-template-columns: 1fr 54px 1fr 1.28fr;
      align-items: center;
      gap: 0;
      overflow: hidden;
    }
    [data-slide="4"] .base-node {
      min-width: 0;
      height: 96px;
      padding: 12px 16px;
      border-radius: 12px;
      background: #F8FAFD;
      border: 1.5px solid var(--line);
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
    }
    [data-slide="4"] .base-node.now {
      background: linear-gradient(135deg, #0F1A38, #1B2B74);
      border-color: #1B2B74;
      color: #fff;
    }
    [data-slide="4"] .bn-top {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    [data-slide="4"] .bn-top b {
      font-family: var(--serif);
      font-size: 22px;
      font-weight: 700;
      line-height: 1;
      color: var(--ink);
    }
    [data-slide="4"] .base-node.now .bn-top b { color: #fff; }
    [data-slide="4"] .bn-top .tag {
      display: inline-flex;
      align-items: center;
      height: 22px;
      padding: 0 8px;
      border-radius: 999px;
      background: var(--blue-soft);
      color: var(--blue);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: .03em;
      white-space: nowrap;
    }
    [data-slide="4"] .base-node.now .bn-top .tag { background: rgba(110, 168, 255, .22); color: #B9D4FF; }
    [data-slide="4"] .bn-desc {
      font-size: 12.5px;
      line-height: 1.35;
      color: var(--gray);
    }
    [data-slide="4"] .base-node.now .bn-desc { color: #C7D5F5; }
    [data-slide="4"] .bn-desc b { color: var(--ink); font-weight: 600; }
    [data-slide="4"] .base-node.now .bn-desc b { color: #fff; }
    [data-slide="4"] .band-arrow {
      text-align: center;
      font-size: 24px;
      font-weight: 700;
      color: var(--blue);
    }
    [data-slide="4"] .purpose {
      min-width: 0;
      padding-left: 20px;
      border-left: 3px solid var(--blue);
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    [data-slide="4"] .purpose .pk {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .13em;
      text-transform: uppercase;
      color: var(--blue);
    }
    [data-slide="4"] .purpose .pt {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.18;
      color: var(--ink);
    }
    [data-slide="4"] .purpose .pd {
      font-size: 13px;
      line-height: 1.35;
      color: var(--gray);
    }

    [data-slide="4"] .chain {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: 1fr 30px 1fr 30px 1fr 30px 1fr;
      align-items: stretch;
    }
    [data-slide="4"] .res-card {
      position: relative;
      min-width: 0;
      padding: 18px 20px 16px;
      border-radius: 16px;
      border: 1px solid var(--line);
      border-top: 6px solid var(--rc, var(--blue));
      background: #fff;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow: hidden;
    }
    [data-slide="4"] .res-card.r1 { --rc: #0B6AE9; }
    [data-slide="4"] .res-card.r2 { --rc: #0E8F9C; }
    [data-slide="4"] .res-card.r3 { --rc: #B86A05; }
    [data-slide="4"] .res-card.r4 { --rc: #0E8F62; }
    [data-slide="4"] .res-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    [data-slide="4"] .res-tag {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: .06em;
      color: var(--rc);
      white-space: nowrap;
    }
    [data-slide="4"] .res-tag .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--rc);
    }
    [data-slide="4"] .res-page {
      font-family: 'Inter', var(--sans);
      font-size: 11.5px;
      font-weight: 600;
      color: var(--gray-2);
      white-space: nowrap;
    }
    [data-slide="4"] .res-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 28px;
      line-height: 1.16;
      color: var(--ink);
    }
    [data-slide="4"] .res-sub {
      font-size: 14.5px;
      line-height: 1.45;
      color: #4B5770;
      min-height: 42px;
    }
    [data-slide="4"] .res-visual {
      flex: 0 0 auto;
      min-height: 92px;
      padding: 10px 12px;
      border-radius: 11px;
      background: #F8FAFD;
      border: 1px solid var(--line);
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
    }
    [data-slide="4"] .res-metric {
      display: flex;
      align-items: baseline;
      gap: 7px;
    }
    [data-slide="4"] .res-metric .num {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 34px;
      line-height: 1;
      color: var(--rc);
      letter-spacing: -.01em;
    }
    [data-slide="4"] .res-metric .unit {
      font-size: 12.5px;
      line-height: 1.25;
      color: var(--gray);
    }
    [data-slide="4"] .mini-bars {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    [data-slide="4"] .mb-row {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 11.5px;
      color: var(--gray);
    }
    [data-slide="4"] .mb-row .lb { flex: 0 0 72px; white-space: nowrap; }
    [data-slide="4"] .mb-row .tr {
      flex: 1 1 auto;
      height: 9px;
      border-radius: 4px;
      background: #E7ECF5;
      overflow: hidden;
    }
    [data-slide="4"] .mb-row .fl { height: 100%; border-radius: 4px; background: var(--rc); }
    [data-slide="4"] .res-facts {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    [data-slide="4"] .res-facts li {
      position: relative;
      padding-left: 16px;
      font-size: 13.5px;
      line-height: 1.42;
      color: #35415C;
    }
    [data-slide="4"] .res-facts li::before {
      content: '';
      position: absolute;
      left: 2px;
      top: 7px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--rc);
    }
    [data-slide="4"] .res-facts b { color: var(--ink); font-weight: 600; }
    [data-slide="4"] .res-verdict {
      margin-top: auto;
      padding: 10px 12px;
      border-radius: 10px;
      background: #F6F8FC;
      border-left: 3px solid var(--rc);
      font-size: 13px;
      line-height: 1.42;
      color: #35415C;
    }
    [data-slide="4"] .res-verdict b { color: var(--rc); font-weight: 700; }
    [data-slide="4"] .chain-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      font-weight: 700;
      color: var(--blue);
    }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · Results 任务地图</div>
        <h1 class="slide-title">四步任务链：验证仅靠<span class="hl">基因组上下文</span>，能否造出真能干活的新基因</h1>
        <div class="premise">
          出发点：Evo 1.0（Science 2024-11）先跑通 8K → 131K 路线；本页 Results 的四步验证，全部基于 Evo 1.5。
        </div>
      </div>

      <div class="content">
        <div class="card base-band">
          <div class="base-node">
            <div class="bn-top"><b>Evo 1.0</b><span class="tag">出发点</span></div>
            <div class="bn-desc"><b>Science 2024-11 · 7B</b> · StripedHyena 1 · 32 层 = 29 Hyena + 3 注意力<br>8K 预训练 → 131K 扩展（线性位置插值），8K / 131K 两版</div>
          </div>
          <div class="band-arrow" aria-hidden="true">→</div>
          <div class="base-node now">
            <div class="bn-top"><b>Evo 1.5</b><span class="tag">本页结果主力</span></div>
            <div class="bn-desc"><b>Nature 2025-11 在线 / 2026-01 刊出</b> · 同架构 · 上下文 8K<br>在 1.0 的 8K 分支继续训练：315B → 约 470B token（约 +50%）</div>
          </div>
          <div class="purpose">
            <span class="pk">Core Purpose · 核心目的</span>
            <div class="pt">验证：仅靠基因组上下文，能否生成有功能的新基因？</div>
            <div class="pd">四步任务从“补全已有功能”走到“造出全新功能”，再到“批量开源一座合成基因组数据库”。</div>
          </div>
        </div>

        <div class="chain">
          <div class="res-card r1">
            <div class="res-top"><span class="res-tag"><span class="dot"></span>RESULT 1</span><span class="res-page">第 8 页</span></div>
            <div class="res-title">上下文补全验证</div>
            <div class="res-sub">先证明模型能顺着已有上下文补出原本该有的序列，而不是瞎编。</div>
            <div class="res-visual">
              <div class="res-metric">
                <span class="num">85%</span>
                <span class="unit">rpoS 30% 提示<br>氨基酸序列恢复率</span>
              </div>
              <div class="mini-bars">
                <div class="mb-row"><span class="lb">Evo 1.5</span><span class="tr"><span class="fl" style="width:85%"></span></span></div>
                <div class="mb-row"><span class="lb">Evo 1 131K</span><span class="tr"><span class="fl" style="width:65%;opacity:.55"></span></span></div>
              </div>
            </div>
            <ul class="res-facts">
              <li><b>rpoS / gyrA / ftsZ1</b> 给 30% / 50% / 80% 开头，每个提示 500 条。</li>
              <li>再做 <b>trp 操纵子补全</b>，通过后才进入湿实验。</li>
            </ul>
            <div class="res-verdict"><b>这一步证明：</b>模型能顺着上下文补出原本该有的功能序列，而不是只能瞎编。</div>
          </div>

          <div class="chain-arrow" aria-hidden="true">→</div>

          <div class="res-card r2">
            <div class="res-top"><span class="res-tag"><span class="dot"></span>RESULT 2</span><span class="res-page">第 12–13 页</span></div>
            <div class="res-title">多组分系统<br>T2TA / T3TA</div>
            <div class="res-sub">从单基因补全升级到“毒素-抗毒素”成套系统，再扩展到非编码 RNA。</div>
            <div class="res-visual">
              <div class="res-metric">
                <span class="num">≈50%</span>
                <span class="unit">T2TA 抗毒素候选<br>能救活中毒细菌</span>
              </div>
              <div class="mini-bars">
                <div class="mb-row"><span class="lb">T2TA 蛋白</span><span class="tr"><span class="fl" style="width:50%"></span></span></div>
                <div class="mb-row"><span class="lb">T3TA RNA</span><span class="tr"><span class="fl" style="width:88%;opacity:.55"></span></span></div>
              </div>
            </div>
            <ul class="res-facts">
              <li><b>T2TA：</b>先用 AI 造毒素 EvoRelE1，再以它为上下文生成抗毒素，得到 EvoAT1–4。</li>
              <li><b>T3TA：</b>非编码 RNA 抗毒素 EvoAT6，对 ToxN 相对存活 <b>88%</b>。</li>
            </ul>
            <div class="res-verdict"><b>这一步证明：</b>同一套接龙思路能从单基因走到成套系统，连非编码 RNA 也能造。</div>
          </div>

          <div class="chain-arrow" aria-hidden="true">→</div>

          <div class="res-card r3">
            <div class="res-top"><span class="res-tag"><span class="dot"></span>RESULT 3</span><span class="res-page">第 14 页</span></div>
            <div class="res-title">抗 CRISPR</div>
            <div class="res-sub">用邻近基因上下文生成能关掉 Cas9 剪刀的“全新刹车片”。</div>
            <div class="res-visual">
              <div class="res-metric">
                <span class="num">≈17%</span>
                <span class="unit">84 个候选蛋白中<br>真的能拦住 Cas9</span>
              </div>
              <div class="mini-bars">
                <div class="mb-row"><span class="lb">84 候选</span><span class="tr"><span class="fl" style="width:17%"></span></span></div>
                <div class="mb-row"><span class="lb">有效比例</span><span class="tr"><span class="fl" style="width:17%;opacity:.5"></span></span></div>
              </div>
            </div>
            <ul class="res-facts">
              <li>挑出 <b>EvoAcr1–EvoAcr5</b>，其中 EvoAcr1/2 序列新颖但能保护细菌。</li>
              <li>与已知蛋白库比对<b>查无此物</b>，AlphaFold 也预测像一团乱麻。</li>
            </ul>
            <div class="res-verdict"><b>这一步证明：</b>序列全新、结构预测也认不出，但塞进活细菌里真能关掉 Cas9。</div>
          </div>

          <div class="chain-arrow" aria-hidden="true">→</div>

          <div class="res-card r4">
            <div class="res-top"><span class="res-tag"><span class="dot"></span>RESULT 4</span><span class="res-page">第 16 页</span></div>
            <div class="res-title">SynGenome</div>
            <div class="res-sub">让模型批量生成，自证不是抄袭，并开源一座合成基因组大矿山。</div>
            <div class="res-visual">
              <div class="res-metric">
                <span class="num">1200 亿+</span>
                <span class="unit">合成碱基字母<br>附带数百万预测结构</span>
              </div>
              <div class="mini-bars">
                <div class="mb-row"><span class="lb">170 万基因</span><span class="tr"><span class="fl" style="width:100%"></span></span></div>
                <div class="mb-row"><span class="lb">6 种提示</span><span class="tr"><span class="fl" style="width:86%;opacity:.55"></span></span></div>
              </div>
            </div>
            <ul class="res-facts">
              <li><b>170 万条</b>原核 / 噬菌体基因 × 6 种提示批量生成。</li>
              <li>片段像“混血儿”：单个蛋白可对应<b>十几个天然蛋白</b>的片段。</li>
            </ul>
            <div class="res-verdict"><b>这一步证明：</b>模型不是背数据库，而是把学到的片段重组，批量产出全新合成基因组。</div>
          </div>
        </div>
      </div>
    </div>
  `
});
