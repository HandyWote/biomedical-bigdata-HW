/* ============================================================
   Slide 07 · 主线 · Result 1：上下文补全验证
   ============================================================ */
(() => {
  const GENES = [
    { name: 'rpoS', sub: 'RNA 聚合酶 σ 因子' },
    { name: 'gyrA', sub: 'DNA 旋转酶' },
    { name: 'ftsZ1', sub: '细胞分裂' }
  ].map(g => `
    <div class="gene-row">
      <div class="g-name">
        <b>${g.name}</b>
        <span>${g.sub}</span>
      </div>
      <div class="g-prompts">
        ${[30, 50, 80].map(p => `
          <div class="gp">
            <span class="gp-lab">给 ${p}% 开头</span>
            <div class="gp-track">
              <span class="gp-known" style="width:${p}%"></span>
              <span class="gp-gap" style="width:${100 - p}%"></span>
            </div>
          </div>`).join('')}
      </div>
    </div>`).join('');

  DECK.define({
    id: 7,
    section: '主线 · Result 1 · 上下文补全验证（论文事实）',
    title: '给出 rpoS 前 30%，Evo 1.5 恢复率 85%（Evo 1 131K 为 65%）',
    steps: 0,
    css: `
      [data-slide="7"] .content {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      [data-slide="7"] .top {
        flex: 1 1 auto;
        min-height: 0;
        display: grid;
        grid-template-columns: 1.16fr 0.84fr;
        gap: 18px;
      }
      [data-slide="7"] .card-pad {
        padding: 20px 22px;
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      [data-slide="7"] .sec-head {
        display: flex;
        align-items: center;
        gap: 12px;
        flex: 0 0 auto;
      }
      [data-slide="7"] .sec-no {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        padding: 0 11px;
        border-radius: 8px;
        background: var(--blue);
        color: #fff;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: .04em;
        white-space: nowrap;
      }
      [data-slide="7"] .sec-title {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 27px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="7"] .sec-title b { color: var(--blue); font-weight: 700; }

      /* ---------- single gene completion ---------- */
      [data-slide="7"] .single-card {
        gap: 14px;
      }
      [data-slide="7"] .single-sub {
        margin-top: 6px;
        font-size: 15.5px;
        line-height: 1.45;
        color: var(--gray);
      }
      [data-slide="7"] .gene-table {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      [data-slide="7"] .gene-head,
      [data-slide="7"] .gene-row {
        display: grid;
        grid-template-columns: 152px 1fr;
        gap: 14px;
        align-items: center;
      }
      [data-slide="7"] .gene-head {
        padding: 0 12px;
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: .06em;
        color: var(--gray-2);
      }
      [data-slide="7"] .gene-head .gp-heads {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      [data-slide="7"] .gene-row {
        flex: 1 1 0;
        min-height: 0;
        padding: 10px 12px;
        border-radius: 12px;
        background: #F8FAFD;
        border: 1px solid var(--line);
      }
      [data-slide="7"] .g-name {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      [data-slide="7"] .g-name b {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 26px;
        line-height: 1.1;
        color: var(--ink);
      }
      [data-slide="7"] .g-name span {
        font-size: 12.5px;
        color: var(--gray);
        line-height: 1.25;
      }
      [data-slide="7"] .g-prompts {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      [data-slide="7"] .gp {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      [data-slide="7"] .gp-lab {
        font-size: 12px;
        font-weight: 600;
        color: #35415C;
        line-height: 1.1;
        white-space: nowrap;
      }
      [data-slide="7"] .gp-track {
        display: flex;
        height: 22px;
        border-radius: 6px;
        overflow: hidden;
        border: 1px solid var(--line);
        background: #fff;
      }
      [data-slide="7"] .gp-known {
        background: linear-gradient(90deg, #0B6AE9, #5FA0FF);
      }
      [data-slide="7"] .gp-gap {
        background:
          repeating-linear-gradient(135deg, #E8EDF7 0 5px, #F7F9FD 5px 10px);
      }
      [data-slide="7"] .single-foot {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 14px;
        border-radius: 10px;
        background: var(--blue-soft);
        border: 1px solid var(--blue-line);
        font-size: 15px;
        line-height: 1.35;
        color: #2B3856;
      }
      [data-slide="7"] .single-foot b { color: var(--blue); font-weight: 700; }
      [data-slide="7"] .legend-dot {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="7"] .legend-dot i {
        display: inline-block;
        width: 18px;
        height: 10px;
        border-radius: 3px;
      }
      [data-slide="7"] .legend-dot .known { background: linear-gradient(90deg, #0B6AE9, #5FA0FF); }
      [data-slide="7"] .legend-dot .gap {
        background: repeating-linear-gradient(135deg, #E8EDF7 0 4px, #F7F9FD 4px 8px);
        border: 1px solid var(--line);
      }

      /* ---------- right column ---------- */
      [data-slide="7"] .right-col {
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      [data-slide="7"] .compare-card {
        flex: 0 0 172px;
        padding: 16px 18px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="7"] .cmp-title {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 20px;
        color: var(--ink);
        line-height: 1.15;
      }
      [data-slide="7"] .cmp-row {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      [data-slide="7"] .k8-chip {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 12px;
        height: 84px;
        padding: 0 18px 0 16px;
        border-radius: 14px;
        background: linear-gradient(135deg, #0F1A38 0%, #1B2B74 100%);
        color: #fff;
        box-shadow: 0 10px 24px rgba(15, 26, 56, .22);
      }
      [data-slide="7"] .k8-num {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 50px;
        line-height: 1;
        color: #7FE3EC;
        letter-spacing: -.02em;
      }
      [data-slide="7"] .k8-tx {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 14.5px;
        font-weight: 600;
        line-height: 1.25;
        white-space: nowrap;
      }
      [data-slide="7"] .k8-tx small {
        font-size: 11.5px;
        font-weight: 400;
        color: #9DB9FF;
        letter-spacing: .02em;
      }
      [data-slide="7"] .mini-vers {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      [data-slide="7"] .ver {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 11px;
        border-radius: 9px;
        background: #F7F9FD;
        border: 1px solid var(--line);
        font-size: 13.5px;
        font-weight: 600;
        color: var(--ink);
        white-space: nowrap;
      }
      [data-slide="7"] .ver span {
        font-size: 12px;
        font-weight: 400;
        color: var(--gray);
      }

      /* ---------- rpoS bar chart ---------- */
      [data-slide="7"] .chart-card {
        flex: 1 1 auto;
        padding: 18px 22px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="7"] .chart-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }
      [data-slide="7"] .chart-title {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 24px;
        color: var(--ink);
        line-height: 1.15;
      }
      [data-slide="7"] .chart-title b { color: var(--blue); }
      [data-slide="7"] .chart-sub {
        font-size: 13px;
        color: var(--gray);
        white-space: nowrap;
      }
      [data-slide="7"] .bars {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 22px;
        padding-top: 2px;
      }
      [data-slide="7"] .bar-item {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      [data-slide="7"] .bar-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
      }
      [data-slide="7"] .bar-name {
        font-size: 18px;
        font-weight: 600;
        color: var(--ink);
        line-height: 1.2;
      }
      [data-slide="7"] .bar-name small {
        display: block;
        margin-top: 2px;
        font-size: 12.5px;
        font-weight: 400;
        color: var(--gray);
      }
      [data-slide="7"] .bar-val {
        font-family: 'Inter', var(--sans);
        font-weight: 700;
        font-size: 34px;
        line-height: 1;
        white-space: nowrap;
      }
      [data-slide="7"] .bar-val.blue { color: var(--blue); }
      [data-slide="7"] .bar-val.amber { color: var(--amber); }
      [data-slide="7"] .bar-track {
        height: 30px;
        border-radius: 8px;
        background: #EEF2F8;
        border: 1px solid var(--line);
        overflow: hidden;
      }
      [data-slide="7"] .bar-fill {
        height: 100%;
        border-radius: 7px;
      }
      [data-slide="7"] .bar-fill.blue {
        width: 85%;
        background: linear-gradient(90deg, #0B6AE9, #5FA0FF);
      }
      [data-slide="7"] .bar-fill.amber {
        width: 65%;
        background: linear-gradient(90deg, #B86A05, #E8A84C);
      }
      [data-slide="7"] .chart-note {
        flex: 0 0 auto;
        padding: 10px 13px;
        border-radius: 10px;
        background: var(--soft);
        border: 1px solid var(--line);
        font-size: 14px;
        line-height: 1.4;
        color: #35415C;
      }
      [data-slide="7"] .chart-note b { color: var(--ink); font-weight: 600; }

      /* ---------- trp operon completion ---------- */
      [data-slide="7"] .operon-card {
        flex: 0 0 170px;
        padding: 16px 22px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        overflow: hidden;
      }
      [data-slide="7"] .op-line {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        align-items: center;
        gap: 18px;
      }
      [data-slide="7"] .op-label {
        flex: 0 0 210px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      [data-slide="7"] .op-label .tag {
        align-self: flex-start;
        padding: 5px 10px;
        border-radius: 7px;
        background: var(--blue);
        color: #fff;
        font-size: 12.5px;
        font-weight: 700;
        letter-spacing: .04em;
        white-space: nowrap;
      }
      [data-slide="7"] .op-label .t {
        font-family: var(--sans);
        font-weight: 700;
        font-size: 24px;
        line-height: 1.15;
        color: var(--ink);
      }
      [data-slide="7"] .op-label .d {
        font-size: 13px;
        line-height: 1.35;
        color: var(--gray);
      }
      [data-slide="7"] .op-track-wrap {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      [data-slide="7"] .op-track {
        display: flex;
        align-items: stretch;
        gap: 8px;
        height: 50px;
      }
      [data-slide="7"] .op-gene {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 9px;
        font-size: 15px;
        font-weight: 600;
        white-space: nowrap;
      }
      [data-slide="7"] .op-gene.known {
        background: var(--blue-soft);
        border: 1.5px solid var(--blue-line);
        color: var(--blue);
      }
      [data-slide="7"] .op-gene.gen {
        background: #F7F9FD;
        border: 1.5px dashed var(--gray-2);
        color: var(--gray);
      }
      [data-slide="7"] .op-gene.fix {
        background: var(--green-soft);
        border: 1.5px solid #BFE3D1;
        color: var(--green);
      }
      [data-slide="7"] .op-bracket {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        line-height: 1.3;
        color: var(--gray);
      }
      [data-slide="7"] .op-bracket b { color: var(--green); font-weight: 600; }
      [data-slide="7"] .op-pass {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        width: 178px;
        height: 84px;
        border-radius: 14px;
        background: linear-gradient(135deg, #0E8F62, #35B47F);
        color: #fff;
        box-shadow: 0 8px 18px rgba(14, 143, 98, .22);
      }
      [data-slide="7"] .op-pass b {
        font-family: var(--sans);
        font-size: 24px;
        font-weight: 700;
        line-height: 1.05;
      }
      [data-slide="7"] .op-pass span {
        font-size: 12px;
        opacity: .9;
      }
    `,
    html: `
      <div class="slide-inner">
        <div class="slide-head">
          <div class="eyebrow">主线 · Result 1 · 上下文补全验证（论文事实）</div>
          <h1 class="slide-title">给出 rpoS 前 30%，Evo 1.5 氨基酸恢复率 <span class="hl">85%</span>（Evo 1 131K 为 65%）</h1>
          <div class="premise">
            <b>论文事实：</b>给 rpoS / gyrA / ftsZ1 的 <b>30% / 50% / 80%</b> 开头，每个提示生成 500 条，测氨基酸序列恢复率；另做 trp 操纵子补全。这里测的是<b>序列相似度</b>，不是功能。
          </div>
        </div>

        <div class="content">
          <div class="top">
            <!-- 左：单基因补全 -->
            <div class="card card-pad single-card" data-anim="rise" style="--d:.05s">
              <div class="sec-head">
                <span class="sec-no">测试 1</span>
                <div class="sec-title">单基因补全：<b>3 个基因 × 3 种提示比例</b></div>
              </div>
              <div class="single-sub">蓝色 = 给模型的已知开头；斜纹 = 模型要续写的剩余序列。</div>
              <div class="gene-table">
                <div class="gene-head">
                  <span>测试基因</span>
                  <div class="gp-heads">
                    <span>30% 开头</span>
                    <span>50% 开头</span>
                    <span>80% 开头</span>
                  </div>
                </div>
                ${GENES}
              </div>
              <div class="single-foot">
                <span class="legend-dot"><i class="known"></i>已知提示</span>
                <span class="legend-dot"><i class="gap"></i>待补全</span>
                <span style="margin-left:auto">• 重点数值：<b>rpoS · 30% 提示 → Evo 1.5 恢复率 85%</b></span>
              </div>
            </div>

            <!-- 右：比较对象 + rpoS 结果 -->
            <div class="right-col">
              <div class="card compare-card" data-anim="rise" style="--d:.15s">
                <div class="cmp-title">比较对象：同一套架构，不同窗口与数据</div>
                <div class="cmp-row">
                  <div class="k8-chip" data-shared-id="shared-8k-chip">
                    <span class="k8-num">8K</span>
                    <span class="k8-tx">Evo 1.5<small>在 8K 分支继续训练</small></span>
                  </div>
                  <div class="mini-vers">
                    <div class="ver">Evo 1 · 8K 版 <span>同架构</span></div>
                    <div class="ver">Evo 1 · 131K 版 <span>线性位置插值扩展</span></div>
                  </div>
                </div>
              </div>

              <div class="card chart-card" data-anim="rise" style="--d:.25s">
                <div class="chart-head">
                  <div class="chart-title">rpoS · 只给 <b>30%</b> 开头，恢复率对比</div>
                  <div class="chart-sub">氨基酸序列恢复率</div>
                </div>
                <div class="bars">
                  <div class="bar-item">
                    <div class="bar-top">
                      <div class="bar-name">Evo 1.5<small>8K 分支 · 约 470B token</small></div>
                      <div class="bar-val blue">85%</div>
                    </div>
                    <div class="bar-track"><div class="bar-fill blue" data-anim="growX" style="--d:.35s"></div></div>
                  </div>
                  <div class="bar-item">
                    <div class="bar-top">
                      <div class="bar-name">Evo 1 · 131K<small>论文给出的对照数值</small></div>
                      <div class="bar-val amber">65%</div>
                    </div>
                    <div class="bar-track"><div class="bar-fill amber" data-anim="growX" style="--d:.5s"></div></div>
                  </div>
                </div>
                <div class="chart-note">
                  <b>论文事实：</b>Evo 1.5 也超过 Evo 1 8K 版；<b>事实边界：</b>恢复率衡量与天然序列的相似度，不能直接证明新序列有功能。
                </div>
              </div>
            </div>
          </div>

          <!-- 底部：trp 操纵子补全 -->
          <div class="card operon-card" data-anim="rise" style="--d:.35s">
            <div class="sec-head">
              <span class="sec-no">测试 2</span>
              <div class="sec-title">操纵子补全：trp 操纵子<b>整段补全通过</b>（论文报告）</div>
            </div>
            <div class="op-line">
              <div class="op-label">
                <span class="tag">trp 操纵子</span>
                <div class="t">整段操纵子续写</div>
                <div class="d">给定上游已知序列，补全下游基因簇，检验上下文能否跨多个基因延续。</div>
              </div>
              <div class="op-track-wrap">
                <div class="op-track">
                  <div class="op-gene known">上游已知基因</div>
                  <div class="op-gene known">上游已知基因</div>
                  <div class="op-gene gen">模型续写：下游基因</div>
                  <div class="op-gene gen">模型续写：下游基因</div>
                  <div class="op-gene fix">整段 trp 操纵子补全</div>
                </div>
                <div class="op-bracket">
                  <span>蓝色 = 提示上下文</span>
                  <span>·</span>
                  <span>虚线 = 模型补全</span>
                  <span>·</span>
                  <b>绿色 = 论文检查的完整操纵子</b>
                </div>
              </div>
              <div class="op-pass">
                <b>通过</b>
                <span>论文报告 · 进入湿实验</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  });
})();
