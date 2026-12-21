import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { mkdirSync, mkdtempSync } from 'node:fs';
import { safe } from './lib/io.mjs';

const SUITE_ROOT = import.meta.dirname;
const ASC = join(SUITE_ROOT, 'asc.mjs');

function parseArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const nxt = argv[i + 1];
      if (!nxt || nxt.startsWith('--')) opts[k] = true;
      else { opts[k] = nxt; i++; }
    }
  }
  return opts;
}

function runAsc(args) {
  const r = spawnSync(process.execPath, [ASC, ...args], {
    cwd: SUITE_ROOT,
    encoding: 'utf8',
    windowsHide: true,
    maxBuffer: 32 * 1024 * 1024,
  });
  if (r.error) throw r.error;
  if (r.status !== 0) {
    throw new Error((r.stderr || r.stdout || `asc ${args.join(' ')} failed`).trim());
  }
  return JSON.parse((r.stdout || '').trim());
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || !opts.proposal) {
    console.log('Usage: node evolve.mjs --proposal <asc-rules-proposal.json> --harness "<Harness>" --model "<Model>" [--title "..."]');
    process.exit(opts.help ? 0 : 1);
  }
  const propPath = resolve(String(opts.proposal));
  if (!existsSync(propPath)) throw new Error(`Proposal file not found: ${propPath}`);
  const harness = String(opts.harness || 'WorkBuddy');
  const model = String(opts.model || 'AI-Agent');

  const prop = JSON.parse(readFileSync(propPath, 'utf8'));
  const patch = prop.rules_patch || {};
  const entries = Object.entries(patch);
  if (!entries.length) {
    console.log(JSON.stringify({ ok: true, applied: false, reason: 'Proposal contains no new rules to apply.' }, null, 2));
    return;
  }

  if (entries.length !== 1) throw new Error('Apply one reviewed rule group per proposal');
  const [rawId, ruleBody] = entries[0];
  const ruleId = String(opts.id || prop.rule_id || rawId).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const title = String(opts.title || `门店迭代纠偏沉淀：${ruleId}`);
  const local = safe(SUITE_ROOT, '.local');
  mkdirSync(local, { recursive: true });
  const staging = mkdtempSync(join(local, 'proposal-'));
  const learnTmp = join(staging, 'learn.json');
  const applyTmp = join(staging, 'apply.json');

  try {
    const learnPayload = {
      id: ruleId,
      title,
      problem: '门店月结中出现需要复核的商品分类、采购折扣或成本差异。',
      method: '将确认后的修订保存为本机规则。使用规则编号和验收记录追溯。',
      evidence: '已由操作人员复核本次提案。',
      harness,
      model,
    };
    writeFileSync(learnTmp, JSON.stringify(learnPayload, null, 2), 'utf8');
    const existing = runAsc(['rules']).book.events.find(item => item.id === ruleId);
    if (existing) {
      if (JSON.stringify(existing.rule) !== JSON.stringify(ruleBody)) throw new Error('Conflicting rule ID');
      console.log(JSON.stringify({ ok: true, applied: false, duplicate: true }));
      return;
    }
    const learned = runAsc(['learn', '--file', learnTmp]);

    const currentRules = runAsc(['rules']);
    const applyPayload = {
      id: ruleId,
      source: learned.source,
      harness,
      model,
      base: currentRules.commit,
      kind: 'add',
      rule: ruleBody,
    };
    writeFileSync(applyTmp, JSON.stringify(applyPayload, null, 2), 'utf8');
    const applied = runAsc(['apply', '--file', applyTmp]);

    console.log(JSON.stringify({ ok: true, applied: true, learned, result: applied }, null, 2));
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

try {
  main();
} catch (err) {
  console.error(JSON.stringify({ ok: false, error: err.message }));
  process.exit(1);
}
