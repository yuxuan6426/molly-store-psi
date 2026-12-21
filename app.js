const I18N = {
  zh: {
  "nav_flow": "业务流程",
  "nav_prompt": "AI 接入",
  "nav_compare": "价值对照",
  "nav_dual": "双形态与三店",
  "btn_repo": "GitHub 仓库",
  "edition_badge": "SKILL 套件",
  "meta_left": "茶饮门店月结 · 命令行与 AI 助手套件 · APACHE-2.0",
  "meta_pill": "自然月账期",
  "hero_h1": "茉莉奶白月结 Skill",
  "hero_lead": "把茶饮门店零散的订货单拆分为食品原料与包装耗材，守住 9 位编码前导零，自动核对配送费、盘点差异与跨月结存。",
  "cta_primary": "复制 AI 助手接入指令",
  "cta_flow": "查看业务流程",
  "cta_repo": "打开 GitHub 仓库",
  "s1_tag": "STEP 01",
  "s1_t": "归集当月资料",
  "s1_d": "订货单（ZIP 或 Excel）、系统盘点表、日营收与可选的上期财务表，放入独立目录。",
  "s2_tag": "STEP 02",
  "s2_t": "分账与异常核对",
  "s2_d": "按订单日期切期，区分食品与物耗，标出配送费、盘点差异与未分类项。",
  "s3_tag": "STEP 03",
  "s3_t": "输出联动月报",
  "s3_d": "在同级「_产出」目录生成 7 张联动公式工作表、简报与差异说明，原件不动。",
  "flow_k": "01 · 业务流程图",
  "flow_h": "从零散单据到可复核的财务月报",
  "flow_caption": "纯矢量瑞士蓝图流程图（自动跟随语言与深浅色主题切换）",
  "flow_open": "新窗口查看原图 ↗",
  "prompt_k": "02 · AI-NATIVE 接入舱",
  "prompt_h": "交给你的 AI 助手直接运行",
  "t1": "1. 首次安装与自检",
  "t2": "2. 处理指定月份",
  "t3": "3. 确认本机规则",
  "btn_copy": "复制这段指令",
  "copied_msg": "已复制，直接粘贴给你的 AI 助手即可。",
  "cmp_k": "03 · 操作对照与交付物",
  "cmp_h": "手工拼表 vs 本机月结 Skill",
  "before_h": "手工整理",
  "after_h": "使用本机月结 Skill",
  "deliv_h": "同级产出目录包含哪些成果",
  "dual_k": "04 · 同店双形态与同系列门店",
  "dual_h": "按团队习惯选择形态，三店独立维护",
  "sibling_tag": "桌面与 Web 工作台",
  "sibling_t": "茉莉奶白月结工作台（Bot）",
  "sibling_d": "同一门店的交互式对话工作台，内置工作文件夹、同日冲突原件保留与版本确认。",
  "sibling_btn_page": "打开产品页",
  "sibling_btn_repo": "查看仓库",
  "footer_left": "© 2026 缪雨轩 (yuxuan6426) · Apache-2.0 开源 · 通用核算方法与合成样例",
  "footer_right": "零真实门店数据 · 本机配置与账本留在本机",
  "prompts": {
    "p1": {
      "meta": "先在固定永久目录克隆并用合成样例验证环境与公式",
      "text": "请把 https://github.com/yuxuan6426/molly-store-psi 克隆到固定永久目录（Windows 用 D:/StoreLab/molly-store-psi，macOS/Linux 用 ~/StoreLab/molly-store-psi）。检查依赖并运行 node asc.mjs pulse 与 node asc.mjs audit，先告诉我合成样例的自检结果，不要触碰任何真实门店数据。"
    },
    "p2": {
      "meta": "替换为你的当月资料目录与目标账期",
      "text": "使用本机 molly-store-psi 处理我指定的月结资料目录（先确认账期与必需表格）。保持原始文件不动，在同级 _产出 目录输出结果，并明确列出配送费、期末数量、期初成本及待分类商品。"
    },
    "p3": {
      "meta": "确认差异与来源后再写入本机独立规则库",
      "text": "请列出本次建议保存的新分类规则与依据。等我逐条确认后，再通过 evolve.mjs 写入本机 .local/ledger/，不要上传任何门店资料或规则。"
    }
  },
  "b0": "几十张零散订货单手动拼表，同类货品与退单容易漏看或重复计算",
  "b1": "9 位商品编码粘贴进表格后前导零丢失，跨表核对频繁断开",
  "b2": "7 张财务工作表跨表联动脆弱，调整一行数据容易牵连错行",
  "b3": "每月上新饮品原料或更换包装，下个月仍要重新人工归类",
  "a0": "当月原始单据统一放入一个目录，一句话或一条命令即可生成成套财务表",
  "a1": "严格按真实下单日期切期，完整保留 9 位前导零编码并衔接上期期末",
  "a2": "7 张工作表均带动态联动公式，核对修改后全表自动重算并附差异清单",
  "a3": "新品分类经负责人确认一次后留在本机规则库，下月自动沿用",
  "d0_n": "月报表与汇总",
  "d0_d": "当月营收、成本、费用暂估与毛利汇总，期初、购进、领用、期末自动联动。",
  "d1_n": "食品类与物耗类主台账",
  "d1_d": "原料与包装耗材清晰分账，9 位编码前导零完整保留，盘点新品自动补齐。",
  "d2_n": "物料盘点结果",
  "d2_d": "自动识别并去除重复导出的盘点副本，形成统一的期末实盘基准。",
  "d3_n": "分账入库、简报与差异说明",
  "d3_d": "按订单日期拆分食品与物耗入库表，单列配送费，并附 4 页管理简报与核对清单。",
  "f0_t": "茉莉奶白月结 Skill",
  "f0_d": "把茶饮门店零散的订货单拆分为食品原料与包装耗材，守住 9 位编码前导零，自动核对配送费、盘点差异与跨月结存。",
  "f1_t": "樊登书店月结 Skill",
  "f1_d": "先去除收银重复销售、对采购做两层分类并高亮疑似错价交由店员核实，再将复核结果、采购退货与库存变动汇总为同一份财务月报。",
  "f2_t": "巴黎贝甜月结 Skill",
  "f2_d": "严守烘焙门店上月 26 日至本月 25 日跨月账期，自动补全合并日期下的多笔挂账流水，合并食品与物耗双盘点并衔接下期期初。"
},
  en: {
  "nav_flow": "Workflow",
  "nav_prompt": "AI Prompts",
  "nav_compare": "Comparison",
  "nav_dual": "Editions & Stores",
  "btn_repo": "GitHub",
  "edition_badge": "SKILL SUITE",
  "meta_left": "TEA SHOP CLOSE · CLI & AI AGENT SKILL · APACHE-2.0",
  "meta_pill": "Calendar month",
  "hero_h1": "Molly Tea Monthly Close Skill",
  "hero_lead": "Split scattered tea-shop orders into ingredients and supplies, preserve 9-digit leading-zero SKUs, and reconcile freight, stock counts and carryover balances.",
  "cta_primary": "Copy AI Assistant Prompt",
  "cta_flow": "View Workflow",
  "cta_repo": "Open GitHub Repo",
  "s1_tag": "STEP 01",
  "s1_t": "Collect monthly files",
  "s1_d": "Place order ZIP/Excel files, stock counts, daily revenue and optional prior workbook in a separate folder.",
  "s2_tag": "STEP 02",
  "s2_t": "Classify and reconcile",
  "s2_d": "Group by true order date, separate ingredients from supplies, and flag freight or new SKUs.",
  "s3_tag": "STEP 03",
  "s3_t": "Export linked workbook",
  "s3_d": "Generate 7 linked sheets, a manager brief and an audit note in a sibling folder; originals stay untouched.",
  "flow_k": "01 · WORKFLOW DIAGRAM",
  "flow_h": "From raw files to a reviewable finance workbook",
  "flow_caption": "Pure-vector Swiss blueprint diagram (switches automatically with language and theme)",
  "flow_open": "Open Full Vector ↗",
  "prompt_k": "02 · AI-NATIVE PROMPT BAY",
  "prompt_h": "Hand this directly to your AI assistant",
  "t1": "1. Setup & self-check",
  "t2": "2. Run monthly close",
  "t3": "3. Save local rules",
  "btn_copy": "Copy Prompt",
  "copied_msg": "Copied. Paste directly into your AI assistant.",
  "cmp_k": "03 · WORKFLOW COMPARISON & OUTPUTS",
  "cmp_h": "Manual spreadsheets vs. local Skill",
  "before_h": "Manual spreadsheets",
  "after_h": "With this local Skill",
  "deliv_h": "What is generated in the sibling output folder",
  "dual_k": "04 · DUAL EDITION & SIBLING STORES",
  "dual_h": "Choose the edition that fits your workflow",
  "sibling_tag": "DESKTOP & WEB WORKBENCH",
  "sibling_t": "Molly Tea Store Workbench (Bot)",
  "sibling_d": "Interactive chat workbench for the same store with monthly folders, conflict retention and versioned sign-off.",
  "sibling_btn_page": "Product Page",
  "sibling_btn_repo": "GitHub Repo",
  "footer_left": "© 2026 Yuxuan Miao (yuxuan6426) · Apache-2.0 · Generic methods and synthetic fixtures only",
  "footer_right": "Zero private store data · Local-only configs and ledgers",
  "prompts": {
    "p1": {
      "meta": "Clone into a permanent folder and verify with synthetic workbooks",
      "text": "Clone https://github.com/yuxuan6426/molly-store-psi into a permanent directory (D:/StoreLab/molly-store-psi on Windows or ~/StoreLab/molly-store-psi on macOS/Linux). Verify dependencies and run `node asc.mjs pulse` and `node asc.mjs audit`, then show me the synthetic check results without touching real store data."
    },
    "p2": {
      "meta": "Point to your monthly input directory and period",
      "text": "Use the local molly-store-psi skill on the monthly folder I select. Verify the period and required sheets, keep originals untouched, write outputs to the sibling folder, and list freight, closing counts, opening costs and unresolved SKUs."
    },
    "p3": {
      "meta": "Review rule sources before writing to the local ledger",
      "text": "List each proposed category rule and its source. After I approve, save confirmed rules to the local-only `.local/ledger/` via `evolve.mjs`. Never upload store files or rules."
    }
  },
  "b0": "Stitching dozens of order exports by hand risks duplicate rows and missed returns",
  "b1": "Leading zeros on 9-digit SKUs disappear on paste, breaking cross-sheet lookups",
  "b2": "Linked formulas across 7 finance sheets break easily when rows shift",
  "b3": "Seasonal drinks and new cups require repetitive manual classification every month",
  "a0": "Drop all monthly files in one folder and run one command or AI prompt",
  "a1": "Enforces true order dates, protects 9-digit leading-zero SKUs and carries balances forward",
  "a2": "All 7 sheets use live linked formulas with a plain-language reconciliation report",
  "a3": "Confirm new categories once; local rules persist on disk for future months",
  "d0_n": "Monthly P&L & Rollup",
  "d0_d": "Revenue, COGS, accrued expenses and margins with linked opening-to-closing totals.",
  "d1_n": "Food & Supply Ledgers",
  "d1_d": "Cleanly separated ingredient and packaging ledgers with leading-zero SKU protection.",
  "d2_n": "Deduplicated Stock Count",
  "d2_d": "Removes repeated system exports to establish one closing inventory baseline.",
  "d3_n": "Split Inbound, Brief & Audit",
  "d3_d": "Order-date split inbound tabs with separate freight, 4-tab manager brief and check list.",
  "f0_t": "Molly Tea Monthly Close Skill",
  "f0_d": "Split scattered tea-shop orders into ingredients and supplies, preserve 9-digit leading-zero SKUs, and reconcile freight, stock counts and carryover balances.",
  "f1_t": "Fandeng Bookstore Monthly Close Skill",
  "f1_d": "Deduplicate POS sales, apply two-layer purchase classification and highlight suspect unit costs for staff review, then compile verified figures, returns and inventory into one finance workbook.",
  "f2_t": "Paris Baguette Monthly Close Skill",
  "f2_d": "Enforce the bakery 26th-to-25th monthly cutoff, expand merged-date corporate charge rows, combine food and supply stock counts, and carry closing balances cleanly into next period."
}
};

(function initStoreBlueprintSite() {
  const html = document.documentElement;
  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = 'p1';

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const coverImg = document.getElementById('cover-img');
  const flowImg = document.getElementById('flow-img');
  const flowLink = document.getElementById('flow-link');
  const sibPageLink = document.getElementById('sibling-page-link');
  const promptMeta = document.getElementById('prompt-meta');
  const promptText = document.getElementById('prompt-text');
  const copyBtn = document.getElementById('copy-prompt');
  const copyStatus = document.getElementById('copy-status');
  const tabBtns = Array.from(document.querySelectorAll('[data-prompt-tab]'));

  function updateVisuals() {
    const coverSrc = `assets/cover-${lang}-${theme}.svg`;
    const flowSrc = `assets/flow-${lang}-${theme}.svg`;
    if (coverImg) coverImg.setAttribute('src', coverSrc);
    if (flowImg) flowImg.setAttribute('src', flowSrc);
    if (flowLink) flowLink.setAttribute('href', flowSrc);
    if (sibPageLink) {
      sibPageLink.setAttribute('href', `https://yuxuan6426.github.io/molly-psi-bot/${lang === 'en' ? '?lang=en' : ''}`);
    }
  }

  function updatePrompt() {
    const item = I18N[lang].prompts[activeTab];
    if (promptMeta) promptMeta.textContent = item.meta;
    if (promptText) promptText.textContent = item.text;
    tabBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.promptTab === activeTab);
    });
    if (copyStatus) copyStatus.textContent = '';
  }

  function applyState() {
    const dict = I18N[lang];
    html.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    html.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && key in dict) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    if (themeBtn) themeBtn.textContent = theme === 'light' ? 'DARK' : 'LIGHT';
    updateVisuals();
    updatePrompt();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'zh' ? 'en' : 'zh';
      applyState();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      applyState();
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.promptTab || 'p1';
      updatePrompt();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = I18N[lang].prompts[activeTab].text;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      if (copyStatus) copyStatus.textContent = I18N[lang].copied_msg;
    });
  }

  applyState();
})();
