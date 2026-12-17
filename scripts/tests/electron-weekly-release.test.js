import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const workflow = parse(
  fs.readFileSync(
    path.join(root, '.github/workflows/electron-weekly-release.yml'),
    'utf8',
  ),
);

describe('Electron weekly release', () => {
  it('schedules a weekly sync of italian, restricted to this fork', () => {
    expect(workflow.on.schedule).toEqual([{ cron: '23 4 * * 1' }]);
    expect(workflow.on.workflow_dispatch.inputs.force_release.default).toBe(
      true,
    );
    expect(workflow.jobs.prepare.if).toContain(
      "github.repository == 'luca-saggese/qwen-code-it'",
    );
    const checkout = workflow.jobs.prepare.steps.find((step) =>
      step.uses?.startsWith('actions/checkout@'),
    );
    expect(checkout.with.ref).toBe('italian');
    expect(checkout.with.token).toBe('${{ secrets.UPSTREAM_SYNC_TOKEN }}');
    expect(workflow.concurrency['cancel-in-progress']).toBe(false);
  });
  it('builds the exact synced commit on both native architectures before publishing', () => {
    const { build, publish } = workflow.jobs;
    expect(build.needs).toBe('prepare');
    expect(build.if).toContain("needs.prepare.outputs.changed == 'true'");
    expect(build.steps[0].with.ref).toBe('${{ needs.prepare.outputs.sha }}');
    expect(build.strategy.matrix.include).toEqual([
      { os: 'macos-15-intel', arch: 'x64' },
      { os: 'macos-15', arch: 'arm64' },
    ]);
    expect(publish.needs).toEqual(['prepare', 'build']);
    const release = publish.steps.find(
      (step) => step.name === 'Publish desktop release',
    );
    expect(release.run).toContain('release/electron-mac-x64.json');
    expect(release.run).toContain('release/electron-mac-arm64.json');
    expect(release.run).toContain('--target "$RELEASE_SHA"');
    expect(release.run).toContain('--generate-notes --draft');
    expect(release.run).toContain(
      'gh release edit "electron-v$VERSION" --draft=false --latest',
    );
    expect(publish.permissions).toEqual({ contents: 'write' });
    expect(workflow.permissions).toEqual({ contents: 'read' });
  });
  it('keeps type and translation completeness checks advisory for releases', () => {
    const steps = workflow.jobs.build.steps;
    const check = steps.find((step) => step.id === 'typecheck');
    expect(check['continue-on-error']).toBe(true);
    expect(check.run).toBe('npm run typecheck');
    expect(
      steps.find((step) => step.name === 'Report advisory checks').if,
    ).toBe("steps.typecheck.outcome == 'failure'");
    const pkg = JSON.parse(
      fs.readFileSync(path.join(root, 'packages/web-shell/package.json')),
    );
    expect(pkg.scripts['build:steps']).toContain(
      'node scripts/build-types.mjs',
    );
    expect(
      steps.find((step) => step.name === 'Verify application and workflow').env
        .QWEN_ELECTRON_BUILD,
    ).toBe(true);
    const types = fs.readFileSync(
      path.join(root, 'packages/web-shell/scripts/build-types.mjs'),
      'utf8',
    );
    expect(types).toContain(
      "process.env.QWEN_ELECTRON_BUILD === 'true' ? ' --noCheck' : ''",
    );
  });
  it('requires signing credentials and prevents forced or destructive syncs', () => {
    const gate = workflow.jobs.prepare.steps.find(
      (step) => step.name === 'Require release credentials',
    );
    expect(workflow.jobs.prepare.steps[0]).toBe(gate);
    expect(Object.keys(gate.env)).toEqual([
      'UPSTREAM_SYNC_TOKEN',
      'CSC_LINK',
      'CSC_KEY_PASSWORD',
      'APPLE_ID',
      'APPLE_APP_SPECIFIC_PASSWORD',
      'APPLE_TEAM_ID',
    ]);
    const sync = fs.readFileSync(
      path.join(root, 'electron/scripts/prepare-release.sh'),
      'utf8',
    );
    expect(sync).toContain('https://github.com/QwenLM/qwen-code.git');
    expect(sync).toContain('git merge --no-edit upstream/main');
    expect(sync).toContain('git merge --abort');
    expect(sync).toContain('git push origin HEAD:italian');
    expect(sync).not.toMatch(/--force|reset --hard|merge .* -[Xs]/);
    const config = parse(
      fs.readFileSync(
        path.join(root, 'electron/electron-builder.release.yml'),
        'utf8',
      ),
    );
    expect(config.forceCodeSigning).toBe(true);
    expect(config.mac.notarize).toBe(true);
    expect(config.mac.target).toEqual(['dmg', 'zip']);
  });
});
