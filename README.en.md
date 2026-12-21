[简体中文](README.md) · **English**　/　Calendar month　/　[Product Page](https://yuxuan6426.github.io/molly-store-psi/?lang=en)　/　[Workflow Guide](domain/guide.md)　/　[Apache-2.0](LICENSE)

# Molly Tea Monthly Close Skill

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/cover-en-dark.svg">
  <img src="assets/cover-en-light.svg" alt="Molly Tea Monthly Close Skill" width="100%">
</picture>

Split scattered tea-shop orders into ingredients and supplies, preserve 9-digit leading-zero SKUs, and reconcile freight, stock counts and carryover balances.

**This repository is the CLI and AI-agent skill edition** (headless workflow with local rule persistence). If you prefer an interactive desktop and Web workbench with attachment versioning, see [**Molly Tea Store Workbench (Bot)**](https://github.com/yuxuan6426/molly-psi-bot) ([Product Page](https://yuxuan6426.github.io/molly-psi-bot/?lang=en)).

## Run with an AI assistant

Copy this prompt into any AI coding or desktop assistant that can read local files and run commands (Codex, Claude Code, Antigravity, etc.):

```text
Clone https://github.com/yuxuan6426/molly-store-psi into a permanent directory outside Skill discovery roots (D:/StoreLab/molly-store-psi on Windows or ~/StoreLab/molly-store-psi on macOS/Linux).
Verify dependencies and run synthetic self-checks with `node asc.mjs pulse` and `node asc.mjs audit`, then show me the results.
Process only the monthly folder I select. Keep original files untouched and report missing inputs, items requiring confirmation and output paths.
Keep all store data, local overrides and confirmed rules strictly on this machine.
```

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/flow-en-dark.svg">
  <img src="assets/flow-en-light.svg" alt="Molly Tea Monthly Close Flow" width="100%">
</picture>

1. **Collect monthly inputs** — Place order ZIP or Excel files, stock counts, daily revenue and an optional prior finance workbook in a dedicated folder outside the source tree.
2. **Reconcile and review** — Group orders by true order date, deduplicate repeated stock exports, and review freight, closing quantities, opening costs and unresolved categories.
3. **Read reports and save rules** — Open the sibling `_产出` folder for 7 linked worksheets, an order audit, a manager summary and a discrepancy note. Confirmed categories can be saved locally for next month.

## Local installation and check

Requires Git, Node.js 24+ and Python 3.10+. Clone into a permanent location outside host discovery roots and keep `.git` metadata. Workbook headers follow Chinese retail accounting labels (see [Workflow Guide](domain/guide.md)).

```bash
git clone https://github.com/yuxuan6426/molly-store-psi.git ~/StoreLab/molly-store-psi
cd ~/StoreLab/molly-store-psi
node asc.mjs pulse
node asc.mjs audit
```

The first run installs hash-pinned Python dependencies into `.local/runtime` and validates formulas against synthetic workbooks (`ok: true`). Set `PSI_PYTHON` for a custom interpreter or `ASC_WHEELHOUSE` for offline wheels.

```bash
node run-folder.mjs "../monthly-input" --year 2026 --month 11
```

Confirm `status: delivered` and inspect the reconciliation report before forwarding files. For host skill registration, see [GUIDE.md](GUIDE.md) and [Rule Notes](domain/okf/index.md).

## Store configuration and data boundary

The public repository ships general accounting methods, example rules and synthetic fixtures. Verify names, units and source sheets before adding local mappings for new items.

- **Local overrides**: Create `.local/category_rules.json` using fields from the [example config](examples/category_rules.json) and [defaults](domain/category_rules.json) (objects merge by key; arrays replace in full).
- **Local rule ledger**: After review, `evolve.mjs` commits confirmed rules into a standalone local-only Git repository under `.local/ledger/` using your local Git identity. The public repository keeps blank defaults.
- **Privacy and backup**: Back up local overrides, `.local/ledger/`, raw files and reports privately. Keep real spreadsheets, logs and unredacted screenshots out of public issues.

## Dual edition and sibling stores

- **[Molly Tea Store Workbench (Bot)](https://github.com/yuxuan6426/molly-psi-bot)** `Desktop & Web Workbench` · [Product Page](https://yuxuan6426.github.io/molly-psi-bot/?lang=en)  
  Interactive chat workbench edition for the same store format with monthly folders, conflict retention and versioned sign-off.
- **[Fandeng Bookstore Skill](https://github.com/yuxuan6426/fandeng-bookstore-psi)** `Skill Suite` · [Product Page](https://yuxuan6426.github.io/fandeng-bookstore-psi/?lang=en)  
  POS deduplication, suspect-cost review and multi-sheet finance close
- **[Paris Baguette Skill](https://github.com/yuxuan6426/paris-baguette-psi)** `Skill Suite` · [Product Page](https://yuxuan6426.github.io/paris-baguette-psi/?lang=en)  
  26th–25th cutoff close, merged-date charges and dual stock count rollup
