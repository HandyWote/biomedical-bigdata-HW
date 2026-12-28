/* ============================================================
   Slide 10 · 逐条硬核拆解总览：按 4 条因果链重排 8 个工程问题
   ============================================================ */
DECK.define({
  id: 10,
  section: 'PART 02 · 逐条硬核拆解总览',
  title: '摘掉顶刊滤镜：按 4 条因果链线性拆解 8 个工程问题',
  steps: 0,
  css: `
    [data-slide="10"] {
      background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFE 100%);
    }
    [data-slide="10"] .content {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 26px;
      height: 100%;
    }

    [data-slide="10"] .ccard {
      position: relative;
      min-height: 0;
      padding: 32px 26px 26px;
      border-radius: 18px;
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 22px;
      overflow: hidden;
    }
    [data-slide="10"] .ccard::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 7px;
      background: var(--tc);
    }
    [data-slide="10"] .ccard.c-blue   { --tc: #2563EB; --sc: #EFF6FF; --sb: #BFDBFE; }
    [data-slide="10"] .ccard.c-orange { --tc: #D97706; --sc: #FFFBEB; --sb: #FDE68A; }
    [data-slide="10"] .ccard.c-green  { --tc: #059669; --sc: #ECFDF5; --sb: #A7F3D0; }
    [data-slide="10"] .ccard.c-red    { --tc: #DC2626; --sc: #FEF2F2; --sb: #FECACA; }

    [data-slide="10"] .cc-layer {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: .08em;
      color: var(--tc);
      line-height: 1.2;
    }
    [data-slide="10"] .cc-title {
      font-family: var(--serif);
      font-weight: 700;
      font-size: 32px;
      line-height: 1.2;
      color: var(--ink);
    }

    [data-slide="10"] .cc-subs {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    [data-slide="10"] .csub {
      flex: 1 1 0;
      min-height: 0;
      display: flex;
      align-items: flex-start;
      gap: 18px;
      padding: 22px 20px;
      border-radius: 14px;
      background: var(--sc);
      border: 1px solid var(--sb);
    }
    [data-slide="10"] .cnum {
      flex: 0 0 auto;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--tc);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Inter', monospace;
      font-weight: 700;
      font-size: 26px;
      line-height: 1;
    }
    [data-slide="10"] .csub-body {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    [data-slide="10"] .csub-title {
      font-size: 24px;
      font-weight: 700;
      line-height: 1.15;
      color: var(--ink);
    }
    [data-slide="10"] .csub-desc {
      font-size: 18px;
      line-height: 1.6;
      color: #47536C;
    }
    [data-slide="10"] .csub-desc b { color: var(--ink); font-weight: 600; }

    [data-slide="10"] .cc-q {
      margin-top: auto;
      padding-top: 15px;
      border-top: 1px solid var(--line);
      font-size: 17px;
      line-height: 1.4;
      color: var(--ink);
    }
    [data-slide="10"] .cc-q .qk {
      font-size: 15px;
      font-weight: 700;
      letter-spacing: .05em;
      color: var(--tc);
      margin-right: 8px;
    }
  `,
  html: `
    <div class="slide-inner">
      <div class="slide-head">
        <div class="eyebrow">PART 02 · 逐条硬核拆解总览</div>
        <h1 class="slide-title">摘掉顶刊滤镜：按 <strong class="hl">4 条因果链</strong>线性拆解 8 个工程问题</h1>
        <div class="premise">
          从 <b>“底层机制 → 工程取舍 → 客观边界 → 行业与终局”</b> 层层推进，还原 Evo 1.5 的真实能力与局限。
        </div>
      </div>

      <div class="content">
        <!-- 第 1 列：底层机制（蓝） -->
        <div class="ccard c-blue" data-anim="rise" style="--d:.05s">
          <div class="cc-layer">第一层 · 底层机制</div>
          <div class="cc-title">它到底靠什么 work?</div>
          <div class="cc-subs">
            <div class="csub" data-shared-id="shared-topic-1">
              <span class="cnum">1</span>
              <div class="csub-body">
                <div class="csub-title">条件剪枝</div>
                <div class="csub-desc">不是真懂生物学，而是用已知上文把 <b>20<sup>100</sup></b> 的瞎猜空间强行切小。</div>
              </div>
            </div>
            <div class="csub" data-shared-id="shared-topic-4">
              <span class="cnum">4</span>
              <div class="csub-body">
                <div class="csub-title">1D 降维打击</div>
                <div class="csub-desc">抛弃 3D 结构外壳、统一为 <b>1D 字母串</b>，意外打通非编码 RNA 死穴。</div>
              </div>
            </div>
          </div>
          <div class="cc-q"><span class="qk">核心追问</span>原理是真的吗？</div>
        </div>

        <!-- 第 2 列：工程取舍（橙） -->
        <div class="ccard c-orange" data-anim="rise" style="--d:.14s">
          <div class="cc-layer">第二层 · 工程取舍</div>
          <div class="cc-title">模型做了哪些妥协？</div>
          <div class="cc-subs">
            <div class="csub" data-shared-id="shared-topic-3">
              <span class="cnum">3</span>
              <div class="csub-body">
                <div class="csub-title">8K 分支加数据</div>
                <div class="csub-desc">Evo 1 已跑通 <b>8K→131K</b>；Evo 1.5 固定 8K 加约 50% 数据验证生成；Evo 2 才扩到 <b>1M</b>。</div>
              </div>
            </div>
            <div class="csub" data-shared-id="shared-topic-6">
              <span class="cnum">6</span>
              <div class="csub-body">
                <div class="csub-title">混血溯源</div>
                <div class="csub-desc">拼出“十几个蛋白的混血儿”，本质是<b>防过拟合自证</b>，非超越进化。</div>
              </div>
            </div>
          </div>
          <div class="cc-q"><span class="qk">核心追问</span>代价与真实性如何？</div>
        </div>

        <!-- 第 3 列：客观边界（绿） -->
        <div class="ccard c-green" data-anim="rise" style="--d:.23s">
          <div class="cc-layer">第三层 · 客观边界</div>
          <div class="cc-title">它离通用还有多远？</div>
          <div class="cc-subs">
            <div class="csub" data-shared-id="shared-topic-2">
              <span class="cnum">2</span>
              <div class="csub-body">
                <div class="csub-title">物种局限</div>
                <div class="csub-desc">只在 <b>85–95%</b> 紧凑的细菌基因组好使；人类 <b>98% 非编码区</b>极易失灵。</div>
              </div>
            </div>
            <div class="csub" data-shared-id="shared-topic-5">
              <span class="cnum">5</span>
              <div class="csub-body">
                <div class="csub-title">概率真相</div>
                <div class="csub-desc"><b>17% 和 50%</b> 背后仍是大量废品，本质是“提高赔率后的抽奖”。</div>
              </div>
            </div>
          </div>
          <div class="cc-q"><span class="qk">核心追问</span>换个场景还行吗？</div>
        </div>

        <!-- 第 4 列：行业与终局（红） -->
        <div class="ccard c-red" data-anim="rise" style="--d:.32s">
          <div class="cc-layer">第四层 · 行业与终局</div>
          <div class="cc-title">真正卡脖子与隐患？</div>
          <div class="cc-subs">
            <div class="csub" data-shared-id="shared-topic-7">
              <span class="cnum">7</span>
              <div class="csub-body">
                <div class="csub-title">缺“生物编译器”</div>
                <div class="csub-desc">AI 生成仅需几分钟，但<b>合成 + 养菌 + 测活</b>动辄数月，烧钱如流水。</div>
              </div>
            </div>
            <div class="csub" data-shared-id="shared-topic-8">
              <span class="cnum">8</span>
              <div class="csub-body">
                <div class="csub-title">幽灵蛋白隐患</div>
                <div class="csub-desc">离新药还早，但低相似度全新序列可<b>绕开现有 DNA 合成安检</b>。</div>
              </div>
            </div>
          </div>
          <div class="cc-q"><span class="qk">核心追问</span>下一步该警惕什么？</div>
        </div>
      </div>
    </div>
  `
});
