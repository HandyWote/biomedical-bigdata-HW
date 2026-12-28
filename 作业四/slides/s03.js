/* ============================================================
   Slide 03 · 序列建模前提：为什么 DNA 不能像英语一样按“密码子”分词
   ============================================================ */
DECK.define({
  id: 3,
  section: 'PART 01 · 序列建模前提',
  title: '为什么 DNA 不能像英语一样按“密码子”分词？',
  steps: 0,
  css: `
    [data-slide="3"] .content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    [data-slide="3"] .col {
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    [data-slide="3"] .c-card {
      flex: 1 1 0;
      min-height: 0;
      padding: 26px 30px;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 20px;
      overflow: hidden;
    }

    [data-slide="3"] .c-head {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    [data-slide="3"] .c-tag {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      height: 46px;
      padding: 0 22px;
      border-radius: 999px;
      font-size: 23px;
      font-weight: 700;
      letter-spacing: .03em;
      line-height: 1;
      white-space: nowrap;
    }
    [data-slide="3"] .c-tag.blue {
      background: var(--blue-soft);
      color: var(--blue);
      border: 1px solid var(--blue-line);
    }
    [data-slide="3"] .c-tag.red {
      background: var(--red-soft);
      color: var(--red);
      border: 1px solid #F0CFC9;
    }
    [data-slide="3"] .c-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 30px;
      line-height: 1.18;
      color: var(--ink);
      min-width: 0;
    }

    /* ---------- left top: English LLM (white card) ---------- */
    [data-slide="3"] .en-card {
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
    }
    [data-slide="3"] .en-tokens {
      display: flex;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
    }
    [data-slide="3"] .w-token {
      display: inline-flex;
      align-items: center;
      height: 58px;
      padding: 0 22px;
      border-radius: 12px;
      background: #EEF2FF;
      border: 1.5px solid #C7D3F8;
      color: #33417A;
      font-family: 'Inter', monospace;
      font-weight: 700;
      font-size: 24px;
      letter-spacing: .01em;
    }

    [data-slide="3"] .bullets {
      margin: 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    [data-slide="3"] .bullets li {
      position: relative;
      padding-left: 29px;
      font-size: 19px;
      line-height: 1.62;
      color: #35415C;
    }
    [data-slide="3"] .bullets li::before {
      content: '';
      position: absolute;
      left: 4px;
      top: 12px;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--bullet, var(--blue));
    }
    [data-slide="3"] .bullets b { color: var(--ink); font-weight: 600; }

    /* ---------- left bottom: DNA (pink card) ---------- */
    [data-slide="3"] .dna-card {
      background: #FFF1F2;
      border: 1px solid #F0CDD0;
    }
    [data-slide="3"] .dna-card .bullets { --bullet: var(--red); }
    [data-slide="3"] .dna-card .bullets li { color: #5C3530; }
    [data-slide="3"] .dna-card .bullets b { color: #3A1E1B; }
    [data-slide="3"] .dna-card .bullets .hl { color: var(--red); font-weight: 700; }

    /* ---------- right top: conclusion (dark card) ---------- */
    [data-slide="3"] .dark-card {
      background: #0F172A;
      border: 1px solid rgba(255,255,255,.10);
      color: #fff;
    }
    [data-slide="3"] .dark-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 28px;
      line-height: 1.22;
      color: #fff;
    }
    [data-slide="3"] .base-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    [data-slide="3"] .base-token {
      width: 44px;
      height: 46px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 9px;
      font-family: 'Inter', monospace;
      font-weight: 700;
      font-size: 23px;
    }
    [data-slide="3"] .base-token.a { background: #EAF1FE; color: #0B6AE9; }
    [data-slide="3"] .base-token.t { background: #E6F5EE; color: #0E8F62; }
    [data-slide="3"] .base-token.g { background: #FDF3E3; color: #B86A05; }
    [data-slide="3"] .base-token.c { background: #FBEBE8; color: #BC3325; }
    [data-slide="3"] .base-arrow {
      margin-left: 8px;
      font-size: 17px;
      font-weight: 600;
      color: #94A3B8;
      white-space: nowrap;
    }
    [data-slide="3"] .dark-note {
      font-size: 17px;
      line-height: 1.62;
      color: #C7D2E8;
    }
    [data-slide="3"] .dark-note b { color: #fff; font-weight: 600; }

    /* ---------- right middle: chain reaction (white card) ---------- */
    [data-slide="3"] .chain-card {
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
    }
    [data-slide="3"] .chain-flow {
      display: flex;
      align-items: stretch;
      gap: 10px;
    }
    [data-slide="3"] .chain-step {
      flex: 1 1 0;
      min-width: 0;
      padding: 14px 16px;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    [data-slide="3"] .chain-step.s1 { background: #EEF2F8; border: 1px solid #DDE3EE; }
    [data-slide="3"] .chain-step.s2 { background: #FFF1F2; border: 1px solid #F0CDD0; }
    [data-slide="3"] .chain-step.s3 { background: var(--blue-soft); border: 1px solid var(--blue-line); }
    [data-slide="3"] .chain-no {
      font-size: 14px;
      font-weight: 700;
      letter-spacing: .04em;
      color: var(--cc, var(--blue));
    }
    [data-slide="3"] .chain-step.s1 .chain-no { color: #5E687C; }
    [data-slide="3"] .chain-step.s2 .chain-no { color: var(--red); }
    [data-slide="3"] .chain-step.s3 .chain-no { color: var(--blue); }
    [data-slide="3"] .chain-t {
      font-size: 19px;
      font-weight: 700;
      line-height: 1.2;
      color: var(--ink);
    }
    [data-slide="3"] .chain-d {
      font-size: 14px;
      line-height: 1.35;
      color: var(--gray);
    }
    [data-slide="3"] .chain-arrow {
      align-self: center;
      flex: 0 0 auto;
      font-size: 22px;
      font-weight: 700;
      color: var(--gray-2);
    }

    /* ---------- right bottom: insight (light blue card) ---------- */
    [data-slide="3"] .insight-card {
      background: #EFF6FF;
      border: 1px solid #C9DBFC;
    }
    [data-slide="3"] .insight-k {
      font-size: 21px;
      font-weight: 700;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--blue);
    }
    [data-slide="3"] .insight-text {
      font-size: 19px;
      line-height: 1.68;
      color: #2B3856;
    }
    [data-slide="3"] .insight-text b { color: var(--ink); font-weight: 600; }
    [data-slide="3"] .insight-text .hl { color: var(--blue); font-weight: 700; }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 01 · 序列建模前提</div>
        <h1 class="slide-title">为什么 DNA 不能像英语一样按<span class="hl-amber">“密码子”</span>分词？</h1>
        <div class="premise">
          DNA 没有天然词边界，功能标注也稀少；密码子只覆盖编码区，增强子等调控序列长度和位置都不固定。
        </div>
      </div>

      <div class="content">
        <!-- 左栏 -->
        <div class="col">
          <div class="c-card en-card" data-anim="rise" style="--d:.05s">
            <div class="c-head">
              <span class="c-tag blue">英语 LLM</span>
              <div class="c-title">为什么能打包成“词”？</div>
            </div>
            <div class="en-tokens" data-anim="rise" style="--d:.1s">
              <span class="w-token">[protein]</span>
              <span class="w-token">[design]</span>
              <span class="w-token">[model]</span>
            </div>
            <ul class="bullets">
              <li>自然语言有<b>稳定空格、标点和词典</b>，可按词或子词切分；一个词常是 1 个 Token。</li>
              <li>切分规则不依赖“先知道这个句子是什么意思”，直接从文本就能学。</li>
              <li>词表可控、序列较短，Transformer 上下文能装下整篇文章。</li>
            </ul>
          </div>

          <div class="c-card dna-card" data-anim="rise" style="--d:.15s">
            <div class="c-head">
              <span class="c-tag red">DNA 序列</span>
              <div class="c-title">为什么不能照搬“密码子”？</div>
            </div>
            <ul class="bullets">
              <li><span class="hl">密码子只覆盖编码区：</span>启动子、增强子、非编码 RNA 等大量区域不按三联体读。</li>
              <li><span class="hl">长度和位置不固定：</span>增强子从几 bp 到几十 bp 不等，可在启动子前，也可藏在序列内部。</li>
              <li><span class="hl">阅读框会变：</span>同一段 DNA 可按 3 种阅读框翻译，插入/缺失一个碱基会移码。</li>
              <li><span class="hl">没有稳定词表：</span>序列高度简并，换掉部分碱基效果可能不变，难以枚举成固定“单词”。</li>
            </ul>
          </div>
        </div>

        <!-- 右栏 -->
        <div class="col">
          <div class="c-card dark-card" data-anim="rise" style="--d:.1s">
            <div class="dark-title">Evo 的实际选择：单碱基字符级 Token</div>
            <div class="base-row">
              <span class="base-token a">A</span>
              <span class="base-token t">T</span>
              <span class="base-token g">G</span>
              <span class="base-token c">C</span>
              <span class="base-token g">G</span>
              <span class="base-token a">A</span>
              <span class="base-token t">T</span>
              <span class="base-arrow">→ 不是 BPE</span>
            </div>
            <div class="dark-note">
              <b>Evo 用的是 CharLevelTokenizer：</b>词表 512，实际字符以 A/T/C/G/N 为主；不是把词或密码子打包，而是逐碱基硬读。
            </div>
          </div>

          <div class="c-card chain-card" data-anim="rise" style="--d:.2s">
            <div class="c-title">为什么不能随便打包？</div>
            <div class="chain-flow">
              <div class="chain-step s1" data-anim="rise" style="--d:.25s">
                <span class="chain-no">① 单碱基 Token</span>
                <span class="chain-t">没有压缩</span>
              </div>
              <span class="chain-arrow">→</span>
              <div class="chain-step s2" data-anim="rise" style="--d:.35s">
                <span class="chain-no">② 序列长度 ×3</span>
                <span class="chain-t">比密码子长 3 倍</span>
              </div>
              <span class="chain-arrow">→</span>
              <div class="chain-step s3" data-anim="rise" style="--d:.45s">
                <span class="chain-no">③ 注意力 O(L²)</span>
                <span class="chain-t">长度 3 倍 ≈ 开销 9 倍</span>
              </div>
            </div>
          </div>

          <div class="c-card insight-card" data-anim="rise" style="--d:.3s">
            <span class="insight-k">核心启示</span>
            <div class="insight-text">
              不是“碱基技术不够发达”，而是<b>没有稳定词边界 + 功能标注稀缺 + 生成需要单碱基精度</b>。Evo 先用单碱基保通用性，再用 <span class="hl">StripedHyena</span> 解决长序列算力。
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
