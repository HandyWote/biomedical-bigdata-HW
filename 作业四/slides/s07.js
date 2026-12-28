/* ============================================================
   Slide 07 · 支线 · 背景补充：为什么按单碱基 token
   ============================================================ */
DECK.define({
  id: 7,
  section: '支线 · 背景补充 · 为什么按单碱基 token',
  title: '为什么按单碱基 token：不用密码子，也不用 BPE',
  steps: 0,
  css: `
    [data-slide="7"] .content {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    [data-slide="7"] .tok-grid {
      flex: 1 1 auto;
      min-height: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    [data-slide="7"] .tok-card {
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
    [data-slide="7"] .tok-card.base  { --tc: #0B6AE9; }
    [data-slide="7"] .tok-card.codon { --tc: #B86A05; }
    [data-slide="7"] .tok-card.kmer  { --tc: #0E8F9C; }
    [data-slide="7"] .tk-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    [data-slide="7"] .tk-name {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 34px;
      line-height: 1.05;
      color: var(--ink);
    }
    [data-slide="7"] .tk-len {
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
    [data-slide="7"] .tk-tokens {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      min-height: 46px;
    }
    [data-slide="7"] .tk-chip {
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
    [data-slide="7"] .tk-chip.blue { background: var(--blue-soft); border-color: var(--blue-line); color: var(--blue); }
    [data-slide="7"] .tk-chip.amber { background: var(--amber-soft); border-color: #E9C892; color: var(--amber); }
    [data-slide="7"] .tk-chip.cyan { background: var(--cyan-soft); border-color: #BFE7EA; color: var(--cyan); }
    [data-slide="7"] .tk-arrow {
      color: var(--gray-2);
      font-size: 18px;
      font-weight: 600;
    }
    [data-slide="7"] .tk-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
    [data-slide="7"] .tk-list li {
      position: relative;
      padding-left: 24px;
      font-size: 18px;
      line-height: 1.55;
      color: #35415C;
    }
    [data-slide="7"] .tk-list li::before {
      content: '';
      position: absolute;
      left: 3px;
      top: 11px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--tc);
    }
    [data-slide="7"] .tk-list b { color: var(--ink); font-weight: 600; }
    [data-slide="7"] .tk-foot {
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
    [data-slide="7"] .tok-bottom {
      flex: 0 0 206px;
      min-height: 0;
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 18px;
    }
    [data-slide="7"] .cost-card {
      padding: 15px 22px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 22px;
      align-items: center;
    }
    [data-slide="7"] .cost-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 21px;
      line-height: 1.15;
      color: var(--ink);
      margin-bottom: 8px;
      white-space: nowrap;
    }
    [data-slide="7"] .bar-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 7px;
    }
    [data-slide="7"] .bar-lab {
      flex: 0 0 86px;
      font-size: 15px;
      font-weight: 600;
      color: var(--gray);
      white-space: nowrap;
    }
    [data-slide="7"] .bar-track {
      flex: 1 1 auto;
      height: 20px;
      border-radius: 6px;
      background: #EEF2F8;
      border: 1px solid var(--line);
      overflow: hidden;
    }
    [data-slide="7"] .bar-fill {
      height: 100%;
      border-radius: 5px;
    }
    [data-slide="7"] .bar-fill.full { width: 100%; background: linear-gradient(90deg, #0B6AE9, #5FA0FF); }
    [data-slide="7"] .bar-fill.short { width: 33.3%; background: linear-gradient(90deg, #B86A05, #E8A84C); }
    [data-slide="7"] .cost-note {
      font-size: 15px;
      line-height: 1.45;
      color: #35415C;
    }
    [data-slide="7"] .cost-note b { color: var(--ink); font-weight: 600; }
    [data-slide="7"] .cost-big {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 38px;
      line-height: 1;
      color: var(--amber);
      margin-bottom: 6px;
    }
    [data-slide="7"] .cost-big span { color: var(--gray-2); font-size: 22px; margin: 0 8px; }
    [data-slide="7"] .concl-card {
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
    [data-slide="7"] .concl-kicker {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: .14em;
      color: #8DB7FF;
    }
    [data-slide="7"] .concl-text {
      font-size: 20px;
      line-height: 1.55;
      font-weight: 500;
      color: #EAF1FE;
    }
    [data-slide="7"] .concl-text b { color: #FFD36A; font-weight: 700; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">支线 · 背景补充 · 为什么按单碱基 Token</div>
        <h1 class="slide-title">DNA 不按密码子，也不按 BPE：Evo 用<span class="hl">单碱基硬读</span></h1>
        <div class="premise">
          Evo 使用 <b>CharLevelTokenizer</b>：词表 512，实际字符以 A/T/C/G/N 为主，不是 BPE；单碱基序列比密码子长约 <b>3 倍</b>，注意力开销约 <b>9 倍</b>。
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
              <li>词表 512，实际字符以 <b>A/T/C/G/N</b> 为主；逐碱基读取。</li>
              <li>保留<b>单碱基分辨率</b>，编码区、非编码区、调控序列都能覆盖。</li>
              <li>不依赖人工标注边界；代价是序列最长，算力压力大。</li>
            </ul>
            <div class="tk-foot">Evo 的选择：通用性与单碱基精度优先</div>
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
              <li>只覆盖<b>编码区</b>；启动子、增强子、非编码 RNA 不按三联体读。</li>
              <li>阅读框会变：<b>移码、重叠基因</b>都会让密码子边界失效。</li>
              <li>增强子长度从几 bp 到几十 bp、位置不固定，序列简并，难成固定词表。</li>
            </ul>
            <div class="tk-foot">只能做编码区，覆盖不了全基因组</div>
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
              <li>但会牺牲<b>单碱基分辨率、非编码区覆盖和跨物种通用性</b>。</li>
              <li>一个碱基突变会影响整个 token，难以保持单字母精度。</li>
            </ul>
            <div class="tk-foot">能压缩长度，但牺牲精度和通用性</div>
          </div>
        </div>

        <div class="tok-bottom">
          <div class="card cost-card" data-anim="rise" style="--d:.35s">
            <div>
              <div class="cost-title">算力账：密码子省长度</div>
              <div class="bar-row">
                <span class="bar-lab">单碱基 L</span>
                <div class="bar-track"><div class="bar-fill full" data-anim="growX" style="--d:.45s"></div></div>
              </div>
              <div class="bar-row">
                <span class="bar-lab">密码子 L/3</span>
                <div class="bar-track"><div class="bar-fill short" data-anim="growX" style="--d:.55s"></div></div>
              </div>
              <div class="cost-note" style="margin-top:12px">
                单碱基序列约为 3 倍长，注意力开销约 <b>9 倍</b>；换来全基因组覆盖。
              </div>
            </div>
            <div>
              <div class="cost-big">3× <span>→</span> 9×</div>
              <div class="cost-note">
                <b>长度与开销：</b>单碱基序列比密码子长约 3 倍，注意力开销约 9 倍；算力压力交给 StripedHyena。
              </div>
            </div>
          </div>

          <div class="concl-card" data-anim="rise" style="--d:.45s">
            <div class="concl-kicker">结论</div>
            <div class="concl-text">
              单碱基 token 不是技术不发达，而是工程取舍：<b>保留全基因组覆盖、单碱基精度、不依赖人工标注边界</b>；代价是序列更长。
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
