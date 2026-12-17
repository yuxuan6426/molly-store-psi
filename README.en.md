[简体中文](README.md) | [English](README.en.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="Molly Tea Monthly Close Assistant" src="assets/banner-light.svg" width="100%">
</picture>

# Molly Tea Monthly Close Assistant

> Drop a month's scattered order sheets, stock counts, and sales sheet into one folder, say one sentence to WorkBuddy, and pick up a finance-ready workbook right next door—confirm new items once and AI remembers every month after.

- **Interactive Blueprint Site**: [https://yuxuan6426.github.io/molly-store-psi/](https://yuxuan6426.github.io/molly-store-psi/) (bilingual ZH/EN, Light/Dark themes, 1-click WorkBuddy prompt copy)

## A Real Store Story

Around the 25th of every month, the hardest shift at a busy tea shop isn't behind the counter—it's closing the monthly inventory and finance pack. Staff used to wrestle with dozens of scattered daily order exports, manually merge duplicate items, fight spreadsheets that silently strip leading zeros from 9-digit product codes, split food ingredients from cups and bags, and patch fragile formulas across seven linked sheets late into the evening.

We turned our real store's proven workflow into an open-source, AI-native assistant. Put all of this month's raw files into one folder and ask WorkBuddy in plain language. Minutes later, a clean sibling output folder appears beside your original files with the complete 7-sheet live-formula finance workbook, a merged order audit log, a concise manager summary, and a plain-language checklist—while your source files stay untouched.

> [!IMPORTANT]
> **Zero Private Store Data**: This repository contains pure AI skill workflows and business logic only—**no real store invoices, stock counts, or financial reports are ever included**. Everything runs locally on your own monthly folder.

---

## Before vs. After

### Before: Month-End Overtime & Fragile Spreadsheets

- Dozens of scattered order files stitched by hand with constant duplicate-item risk
- Spreadsheets silently drop leading zeros on 9-digit SKUs, breaking cross-sheet lookups
- Fragile formulas across 7 finance sheets break whenever a row or utility fee shifts
- Every seasonal drink or cup has to be classified manually all over again each month

### After: One Folder In, Finance-Ready Books Out

- Drop everything into one folder; get finance-ready books in a clean sibling folder
- Enforces true order dates, protects leading zeros, and rolls over last month's closing
- All 7 sheets stay live and linked so any update recalculates cleanly, with a check note
- AI asks once about brand-new items in chat; confirm once and future months remember

---

## One-Sentence Setup in WorkBuddy

No coding or terminal commands required. Paste this single sentence into **WorkBuddy** (or Claude Code, Codex, or Antigravity) to install the assistant permanently on your computer:

```text
Please install https://github.com/yuxuan6426/molly-store-psi.git into the permanent folder D:\ASC\suites\molly-store-psi (or ~/ASC/suites/molly-store-psi on macOS/Linux), follow its guide to initialize and register it in my skills list, and let me know once it is ready.
```

### Every Month-End: Share One Folder, Pick Up Ready Books

Put all of this month's raw spreadsheets into one folder and share its path. Finished workbooks appear automatically in a sibling `<folder>_产出` directory while your original files stay untouched:

```text
Please use molly-store-psi to prepare this month's store finance pack from the folder `D:\StoreReports\2026-12-Molly`. Write the finished files into the sibling output folder and summarize key totals plus anything I should double-check.
```

> Example: `D:\StoreReports\2026-12-Molly` → ready outputs in `D:\StoreReports\2026-12-Molly_产出`

### Gets Smarter With Your Store Every Month

Tea shops launch new toppings, syrups, and seasonal cups constantly. Whenever an unfamiliar item appears, AI never guesses blindly—it highlights it in chat and waits for your call. Confirm once, and every future close handles it automatically.

Once you approve what it noticed, one short reply locks the learning in:

```text
I confirm the new item categories you listed (for example, 010203456 as Food and 020889911 as Consumables). Please save these permanently so next month classifies them automatically.
```

---

## How It Works at a Glance

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/architecture-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/architecture-en-light.svg">
  <img alt="Molly Tea Monthly Close Assistant Workflow Blueprint" src="assets/architecture-en-light.svg" width="100%">
</picture>

---

## What Appears in the Sibling Output Folder

- **Monthly P&L & Category Rollup**
  Clear revenue, COGS, accrued expenses, and margin alongside live opening-to-closing totals.
- **Food & Consumables Ledgers**
  Cleanly separated Food and Packaging ledgers with leading-zero SKU protection and auto-added counts.
- **Deduplicated Stock Count**
  Cleans duplicate system count exports to serve as the single closing-inventory source of truth.
- **Food & Consumables Inbound**
  Order-date merged purchase receipts split cleanly into two tabs with freight tracked separately.
- **Order Log, Brief & Check Note**
  Includes a merged order audit book, a 4-tab manager summary, and a plain-language review note.

---

## Day 1 to Month 6: How Store Life Changes

- **Day 1 · Ready in One Sentence**
  Paste one plain sentence into WorkBuddy; it installs cleanly into a permanent folder with zero terminal hassle.
- **Month 1 · Close on Time**
  Drop this month's folder to receive the full finance pack in minutes; confirm a handful of new items in chat.
- **Month 6 · Feels Like a Veteran Teammate**
  Seasonal ingredients and packaging are already remembered—month-end becomes drop, glance, and send.

---

## Three-Store Open-Source Family

Born from real operations across three different retail formats, split into three independent repositories so each store grows its own business memory cleanly:

- [`molly-store-psi`](https://github.com/yuxuan6426/molly-store-psi) — Molly Tea Monthly Close Assistant (this repository)
- [`paris-baguette-psi`](https://github.com/yuxuan6426/paris-baguette-psi) — Paris Baguette Monthly Close Assistant
- [`fandeng-bookstore-psi`](https://github.com/yuxuan6426/fandeng-bookstore-psi) — Fan Deng Bookstore Monthly Close Assistant

---

<details>
<summary>Developer & Automation Reference (CLI)</summary>

Requires **Node.js `>=20`** and **Python `>=3.10`**:

```bash
# 1. Clone into a fixed permanent folder (never a temporary session directory)
git clone https://github.com/yuxuan6426/molly-store-psi.git ~/ASC/suites/molly-store-psi
cd ~/ASC/suites/molly-store-psi

# 2. Initialize the isolated runtime and bind into your local skills directory
node asc.mjs pulse
node asc.mjs bind --host ~/.agents/skills

# 3. Process one monthly input folder -> sibling <folder>_产出
node run-folder.mjs "D:\StoreReports\2026-12-Molly"

# 4. Save confirmed learning safely
node evolve.mjs --proposal "<path/to/proposal.json>" --harness "WorkBuddy" --model "<Model>"
```

See [GUIDE.md](GUIDE.md) and [domain/guide.md](domain/guide.md) for technical documentation.

</details>

---

## License

Licensed under the [Apache License 2.0](LICENSE).
