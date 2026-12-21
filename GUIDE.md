# ASC 2 套件

先读 [本套件用法](domain/guide.md)，需要具体经验时读 [OKF 索引](domain/okf/index.md)。在用户项目中记录问题和准备调用的能力。以本文件目录下的 asc.mjs 为入口，路径有空格时加引号。领域专用命令以用法文档为准。

日常月结优先执行 run-folder.mjs。以下通用任务的输入必须由本套件 prepare 生成。使用项目内的相对路径。选择新任务名和新输出路径。

    node <suite>/asc.mjs plan --project . --task demo --goal "任务目标" --input job.json --output result.json
    node <suite>/asc.mjs run --project . --task demo
    node <suite>/asc.mjs status --project . --task demo
    node <suite>/asc.mjs resume --project . --task demo

中断后先核对项目 .asc/tasks/demo/task.json 中的目标、已完成步骤和版本。成功以 delivered、输出内容与 SHA-256 为准。把项目用途和交付记录留在项目。经确认的经验写入本机独立规则库的 OKF，规则变更需经领域验收。

收录经验时在临时 JSON 中填写 id、title、problem、method、evidence、harness 和 model，描述可复用的现象、做法与验证结果。使用 node asc.mjs learn --file <json> 将独立主题和索引提交到本机 .local/ledger 仓库。提交中断时使用原文件重试。以返回的 source 作为规则提案的依据，规则格式按领域文档约定。

维护时读 [自修复入口](repair/SKILL.md)。

分发前从目标项目核对宿主的原生 Skill 列表。同一发现范围内，目标名称只留一个入口。Codex 个人入口使用 ~/.agents/skills。其他宿主有多个发现目录时，将该范围的绝对路径写成 JSON 数组，传给 bind 的 --discovery-roots。安装后刷新原生列表，核对名称和路径。

## 可选宿主绑定

将下方路径替换成目标宿主专门用于发现 Skill 的目录。绑定只生成轻量入口，源码保留在固定永久目录。注册后运行审计并核对宿主清单。

```bash
node asc.mjs bind --host "../host-skills"
node asc.mjs audit
```

## 本机配置

`.local/category_rules.json` 只在本机保存，参考 [配置样例](examples/category_rules.json)。修改后重新规划任务。不要用门店原件覆盖 domain 下的通用配置。公开版的内置回归样例使用默认配置，以免私有规则改变演示数据。上线前另外用当前门店输入检查金额和分类。

确认需要记住的提案后可使用 `node evolve.mjs --proposal "<提案文件>" --harness "<实际宿主>" --model "<实际模型>"`。规则库在 `.local/ledger/` 内，独立于源码版本。使用 `node asc.mjs rules` 在本机查看生效规则，输出中可能含有经营信息。不要推送该目录或向其添加远端。
