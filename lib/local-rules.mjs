import { existsSync, mkdtempSync, realpathSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { ensure, git, repo, safe } from './io.mjs';

// A local ledger keeps the tested Git transaction protocol without adding
// receipts, rules, or notes to the public checkout's object database.
export function ledgerRoot(root, create) {
  const local = safe(root, '.local');
  const dest = safe(local, 'ledger');
  if (!existsSync(dest) && !create) return root;
  ensure(git(root, 'check-ignore', '--no-index', '.local/ledger/rules.json'),
    'Restore the ignore rule for .local/ before recording store information');
  if (!existsSync(dest)) {
    ensure(!git(root, 'status', '--porcelain'), 'Use a clean suite checkout');
    const stage = mkdtempSync(join(local, 'ledger-'));
    // --no-local copies objects. No shared .git directory, alternates or hardlinks.
    git(root, 'clone', '--quiet', '--no-local', '--no-tags', '--single-branch', '--', root, stage);
    git(stage, 'remote', 'remove', 'origin');
    git(stage, 'config', '--local', 'push.default', 'nothing');
    ensure(git(stage, 'rev-parse', 'HEAD') === git(root, 'rev-parse', 'HEAD'),
      'Suite changed during local initialization');
    renameSync(stage, dest);
  }
  repo(dest);
  const internal = safe(dest, '.git');
  ensure(realpathSync(git(dest, 'rev-parse', '--absolute-git-dir')) === realpathSync(internal)
    && !existsSync(join(internal, 'commondir')) && !existsSync(join(internal, 'objects/info/alternates'))
    && !git(dest, 'remote') && git(dest, 'config', '--local', '--get', 'push.default') === 'nothing',
    'The store ledger must be an independent local repository with no remote');
  return dest;
}

