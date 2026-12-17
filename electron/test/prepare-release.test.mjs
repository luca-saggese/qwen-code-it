import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(
  new URL('../scripts/prepare-release.sh', import.meta.url),
);
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'qwen-electron-release-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const upstream = path.join(root, 'upstream');
  const local = path.join(root, 'local');
  const origin = path.join(root, 'origin.git');
  const git = (cwd, ...args) =>
    execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  fs.mkdirSync(upstream);
  git(upstream, 'init', '-b', 'main');
  git(upstream, 'config', 'user.name', 'test');
  git(upstream, 'config', 'user.email', 'test@example.com');
  fs.writeFileSync(path.join(upstream, 'shared.txt'), 'base\n');
  git(upstream, 'add', '.');
  git(upstream, 'commit', '-m', 'baseline');
  git(root, 'clone', '--bare', upstream, origin);
  git(root, 'clone', origin, local);
  git(local, 'checkout', '-b', 'italian');
  git(local, 'config', 'user.name', 'test');
  git(local, 'config', 'user.email', 'test@example.com');
  git(
    local,
    'config',
    `url.${upstream}.insteadOf`,
    'https://github.com/QwenLM/qwen-code.git',
  );
  fs.mkdirSync(path.join(local, 'electron'));
  fs.writeFileSync(
    path.join(local, 'electron/package.json'),
    JSON.stringify({
      name: 'qwen-code-electron',
      version: '0.30.3',
      private: true,
    }),
  );
  fs.writeFileSync(
    path.join(local, 'electron/package-lock.json'),
    JSON.stringify({
      name: 'qwen-code-electron',
      version: '0.30.3',
      lockfileVersion: 3,
      packages: { '': { name: 'qwen-code-electron', version: '0.30.3' } },
    }),
  );
  fs.writeFileSync(path.join(local, 'italian.txt'), 'Italiano\n');
  git(local, 'add', '.');
  git(local, 'commit', '-m', 'desktop and Italian');
  git(local, 'push', 'origin', 'italian');
  fs.mkdirSync(path.join(root, 'bin'));
  fs.writeFileSync(
    path.join(root, 'bin/gh'),
    '#!/bin/sh\nprintf "%s\\n" "$PUBLISHED_TAG"\n',
    { mode: 0o755 },
  );
  const output = path.join(root, 'output');
  const run = (published = '') =>
    spawnSync('bash', [script], {
      cwd: local,
      encoding: 'utf8',
      env: {
        ...process.env,
        PATH: `${root}/bin:${process.env.PATH}`,
        GITHUB_REPOSITORY: 'test/fork',
        GITHUB_OUTPUT: output,
        FORCE_RELEASE: 'false',
        PUBLISHED_TAG: published,
      },
    });
  return { root, upstream, local, origin, output, git, run };
}

test('weekly sync merges upstream, preserves Italian and pushes an incremented desktop version', (t) => {
  const f = fixture(t);
  fs.writeFileSync(path.join(f.upstream, 'shared.txt'), 'upstream update\n');
  f.git(f.upstream, 'commit', '-am', 'upstream update');
  const upstreamSha = f.git(f.upstream, 'rev-parse', 'HEAD');
  const result = f.run('electron-v0.30.3');
  assert.equal(result.status, 0, result.stderr + result.stdout);
  assert.equal(
    fs.readFileSync(path.join(f.local, 'italian.txt'), 'utf8'),
    'Italiano\n',
  );
  assert.equal(
    JSON.parse(fs.readFileSync(path.join(f.local, 'electron/package.json')))
      .version,
    '0.30.4',
  );
  assert.equal(
    f.git(f.local, 'rev-parse', 'HEAD'),
    f.git(f.origin, 'rev-parse', 'italian'),
  );
  f.git(f.local, 'merge-base', '--is-ancestor', upstreamSha, 'HEAD');
  assert.match(
    fs.readFileSync(f.output, 'utf8'),
    /changed=true\nversion=0.30.4\nsha=/,
  );
});
test('an already published, up-to-date branch does not build or change version', (t) => {
  const f = fixture(t);
  const before = f.git(f.local, 'rev-parse', 'HEAD');
  const result = f.run('electron-v0.30.3');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(f.git(f.local, 'rev-parse', 'HEAD'), before);
  assert.equal(fs.readFileSync(f.output, 'utf8'), 'changed=false\n');
});
test('merge conflicts abort and leave the remote Italian branch untouched', (t) => {
  const f = fixture(t);
  fs.writeFileSync(path.join(f.local, 'shared.txt'), 'Italian customization\n');
  f.git(f.local, 'commit', '-am', 'customize');
  f.git(f.local, 'push', 'origin', 'italian');
  const before = f.git(f.origin, 'rev-parse', 'italian');
  fs.writeFileSync(
    path.join(f.upstream, 'shared.txt'),
    'conflicting upstream\n',
  );
  f.git(f.upstream, 'commit', '-am', 'conflict');
  const result = f.run('electron-v0.30.3');
  assert.notEqual(result.status, 0);
  assert.match(result.stdout, /conflicts/);
  assert.equal(f.git(f.origin, 'rev-parse', 'italian'), before);
  assert.equal(f.git(f.local, 'status', '--porcelain'), '');
});
