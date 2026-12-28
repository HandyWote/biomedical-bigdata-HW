/* ============================================================
   Slide 04 · 单碱基、密码子、k-mer/BPE：DNA 分词怎么选？
   ============================================================ */
DECK.define({
  id: 4,
  section: 'PART 01 · 序列建模前提',
  title: '单碱基、密码子、k-mer/BPE：DNA 分词怎么选？',
  steps: 0,
  css: `
    [data-slide="4"] .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    [data-slide="4"] .tok-grid {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    [data-slide="4"] .tok-card {
      position: relative;
      min-height: 0;
      padding: 24px 26px 22px;
      border-radius: 16px;
      border: 1px solid var(--line);
      background: #fff;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow: hidden;
      border-top: 6px solid var(--tc, var(--blue));
    }
    [data-slide="4"] .tok-card.base  { --tc: #0B6AE9; }
    [data-slide="4"] .tok-card.codon { --tc: #B86A05; }
    [data-slide="4"] .tok-card.kmer  { --tc: #0E8F9C; }
    [data-slide="4"] .tk-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    [data-slide="4"] .tk-name {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 34px;
      line-height: 1.05;
      color: var(--ink);
    }
    [data-slide="4"] .tk-len {
      display: inline-flex;
      align-items: center;
      padding: 8px 14px;
      border-radius: 999px;
      background: var(--tc);
      color: #fff;
      font-size: 17px;
      font-weight: 700;
      white-space: nowrap;
    }
    [data-slide="4"] .tk-tokens {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      min-height: 46px;
    }
    [data-slide="4"] .tk-chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 42px;
      padding: 0 14px;
      border-radius: 10px;
      background: var(--soft);
      border: 1.5px solid var(--line);
      font-family: 'Inter', monospace;
      font-weight: 700;
      font-size: 20px;
      color: var(--ink);
      letter-spacing: .02em;
    }
    [data-slide="4"] .tk-chip.blue { background: var(--blue-soft); border-color: var(--blue-line); color: var(--blue); }
    [data-slide="4"] .tk-chip.amber { background: var(--amber-soft); border-color: #E9C892; color: var(--amber); }
    [data-slide="4"] .tk-chip.cyan { background: var(--cyan-soft); border-color: #BFE7EA; color: var(--cyan); }
    [data-slide="4"] .tk-arrow {
      color: var(--gray-2);
      font-size: 18px;
      font-weight: 600;
    }
    [data-slide="4"] .tk-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
    [data-slide="4"] .tk-list li {
      position: relative;
      padding-left: 24px;
      font-size: 18px;
      line-height: 1.55;
      color: #35415C;
    }
    [data-slide="4"] .tk-list li::before {
      content: '';
      position: absolute;
      left: 3px;
      top: 11px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--tc);
    }
    [data-slide="4"] .tk-list b { color: var(--ink); font-weight: 600; }
    [data-slide="4"] .tk-foot {
      margin-top: auto;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--soft);
      border: 1px solid var(--line);
      font-size: 16px;
      font-weight: 600;
      line-height: 1.35;
      color: var(--tc);
    }
    [data-slide="4"] .tok-bottom {
      flex: 0 0 190px;
      min-height: 0;
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 18px;
    }
    [data-slide="4"] .cost-card {
      padding: 20px 24px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 22px;
      align-items: center;
    }
    [data-slide="4"] .cost-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 24px;
      color: var(--ink);
      margin-bottom: 12px;
    }
    [data-slide="4"] .bar-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 9px;
    }
    [data-slide="4"] .bar-lab {
      flex: 0 0 82px;
      font-size: 15px;
      font-weight: 600;
      color: var(--gray);
      white-space: nowrap;
    }
    [data-slide="4"] .bar-track {
      flex: 1 1 auto;
      height: 22px;
      border-radius: 6px;
      background: #EEF2F8;
      border: 1px solid var(--line);
      overflow: hidden;
    }
    [data-slide="4"] .bar-fill {
      height: 100%;
      border-radius: 5px;
    }
    [data-slide="4"] .bar-fill.full { width: 100%; background: linear-gradient(90deg, #0B6AE9, #5FA0FF); }
    [data-slide="4"] .bar-fill.short { width: 33.3%; background: linear-gradient(90deg, #B86A05, #E8A84C); }
    [data-slide="4"] .cost-note {
      font-size: 17px;
      line-height: 1.55;
      color: #35415C;
    }
    [data-slide="4"] .cost-note b { color: var(--ink); font-weight: 600; }
    [data-slide="4"] .cost-big {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 44px;
      line-height: 1;
      color: var(--amber);
      margin-bottom: 8px;
    }
    [data-slide="4"] .cost-big span { color: var(--gray-2); font-size: 22px; margin: 0 8px; }
    [data-slide="4"] .concl-card {
      padding: 22px 26px;
      border-radius: 16px;
      background: linear-gradient(135deg, #0F1A38 0%, #1B2B74 100%);
      color: #fff;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 10px;
      box-shadow: 0 10px 24px rgba(15, 26, 56, .18);
    }
    [data-slide="4"] .concl-kicker {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: .14em;
      color: #8DB7FF;
    }
    [data-slide="4"] .concl-text {
      font-size: 20px;
      line-height: 1.55;
      font-weight: 500;
      color: #EAF1FE;
    }
    [data-slide="4"] .concl-text b { color: #FFD36A; font-weight: 700; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · 序列建模前提</div>
        <h1 class="slide-title">单碱基、密码子、k-mer/BPE：<span class="hl">DNA 分词怎么选？</span></h1>
        <div class="premise">
          目标不同，切法就不同：<b>密码子省长度但只覆盖编码区；k-mer/BPE 能打包但牺牲单碱基分辨率；Evo 选了单碱基。</b>
        </div>
      </div>

      <div class="content">
        <div class="tok-grid">
          <div class="tok-card base" data-anim="rise" style="--d:.05s">
            <div class="tk-head">
              <div class="tk-name">单碱基</div>
              <span class="tk-len">1 bp / token</span>
            </div>
            <div class="tk-tokens">
              <span class="tk-chip blue">A</span>
              <span class="tk-chip blue">T</span>
              <span class="tk-chip blue">G</span>
              <span class="tk-chip blue">C</span>
              <span class="tk-chip blue">N</span>
            </div>
            <ul class="tk-list">
              <li>词表很小：A/T/C/G/N 加特殊标记，<b>vocab 512</b>。</li>
              <li>保留<b>单碱基精度</b>，编码区、非编码区、调控元件都能覆盖。</li>
              <li>不依赖人工标注边界；代价是<b>序列最长</b>，算力压力大。</li>
            </ul>
            <div class="tk-foot">Evo 的选择：通用性优先，算力交给架构</div>
          </div>

          <div class="tok-card codon" data-anim="rise" style="--d:.15s">
            <div class="tk-head">
              <div class="tk-name">密码子</div>
              <span class="tk-len">3 bp / token</span>
            </div>
            <div class="tk-tokens">
              <span class="tk-chip amber">ATG</span>
              <span class="tk-chip amber">GCA</span>
              <span class="tk-chip amber">TAA</span>
              <span class="tk-arrow">…</span>
            </div>
            <ul class="tk-list">
              <li>最多 <b>64 种</b>三联体，序列长度缩到单碱基的 <b>约 1/3</b>。</li>
              <li>只适合<b>已知编码区、已知阅读框</b>的蛋白任务。</li>
              <li>遇到<b>非编码区、重叠基因、移码</b>就失效。</li>
            </ul>
            <div class="tk-foot">只能做编码区，做不了全基因组</div>
          </div>

          <div class="tok-card kmer" data-anim="rise" style="--d:.25s">
            <div class="tk-head">
              <div class="tk-name">k-mer / BPE</div>
              <span class="tk-len">多 bp / token</span>
            </div>
            <div class="tk-tokens">
              <span class="tk-chip cyan">ATGCA</span>
              <span class="tk-chip cyan">GCTAG</span>
              <span class="tk-chip cyan">TTACG</span>
              <span class="tk-arrow">…</span>
            </div>
            <ul class="tk-list">
              <li>把连续多个碱基打包，<b>能缩短序列</b>。</li>
              <li>但词表和边界依赖训练数据，<b>换物种/区域就不稳</b>。</li>
              <li>牺牲单碱基分辨率；一个碱基突变会影响整个 token。</li>
            </ul>
            <div class="tk-foot">能压缩长度，但牺牲精度和通用性</div>
          </div>
        </div>

        <div class="tok-bottom">
          <div class="card cost-card" data-anim="rise" style="--d:.35s">
            <div>
              <div class="cost-title">算力账：为什么密码子看起来香？</div>
              <div class="bar-row">
                <span class="bar-lab">单碱基 L</span>
                <div class="bar-track"><div class="bar-fill full" data-anim="growX" style="--d:.45s"></div></div>
              </div>
              <div class="bar-row">
                <span class="bar-lab">密码子 L/3</span>
                <div class="bar-track"><div class="bar-fill short" data-anim="growX" style="--d:.55s"></div></div>
              </div>
              <div class="cost-note" style="margin-top:12px">
                序列缩短到 1/3，注意力理论开销约降到 <b>1/9</b>；但前提是“全是编码区”。
              </div>
            </div>
            <div>
              <div class="cost-big">1/3 <span>→</span> 1/9</div>
              <div class="cost-note">
                <b>省算力的代价：</b>丢失非编码区、阅读框和单碱基精度；突变/移码会让整块 token 失效。
              </div>
            </div>
          </div>

          <div class="concl-card" data-anim="rise" style="--d:.45s">
            <div class="concl-kicker">结论</div>
            <div class="concl-text">
              Evo 选的不是 BPE，而是 <b>单碱基字符级 Token</b>：全基因组覆盖、单碱基精度、不依赖人工标注。代价是序列更长，用 <b>StripedHyena</b> 扛算力。
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
