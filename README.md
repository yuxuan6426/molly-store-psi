[简体中文](README.md) · [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" alt="茉莉奶白月结助手" width="100%">
</picture>

# 茉莉奶白门店月结助手

把订货明细分成食品和物耗，核对配送费、盘点差异与跨月结存。

**自然月**　·　[操作图解](https://yuxuan6426.github.io/molly-store-psi/)　·　[业务用法](domain/guide.md)　·　[规则说明](domain/okf/index.md)

## 交给 AI 助手

> 请从 https://github.com/yuxuan6426/molly-store-psi 把 molly-store-psi 克隆到固定永久目录，检查依赖，执行 pulse 和 audit。先告诉我合成样例的结果，再读取我指定的月结目录。保留原件，指出资料缺口、待确认事项和输出路径。请把门店数据和学习记录留在本机。

## 跑一次月结

1. **准备资料**　订货单 ZIP 或 Excel、系统盘点单、营收表。可附上期财务表。 请放到源码目录之外的独立文件夹。
2. **核对数据**　检查订单日期和单据去重，再核对配送费、期末数量、期初成本以及待分类项。
3. **查看结果**　在输入目录旁边的 `_产出` 文件夹查看结果。7 张联动工作表、订单明细、管理简报与差异报告。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-zh-dark.svg">
  <img src="assets/architecture-zh-light.svg" alt="茉莉奶白资料、复核与月结流程" width="100%">
</picture>

## 安装与验证

准备 Git、Node.js 24 或以上版本，以及 Python 3.10 或以上版本。使用固定永久目录，放在宿主的技能发现目录之外。请保留 `.git` 目录，任务恢复和规则版本核对会用到它。

```bash
git clone https://github.com/yuxuan6426/molly-store-psi.git
cd molly-store-psi
node asc.mjs pulse
node asc.mjs audit
```

首次运行按哈希锁定的版本安装依赖到 `.local/runtime`。`pulse` 和 `audit` 使用合成样例自检，成功时返回 `ok: true`。离线环境可在 `ASC_WHEELHOUSE` 指定所需的 wheel 目录，`PSI_PYTHON` 可指定 Python 可执行文件。

将下方路径换成本机输入目录，年月填入目标账期。处理完后核对 `status` 为 `delivered`、产物路径和差异报告。

```bash
node run-folder.mjs "../月结资料" --year 2026 --month 11
```

如果要在宿主里发现这个 Skill，请按 [GUIDE](GUIDE.md) 用 `bind` 生成一个入口。同名入口已存在时先核对来源。

## 门店配置与隐私

公开仓库提供通用方法、示例规则和虚构业务数据。遇到无法确认的分类时，先核对物料名称、单位和来源表，再补本机映射。

- 从 [示例配置](examples/category_rules.json) 选取所需字段，在本机创建 `.local/category_rules.json`。对象按字段合并，数组整项替换。使用前核对 [默认配置](domain/category_rules.json) 和门店口径。
- 负责人确认提案后，`evolve.mjs` 将规则和经验写入 `.local/ledger/` 的独立 Git 仓库。该仓库没有远端，学习需要本机 Git 已配置提交身份。主仓库保留空白规则。
- 请单独私备本机配置、`.local/ledger/`（包括内部的 `.git`）、业务原件和输出。升级前先完成备份。对外分享时只使用干净的公开仓库。请勿向公开 Issue 上传工作簿、日志、完整报表或未脱敏的截图。

## 同系列

[樊登书店](https://github.com/yuxuan6426/fandeng-bookstore-psi) · [巴黎贝甜](https://github.com/yuxuan6426/paris-baguette-psi) · [三店合辑](https://github.com/yuxuan6426/yonglian-commercial-ops-skills) · [Apache-2.0](LICENSE)
