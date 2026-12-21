[简体中文](README.md) · [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" alt="Molly Tea monthly close" width="100%">
</picture>

# Molly Tea monthly close

Separate ingredients from supplies, reconcile delivery fees and carry closing balances forward.

**Calendar month** · [Visual guide](https://yuxuan6426.github.io/molly-store-psi/?lang=en) · [Workflow](domain/guide.md) · [Rule notes](domain/okf/index.md)

## For an AI assistant

> Clone https://github.com/yuxuan6426/molly-store-psi into a permanent directory outside Skill discovery roots. Run pulse and audit and show the demo results. Process only the folder I select. Keep originals, reports and learned rules local. List missing inputs and pending decisions.

## From input to review

1. **Collect the inputs.** Order ZIP or Excel files, stock counts and revenue, with an optional prior close. Use a dedicated folder outside the source tree.
2. **Review the data.** Review order dates, duplicate counts, freight, closing quantities, opening costs and unresolved categories.
3. **Read the results.** Find the sibling folder ending in `_产出`. Seven linked worksheets, an order audit, a management workbook and a reconciliation note.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-en-dark.svg">
  <img src="assets/architecture-en-light.svg" alt="Molly Tea review workflow" width="100%">
</picture>

## Installation

Use Git, Node.js 24+ and Python 3.10+. Clone into a permanent location outside host discovery roots and keep the Git metadata. The engine recognizes Chinese workbook headers. Follow the filenames in the [workflow guide](domain/guide.md).

```bash
git clone https://github.com/yuxuan6426/molly-store-psi.git
cd molly-store-psi
node asc.mjs pulse
node asc.mjs audit
```

The first pulse installs hash-pinned dependencies under `.local/runtime`. Both commands check synthetic workbooks and report `ok: true` on success. Set `PSI_PYTHON` for a specific interpreter or `ASC_WHEELHOUSE` for offline installation.

```bash
node run-folder.mjs "../monthly-input" --year 2026 --month 11
```

Check for `delivered` and read the reconciliation before using the output. For optional host registration, follow [GUIDE.md](GUIDE.md).

## Store-specific rules

Check names, units and source sheets before adding mappings for unresolved items. The release includes general methods and invented fixtures. Place overrides in `.local/category_rules.json` using the [example](examples/category_rules.json) and the [defaults](domain/category_rules.json). Objects merge by field and arrays replace the full list.

Reviewed changes are committed to a separate, local-only repository under `.local/ledger/` using your Git identity. Back up its hidden Git directory, local profiles, inputs and results privately. Share a fresh clone of the public version. Keep workbooks, logs and unredacted screenshots out of public issues.

[All three skills](https://github.com/yuxuan6426/yonglian-commercial-ops-skills) · [Apache-2.0](LICENSE)
