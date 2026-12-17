import { afterEach, describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parse } from 'yaml';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const workflow = parse(
  readFileSync(
    path.join(root, '.github/workflows/electron-runner-retry.yml'),
    'utf8',
  ),
);
const step = workflow.jobs.retry.steps[0];
const directories = [];
afterEach(() =>
  directories
    .splice(0)
    .forEach((dir) => rmSync(dir, { recursive: true, force: true })),
);

function run({
  jobs,
  annotation = 'The job was not acquired by Runner of type hosted even after multiple attempts',
  attempt = 1,
  currentAttempt = attempt,
  status = 'completed',
}) {
  const dir = mkdtempSync(path.join(tmpdir(), 'electron-retry-'));
  directories.push(dir);
  writeFileSync(
    path.join(dir, 'fixture.json'),
    JSON.stringify({ jobs, annotation, currentAttempt, status }),
  );
  writeFileSync(
    path.join(dir, 'gh'),
    `#!/usr/bin/env node
const fs = require('node:fs');
const fixture = JSON.parse(fs.readFileSync(process.env.FIXTURE));
const args = process.argv.slice(2);
fs.appendFileSync(process.env.CALLS, JSON.stringify(args) + '\\n');
const route = args.at(-1);
if (route.includes('/attempts/')) console.log(JSON.stringify([{jobs: fixture.jobs}]));
else if (route.includes('/annotations')) console.log(JSON.stringify([[{message: fixture.annotation}]]));
else if (route.endsWith('/rerun-failed-jobs')) console.log('{}');
else console.log(JSON.stringify({status: fixture.status, run_attempt: fixture.currentAttempt}));
`,
    { mode: 0o755 },
  );
  writeFileSync(path.join(dir, 'sleep'), '#!/bin/sh\nexit 0\n', {
    mode: 0o755,
  });
  const calls = path.join(dir, 'calls');
  writeFileSync(calls, '');
  execFileSync('bash', ['-c', step.run], {
    env: {
      ...process.env,
      PATH: `${dir}:${process.env.PATH}`,
      FIXTURE: path.join(dir, 'fixture.json'),
      CALLS: calls,
      GH_REPO: 'luca-saggese/qwen-code-it',
      RUN_ID: '123',
      RUN_ATTEMPT: String(attempt),
    },
  });
  return readFileSync(calls, 'utf8');
}
const capacity = {
  name: 'build (macos-15, arm64)',
  conclusion: 'cancelled',
  steps: [],
  check_run_url:
    'https://api.github.com/repos/luca-saggese/qwen-code-it/check-runs/456',
};

describe('Electron runner capacity retry', () => {
  it('uses a bounded default-branch observer without running release code', () => {
    expect(workflow.on.workflow_run).toEqual({
      workflows: ['Qwen Code Electron weekly release'],
      types: ['completed'],
    });
    expect(workflow.permissions).toEqual({ actions: 'write', checks: 'read' });
    expect(workflow.jobs.retry['runs-on']).toBe('ubuntu-latest');
    expect(workflow.jobs.retry.if).toContain(
      "github.repository == 'luca-saggese/qwen-code-it'",
    );
    expect(workflow.jobs.retry.if).toContain(
      'head_repository.full_name == github.repository',
    );
    expect(workflow.jobs.retry.if).toContain(
      '["schedule","workflow_dispatch"]',
    );
    expect(step.run).toContain('sleep 300');
    expect(JSON.stringify(workflow)).not.toContain('actions/checkout');
    expect(workflow.concurrency['cancel-in-progress']).toBe(false);
  });
  it('retries capacity failures while preserving successful prepare and Intel builds', () => {
    const calls = run({
      jobs: [
        capacity,
        { name: 'prepare', conclusion: 'success' },
        { name: 'build (macos-15-intel, x64)', conclusion: 'success' },
        { name: 'publish', conclusion: 'skipped' },
      ],
    });
    expect(calls).toContain('/check-runs/456/annotations');
    expect(calls).toContain(
      '"--method","POST","repos/luca-saggese/qwen-code-it/actions/runs/123/rerun-failed-jobs"',
    );
  });
  it.each([
    { jobs: [capacity], annotation: 'Cancelled by user' },
    {
      jobs: [
        { ...capacity, steps: [{ name: 'Build', conclusion: 'failure' }] },
      ],
    },
    { jobs: [capacity, { name: 'prepare', conclusion: 'failure', steps: [] }] },
    { jobs: [capacity], attempt: 4 },
    { jobs: [capacity], currentAttempt: 2 },
    { jobs: [capacity], status: 'in_progress' },
    { jobs: [{ name: 'build (macos-15, arm64)', conclusion: 'success' }] },
  ])(
    'does not retry unrelated, exhausted or superseded failures: %j',
    (fixture) => {
      expect(run(fixture)).not.toContain('/rerun-failed-jobs');
    },
  );
});
