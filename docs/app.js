const I18N = {
  "zh": {
    "nav_story": "门店故事",
    "nav_flow": "一图看懂",
    "nav_prompt": "一句话接入",
    "nav_compare": "以前 vs 现在",
    "nav_evolve": "越用越懂",
    "nav_family": "三店家族",
    "btn_repo": "GitHub 仓库",
    "sheet_meta_left": "门店月结 · 公开示例 · Apache-2.0",
    "sheet_pill": "自然月",
    "hero_title": "茉莉奶白月结助手",
    "hero_lead": "把订货明细分成食品和物耗，核对配送费、盘点差异与跨月结存。",
    "cta_prompt": "复制 WorkBuddy 一句话接入词",
    "cta_flow": "一图看懂怎么用",
    "cta_source": "打开 GitHub 仓库",
    "io1_tag": "第 1 步",
    "io1_title": "把当月资料放进一个文件夹",
    "io1_desc": "订货单 ZIP 或 Excel、系统盘点单、营收表。可附上期财务表。",
    "io2_tag": "第 2 步",
    "io2_title": "在同级目录查看结果",
    "io2_desc": "7 张联动工作表、订单明细、管理简报与差异报告。",
    "io3_tag": "第 3 步",
    "io3_title": "核对后再应用规则",
    "io3_desc": "检查订单日期和单据去重，再核对配送费、期末数量、期初成本以及待分类项。",
    "arch_kicker": "02 · 一图看懂全流程",
    "arch_title": "资料如何变成可复核的月报",
    "arch_caption": "纯矢量高清流程图（自动跟随语言与深浅色主题切换）",
    "arch_open": "新窗口查看高清原图 ↗",
    "prompt_kicker": "03 · WORKBUDDY 一句话工作台",
    "prompt_title": "把这段话交给你的 AI 助手",
    "tab_onboard": "1. 首次一句接入",
    "tab_monthly": "2. 运行月结",
    "tab_evolve": "3. 确认规则",
    "btn_copy": "复制这句话",
    "copied_msg": "已复制！直接粘贴发给 WorkBuddy 即可。",
    "prompts": {
      "onboard": {
        "meta": "安装与合成数据验证",
        "text": "请从 https://github.com/yuxuan6426/molly-store-psi 把 molly-store-psi 克隆到固定永久目录，检查依赖，执行 pulse 和 audit。先告诉我合成样例的结果，再读取我指定的月结目录。保留原件，指出资料缺口、待确认事项和输出路径。请把门店数据和学习记录留在本机。"
      },
      "monthly": {
        "meta": "把路径和年月替换为目标目录与账期",
        "text": "用 molly-store-psi 处理我指定的月结资料目录，先核对账期与所需输入。请保留原件，在同级目录输出，告诉我哪些数据需要确认。检查订单日期和单据去重，再核对配送费、期末数量、期初成本以及待分类项。"
      },
      "evolve": {
        "meta": "先看差异和影响范围",
        "text": "请列出建议保存的规则及来源。等我确认后再通过 evolve.mjs 保存到独立的本机规则库，请勿上传资料、输出文件或规则。"
      }
    },
    "cmp_kicker": "04 · 操作对照",
    "cmp_title": "手工核对和工具辅助",
    "before_h": "手工整理",
    "after_h": "使用本机助手",
    "deliv_h": "旁边的产出文件夹里，你会直接拿到什么",
    "evolve_kicker": "05 · 从第 1 天到第 6 个月",
    "evolve_title": "从首次安装到下月复用",
    "t0_t": "01 · 先验环境",
    "t0_d": "把源码放到固定目录，运行 pulse 和 audit。先用虚构样例验证环境和表格公式。",
    "t1_t": "02 · 核对当期",
    "t1_d": "检查订单日期和单据去重，再核对配送费、期末数量、期初成本以及待分类项。",
    "t2_t": "03 · 下月复用",
    "t2_d": "只在本机保存已确认的规则。下月检查回填结果，遇到新编码再复核。",
    "family_kicker": "06 · 三店独立开源家族",
    "family_title": "一店一仓库，各按自己的节奏越用越聪明",
    "f_molly_t": "茉莉奶白门店月结助手",
    "f_molly_d": "把订货明细分成食品和物耗，核对配送费、盘点差异与跨月结存。",
    "f_pb_t": "巴黎贝甜门店月结助手",
    "f_pb_d": "按跨月账期归集日营收，合并食品和物耗盘点，单独核对挂账与采购。",
    "f_fd_t": "樊登书店月结助手",
    "f_fd_d": "先把疑似错价交给店员复核，再将复核结果、采购退货和库存变动归到同一份月报。",
    "footer_left": "© 2026 缪雨轩 (yuxuan6426) · Apache-2.0 开源 · 通用方法与合成样例",
    "footer_right": "公开示例 · 门店配置留在本机",
    "b0": "几十张零散订货单手动拼表，同类货品和退单极易漏看或算重",
    "b1": "9 位商品编码一进表格就丢前导零，整列对账全断开、只能逐条肉眼核",
    "b2": "7 张财务表跨表联动脆弱，一不小心删错一行或漏算水费就对不上账",
    "b3": "每个月上新饮品原料、换新包装，下个月还要一遍遍重复分类",
    "a0": "所有当月资料直接放进一个文件夹，一句话在同级目录直接拿成品发财务",
    "a1": "系统自动按真实下单日期切账、牢牢守住前导零编码，并自动接上上月期末",
    "a2": "7 张财务工作表公式全活、修改任何数字自动联动重算，附带清晰核对清单",
    "a3": "遇上新品 AI 先在对话里问你一句，你点个头确认，下个月起自动归类不再打扰",
    "d0_n": "月报表 & 汇总",
    "d0_d": "当月营收、成本、费用暂估与毛利一目了然，各类物资期初、购进、领用、期末自动联动汇总",
    "d1_n": "食品类 & 物耗类主台账",
    "d1_d": "食品原料与包装耗材清清楚楚分账，牢牢守住 9 位编码前导零，盘点新增货品自动补齐",
    "d2_n": "物料盘点结果",
    "d2_d": "自动识别并去重系统导出的盘点副本，作为期末实盘数量与金额的统一基准",
    "d3_n": "物料入库-食品 & 物耗",
    "d3_d": "按真实下单日期合并同类项并干净拆成两张入库表，配送物流费单独列明不漏算",
    "d4_n": "订货对账 + 店长简版 + 核对清单",
    "d4_d": "额外附上完整订货合并明细方便抽查、4 页店长汇报简版，以及新品与差异核对说明"
  },
  "en": {
    "nav_story": "Story",
    "nav_flow": "How It Works",
    "nav_prompt": "Prompts",
    "nav_compare": "Before & After",
    "nav_evolve": "Growth",
    "nav_family": "Store Family",
    "btn_repo": "GitHub",
    "sheet_meta_left": "MONTHLY CLOSE · PUBLIC EXAMPLE · APACHE-2.0",
    "sheet_pill": "Calendar month",
    "hero_title": "Molly Tea Monthly Close",
    "hero_lead": "Separate ingredients from supplies, reconcile delivery fees and carry closing balances forward.",
    "cta_prompt": "Copy WorkBuddy Setup Prompt",
    "cta_flow": "See How It Works",
    "cta_source": "View on GitHub",
    "io1_tag": "STEP 01",
    "io1_title": "Drop Raw Files Into One Folder",
    "io1_desc": "Order ZIP or Excel files, stock counts and revenue, with an optional prior close.",
    "io2_tag": "STEP 02",
    "io2_title": "Review the output",
    "io2_desc": "Seven linked worksheets, an order audit, a management workbook and a reconciliation note.",
    "io3_tag": "STEP 03",
    "io3_title": "Confirm local rules",
    "io3_desc": "Review order dates, duplicate counts, freight, closing quantities, opening costs and unresolved categories.",
    "arch_kicker": "02 · HOW IT WORKS AT A GLANCE",
    "arch_title": "From inputs to a reviewable report",
    "arch_caption": "Crisp pure-vector diagram (switches automatically with language and theme)",
    "arch_open": "Open Full Vector Diagram ↗",
    "prompt_kicker": "03 · WORKBUDDY ONE-SENTENCE PROMPTS",
    "prompt_title": "Instructions for your AI assistant",
    "tab_onboard": "1. Set Up Once",
    "tab_monthly": "2. Run a close",
    "tab_evolve": "3. Review changes",
    "btn_copy": "Copy Prompt",
    "copied_msg": "Copied! Paste directly into WorkBuddy.",
    "prompts": {
      "onboard": {
        "meta": "Install and verify with synthetic workbooks",
        "text": "Clone https://github.com/yuxuan6426/molly-store-psi into a permanent directory outside Skill discovery roots. Run pulse and audit and show the demo results. Process only the folder I select. Keep originals, reports and learned rules local. List missing inputs and pending decisions."
      },
      "monthly": {
        "meta": "Specify your folder and accounting period",
        "text": "Use molly-store-psi with the folder I select. Verify the period and inputs. Preserve originals and report any missing data. Review order dates, duplicate counts, freight, closing quantities, opening costs and unresolved categories."
      },
      "evolve": {
        "meta": "Review the impact first",
        "text": "Explain each proposed rule and where it came from. Wait for approval, then use evolve.mjs to store it in the local ledger. Keep all materials and reports private."
      }
    },
    "cmp_kicker": "04 · WORKFLOW",
    "cmp_title": "Manual and assisted review",
    "before_h": "Manual checks",
    "after_h": "With this skill",
    "deliv_h": "What You Receive in the Sibling Output Folder",
    "evolve_kicker": "05 · DAY 1 TO MONTH 6",
    "evolve_title": "From setup to the next close",
    "t0_t": "01 · Environment",
    "t0_d": "Use a permanent directory. Run pulse and audit to check dependencies and formulas on synthetic data.",
    "t1_t": "02 · Check the period",
    "t1_d": "Review order dates, duplicate counts, freight, closing quantities, opening costs and unresolved categories.",
    "t2_t": "03 · Next cycle",
    "t2_d": "Keep approved rules local. Check the next report and review any new items.",
    "family_kicker": "06 · THREE-STORE OPEN-SOURCE FAMILY",
    "family_title": "One Repository per Store Format, Growing Independently",
    "f_molly_t": "Molly Tea Monthly Close Assistant",
    "f_molly_d": "Separate ingredients from supplies, reconcile delivery fees and carry closing balances forward.",
    "f_pb_t": "Paris Baguette Monthly Close Assistant",
    "f_pb_d": "Group revenue by the cutoff period, merge food and supply counts, and check charges and purchases.",
    "f_fd_t": "Fandeng Bookstore",
    "f_fd_d": "Flag unusual costs for review, then combine corrected sales, purchasing and inventory in one report.",
    "footer_left": "© 2026 缪雨轩 (yuxuan6426) · Apache-2.0 · Pure skill workflows only — zero private store data",
    "footer_right": "Public examples · Local store settings",
    "b0": "Dozens of scattered order files stitched by hand with constant duplicate-item risk",
    "b1": "Spreadsheets silently drop leading zeros on 9-digit SKUs, breaking cross-sheet lookups",
    "b2": "Fragile formulas across 7 finance sheets break whenever a row or utility fee shifts",
    "b3": "Every seasonal drink or cup has to be classified manually all over again each month",
    "a0": "Drop everything into one folder; get finance-ready books in a clean sibling folder",
    "a1": "Enforces true order dates, protects leading zeros, and rolls over last month's closing",
    "a2": "All 7 sheets stay live and linked so any update recalculates cleanly, with a check note",
    "a3": "AI asks once about brand-new items in chat; confirm once and future months remember",
    "d0_n": "Monthly P&L & Category Rollup",
    "d0_d": "Clear revenue, COGS, accrued expenses, and margin alongside live opening-to-closing totals.",
    "d1_n": "Food & Consumables Ledgers",
    "d1_d": "Cleanly separated Food and Packaging ledgers with leading-zero SKU protection and auto-added counts.",
    "d2_n": "Deduplicated Stock Count",
    "d2_d": "Cleans duplicate system count exports to serve as the single closing-inventory source of truth.",
    "d3_n": "Food & Consumables Inbound",
    "d3_d": "Order-date merged purchase receipts split cleanly into two tabs with freight tracked separately.",
    "d4_n": "Order Log, Brief & Check Note",
    "d4_d": "Includes a merged order audit book, a 4-tab manager summary, and a plain-language review note."
  }
};

(function initBlueprintSite() {
  const html = document.documentElement;
  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = 'onboard';

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const archImg = document.getElementById('arch-img');
  const archLink = document.getElementById('arch-link');
  const promptMeta = document.getElementById('prompt-meta');
  const promptText = document.getElementById('prompt-text');
  const copyBtn = document.getElementById('copy-prompt');
  const copyStatus = document.getElementById('copy-status');
  const tabBtns = Array.from(document.querySelectorAll('[data-prompt-tab]'));

  function updateDiagram() {
    const src = `assets/architecture-${lang}-${theme}.svg`;
    if (archImg) archImg.setAttribute('src', src);
    if (archLink) archLink.setAttribute('href', src);
  }

  function updatePrompt() {
    const dict = I18N[lang];
    const item = dict.prompts[activeTab];
    if (promptMeta) promptMeta.textContent = item.meta;
    if (promptText) promptText.textContent = item.text;
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.promptTab === activeTab);
    });
    if (copyStatus) copyStatus.textContent = '';
  }

  function applyState() {
    const dict = I18N[lang];
    html.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    html.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && key in dict) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    if (themeBtn) themeBtn.textContent = theme === 'light' ? 'DARK' : 'LIGHT';
    updateDiagram();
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

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.promptTab || 'onboard';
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
