import { execSync } from 'node:child_process';

const options = process.env.QWEN_ELECTRON_BUILD === 'true' ? ' --noCheck' : '';
execSync(`tsc -p tsconfig.lib.json${options}`, { stdio: 'inherit' });
