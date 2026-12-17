import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const repoRoot = path.resolve(appRoot, '..');
const runtimeRoot = path.join(appRoot, 'runtime', 'qwen');
const distRoot = path.join(repoRoot, 'dist');

if (process.platform !== 'darwin') {
  throw new Error('The imported Electron build currently supports macOS only.');
}
if (Number(process.versions.node.split('.')[0]) < 22) {
  throw new Error('Building the desktop runtime requires Node.js 22 or newer.');
}
if (!process.argv.includes('--skip-build')) {
  const npm = process.env.npm_execpath;
  if (!npm) throw new Error('Run this script through npm run prepare:runtime.');
  for (const command of ['build', 'bundle']) {
    execFileSync(process.execPath, [npm, 'run', command], {
      cwd: repoRoot,
      env: { ...process.env, QWEN_ELECTRON_BUILD: 'true' },
      stdio: 'inherit',
    });
  }
}
for (const asset of ['cli.js', 'web-shell/index.html', 'web-shell/assets']) {
  if (!fs.existsSync(path.join(distRoot, asset))) {
    throw new Error(
      `Missing ${asset}; run npm run build && npm run bundle first.`,
    );
  }
}

fs.rmSync(runtimeRoot, { recursive: true, force: true });
fs.mkdirSync(runtimeRoot, { recursive: true });
fs.cpSync(distRoot, runtimeRoot, {
  recursive: true,
  dereference: true,
  filter: (source) => path.basename(source) !== 'node_modules',
});
const metadata = JSON.parse(
  fs.readFileSync(path.join(repoRoot, 'package.json')),
);
fs.writeFileSync(
  path.join(runtimeRoot, 'package.json'),
  JSON.stringify({
    name: metadata.name,
    version: metadata.version,
    type: 'module',
    config: metadata.config,
    engines: metadata.engines,
  }),
);
fs.copyFileSync(
  path.join(repoRoot, 'LICENSE'),
  path.join(runtimeRoot, 'LICENSE'),
);

// Native modules stay outside ASAR and run under the same Node that built them.
const nodeRoot = path.dirname(path.dirname(process.execPath));
const nodeBin = path.join(runtimeRoot, 'node', 'bin');
fs.mkdirSync(nodeBin, { recursive: true });
fs.copyFileSync(process.execPath, path.join(nodeBin, 'node'));
fs.chmodSync(path.join(nodeBin, 'node'), 0o755);
fs.copyFileSync(
  path.join(nodeRoot, 'LICENSE'),
  path.join(runtimeRoot, 'node', 'LICENSE'),
);

function packageRoot(name, from) {
  const require = createRequire(path.join(from, 'package.json'));
  for (const modules of require.resolve.paths(name) || []) {
    const candidate = path.join(modules, name);
    if (fs.existsSync(path.join(candidate, 'package.json'))) {
      return fs.realpathSync(candidate);
    }
  }
  throw Object.assign(new Error(`Cannot locate package ${name}`), {
    code: 'MODULE_NOT_FOUND',
  });
}

function matchesHost(values, current) {
  return (
    !values ||
    (!values.includes(`!${current}`) &&
      (!values.some((value) => !value.startsWith('!')) ||
        values.includes(current)))
  );
}

const copied = new Set();
function copyPackage(name, from, optional = false) {
  let source;
  try {
    source = packageRoot(name, from);
  } catch (error) {
    if (optional && error.code === 'MODULE_NOT_FOUND') return;
    throw error;
  }
  const pkg = JSON.parse(fs.readFileSync(path.join(source, 'package.json')));
  if (
    !matchesHost(pkg.os, process.platform) ||
    !matchesHost(pkg.cpu, process.arch)
  ) {
    if (optional) return;
    throw new Error(`${name} does not support this build host.`);
  }
  if (copied.has(name)) return;
  copied.add(name);
  fs.cpSync(source, path.join(runtimeRoot, 'node_modules', name), {
    recursive: true,
    dereference: true,
    filter: (file) => !['node_modules', '.git'].includes(path.basename(file)),
  });
  for (const dependency of Object.keys(pkg.dependencies || {})) {
    copyPackage(dependency, source);
  }
  for (const dependency of Object.keys(pkg.optionalDependencies || {})) {
    copyPackage(dependency, source, true);
  }
}

for (const name of [
  '@lydell/node-pty',
  '@qwen-code/audio-capture',
  '@teddyzhu/clipboard',
  'sharp',
]) {
  const consumer =
    name === '@qwen-code/audio-capture' ? 'packages/cli' : 'packages/core';
  copyPackage(name, path.join(repoRoot, consumer));
}
console.log(
  `Prepared local ${process.platform}-${process.arch} runtime: ${runtimeRoot}`,
);
