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
          DNA 序列里不止有密码子，还有大量<b>长度与位置不固定</b>的调控元件，NLP 分词法难以直接迁移。
        </div>
      </div>

      <div class="content">
        <!-- 左栏：上下两张卡片 -->
        <div class="col">
          <!-- 左上：英语 LLM -->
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
              <li>最小单位是 <b>26 个字母</b>，但分词时不是单字母切分，而是按<b>单词 / 子词（Token）</b>打包。</li>
              <li>自然语言有<b>相对稳定的词典和空格边界</b>，信息密度高、序列长度短。</li>
              <li>一个词占 <b>1 个 Token</b>，Transformer 上下文窗口能轻松装下整篇文章。</li>
            </ul>
          </div>

          <!-- 左下：DNA 序列 -->
          <div class="c-card dna-card" data-anim="rise" style="--d:.15s">
            <div class="c-head">
              <span class="c-tag red">DNA 序列</span>
              <div class="c-title">硬按“密码子”切会怎样？</div>
            </div>
            <ul class="bullets">
              <li><span class="hl">长度不一定是 3 的倍数：</span>DNA 除编码区的密码子外，还有大量非编码调控序列（如增强子），长度从 1bp 到几十 bp 不等。</li>
              <li><span class="hl">位置不固定：</span>增强子有的在启动子前，有的藏在序列内部。</li>
              <li><span class="hl">简并性 / 容错高：</span>和密码子类似，替换掉部分碱基后效果不变——组合太难枚举，切块识别极不经济。</li>
            </ul>
          </div>
        </div>

        <!-- 右栏：上中下三张卡片 -->
        <div class="col">
          <!-- 右上：结论（深色） -->
          <div class="c-card dark-card" data-anim="rise" style="--d:.1s">
            <div class="dark-title">结论：退回“单碱基 Token”，逼出架构革命</div>
            <div class="base-row">
              <span class="base-token a">A</span>
              <span class="base-token t">T</span>
              <span class="base-token g">G</span>
              <span class="base-token c">C</span>
              <span class="base-token g">G</span>
              <span class="base-token a">A</span>
              <span class="base-token t">T</span>
              <span class="base-arrow">→ 错 1 位即移码报废</span>
            </div>
            <div class="dark-note">
              <b>本质原因：</b>生物碱基序列处理尚未发展出像 NLP 一样成熟的“词典 / 分词体系”，模型只能用 4 个碱基硬读。
            </div>
          </div>

          <!-- 右中：工程连锁反应 -->
          <div class="c-card chain-card" data-anim="rise" style="--d:.2s">
            <div class="c-title">由此引发的工程连锁反应</div>
            <div class="chain-flow">
              <div class="chain-step s1" data-anim="rise" style="--d:.25s">
                <span class="chain-no">① 单碱基 Token</span>
                <span class="chain-t">无法打包压缩</span>
              </div>
              <span class="chain-arrow">→</span>
              <div class="chain-step s2" data-anim="rise" style="--d:.35s">
                <span class="chain-no">② 序列长度 L 暴涨</span>
                <span class="chain-t">动辄数万~百万字母</span>
              </div>
              <span class="chain-arrow">→</span>
              <div class="chain-step s3" data-anim="rise" style="--d:.45s">
                <span class="chain-no">③ 算力爆炸</span>
                <span class="chain-t">O(L²) 逼出 Hyena</span>
              </div>
            </div>
          </div>

          <!-- 右下：核心启示 -->
          <div class="c-card insight-card" data-anim="rise" style="--d:.3s">
            <span class="insight-k">核心启示</span>
            <div class="insight-text">
              正因为无法像英文那样用单词 / 词根切分，DNA 语言模型必须在<b>单碱基精度</b>与<b>超长上下文算力</b>之间寻找新架构——这就是接下来 <span class="hl">StripedHyena 混合架构</span> 登场的根本原因。
            </div>
          </div>
        </div>
      </div>
    </div>
  `
});
