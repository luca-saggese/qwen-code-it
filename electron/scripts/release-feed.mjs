import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export function releaseFeed({ version, arch, zip, date = new Date() }) {
  const name = `Qwen-Code-${version}-${arch}.zip`;
  return {
    currentRelease: version,
    releases: [
      {
        version,
        updateTo: {
          version,
          url: `https://github.com/luca-saggese/qwen-code-it/releases/download/electron-v${version}/${name}`,
          name: `Qwen Code ${version}`,
          pub_date: date.toISOString(),
          sha256: crypto.createHash('sha256').update(zip).digest('hex'),
          size: zip.length,
        },
      },
    ],
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const [version, arch, directory] = process.argv.slice(2);
  if (
    !/^\d+\.\d+\.\d+$/.test(version) ||
    !['x64', 'arm64'].includes(arch) ||
    !directory
  ) {
    throw new Error(
      'Usage: release-feed.mjs VERSION x64|arm64 OUTPUT_DIRECTORY',
    );
  }
  const zip = fs.readFileSync(
    path.join(directory, `Qwen-Code-${version}-${arch}.zip`),
  );
  fs.writeFileSync(
    path.join(directory, `electron-mac-${arch}.json`),
    JSON.stringify(releaseFeed({ version, arch, zip }), null, 2) + '\n',
  );
}
