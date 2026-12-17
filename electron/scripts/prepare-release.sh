#!/usr/bin/env bash
set -euo pipefail

git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git remote add upstream https://github.com/QwenLM/qwen-code.git
git fetch --no-tags upstream main
changed=false
if ! git merge-base --is-ancestor upstream/main HEAD; then
  if ! git merge --no-edit upstream/main; then
    git merge --abort
    echo '::error::Upstream merge has conflicts. Resolve them on italian; no changes were pushed.'
    exit 1
  fi
  changed=true
fi
current=$(node -p "require('./electron/package.json').version")
# A missing release also retries builds that failed after a previous sync.
published=$(gh api "repos/$GITHUB_REPOSITORY/releases" --paginate --jq ".[] | select(.tag_name == \"electron-v$current\" and .draft == false) | .tag_name")
if [[ "$changed" == false && "${FORCE_RELEASE:-false}" != true && -n "$published" ]]; then
  echo 'changed=false' >> "$GITHUB_OUTPUT"
  exit 0
fi
npm --prefix electron version patch --no-git-tag-version --ignore-scripts
version=$(node -p "require('./electron/package.json').version")
git add electron/package.json electron/package-lock.json
git commit -m "chore(electron): release v$version"
git push origin HEAD:italian
{
  echo 'changed=true'
  echo "version=$version"
  echo "sha=$(git rev-parse HEAD)"
} >> "$GITHUB_OUTPUT"
