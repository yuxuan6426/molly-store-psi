**简体中文** · [English](README.en.md)　/　自然月账期　/　[产品页](https://yuxuan6426.github.io/molly-store-psi/)　/　[业务用法](domain/guide.md)　/　[Apache-2.0](LICENSE)

# 茉莉奶白月结 Skill

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-zh-dark.svg">
  <img src="assets/cover-zh-light.svg" alt="茉莉奶白月结 Skill" width="100%">
</picture>

把茶饮门店零散的订货单拆分为食品原料与包装耗材，守住 9 位编码前导零，自动核对配送费、盘点差异与跨月结存。

**本仓库为命令行与 AI 助手套件形态**（无界面、规则可留在本机跨月复用）。如果需要可视化对话工作台与附件版本管理，可使用同店 [**茉莉奶白月结工作台（Bot）**](https://github.com/yuxuan6426/molly-psi-bot)（[产品页](https://yuxuan6426.github.io/molly-psi-bot/)）。

## 交给 AI 助手运行

将下面这段提示词复制给任意能读取本机文件并执行命令的 AI 助手（如 Codex、Claude Code、Antigravity 等）：

```text
请把 https://github.com/yuxuan6426/molly-store-psi 克隆到固定永久目录（Windows 用 D:/StoreLab/molly-store-psi，macOS/Linux 用 ~/StoreLab/molly-store-psi，不要放在临时目录或技能发现目录内）。
先检查依赖并用合成样例执行 node asc.mjs pulse 与 node asc.mjs audit，告诉我自检结果。
随后仅处理我指定的月结资料目录：保持原始文件不动，明确列出资料缺口、待确认事项与输出路径。
所有门店数据、本机配置与确认后的规则记录都只留在本机，严禁上传。
```

## 业务流程

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/flow-zh-dark.svg">
  <img src="assets/flow-zh-light.svg" alt="茉莉奶白月结业务流程" width="100%">
</picture>

1. **归集当月资料**　将订货单（ZIP 或 Excel）、系统盘点表、日营收表以及可选的上期财务表，放入源码目录之外的独立文件夹。
2. **合并去重与核对**　按真实下单日期归集当期单据，自动去除重复盘点副本，标出配送费、期末数量、期初成本及未分类商品。
3. **查看月报与沉淀规则**　在输入目录同级的 `_产出` 文件夹获取 7 张联动公式工作表、订货核对明细、管理简报与差异说明；经确认的新分类可留在本机供下月复用。

## 在本机安装与验证

准备 Git、Node.js 24+ 与 Python 3.10+。请使用固定永久目录并保留 `.git`（任务恢复与规则版本校验需要依赖它）：

```bash
git clone https://github.com/yuxuan6426/molly-store-psi.git D:/StoreLab/molly-store-psi
cd D:/StoreLab/molly-store-psi
node asc.mjs pulse
node asc.mjs audit
```

首次运行会按哈希锁定安装依赖到 `.local/runtime`，并使用合成样例完成环境与公式自检（成功返回 `ok: true`）。离线环境可通过 `ASC_WHEELHOUSE` 指定 wheel 目录，通过 `PSI_PYTHON` 指定 Python 路径。

将下方路径与年月替换为目标目录与账期，运行完成后核对 `status` 为 `delivered`、输出路径与差异报告：

```bash
node run-folder.mjs "../月结资料" --year 2026 --month 11
```

如需将本 Skill 注册到宿主的技能发现目录，请按 [GUIDE.md](GUIDE.md) 执行 `bind`；业务口径与规则细节见 [业务用法](domain/guide.md) 与 [规则说明](domain/okf/index.md)。

## 门店配置与数据边界

公开仓库只包含通用核算方法、示例规则与虚构样例。遇到未分类商品时，先核对名称、单位与来源表，再补充本机映射。

- **本机覆盖配置**：从 [示例配置](examples/category_rules.json) 选取所需字段，在本机创建 `.local/category_rules.json`（对象按字段合并，数组整项替换）；修改前先核对 [默认配置](domain/category_rules.json)。
- **规则确认与沉淀**：负责人确认提案后，`evolve.mjs` 将规则与经验写入 `.local/ledger/` 下的独立本机 Git 仓库（无远端，需配置本机 Git 身份），主仓库始终保持通用空白规则。
- **隐私与备份**：请单独私备本机配置、`.local/ledger/`、业务原件与月报产出；对外分享只使用干净公开仓库，切勿向公开 Issue 上传真实工作簿、日志或未脱敏截图。

## 同店双形态与同系列门店

- **[茉莉奶白月结工作台（Bot）](https://github.com/yuxuan6426/molly-psi-bot)** `桌面与 Web 工作台` · [产品页](https://yuxuan6426.github.io/molly-psi-bot/)  
  同一家门店的可视化对话工作台形态，支持按月工作文件夹、冲突原件保留与版本确认。
- **[樊登书店月结 Skill](https://github.com/yuxuan6426/fandeng-bookstore-psi)** `Skill 套件` · [产品页](https://yuxuan6426.github.io/fandeng-bookstore-psi/)  
  收银去重、疑似错价人工复核与多表财务定稿
- **[巴黎贝甜月结 Skill](https://github.com/yuxuan6426/paris-baguette-psi)** `Skill 套件` · [产品页](https://yuxuan6426.github.io/paris-baguette-psi/)  
  上月 26 日至本月 25 日跨月切期、挂账展开与双盘点合并
