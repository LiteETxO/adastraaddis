#!/usr/bin/env bash
# Build and publish dist/ to the gh-pages branch (GitHub Pages serves that branch at adastraaddis.com).
# Incremental: a persistent worktree in .gh-pages keeps the branch history, so each deploy uploads
# only the files that changed. Used while GitHub Actions is unavailable on this account.
set -euo pipefail
cd "$(dirname "$0")/.."
pnpm build
touch dist/.nojekyll
if [ ! -d .gh-pages ]; then
  git fetch -q origin gh-pages
  git worktree add -q .gh-pages origin/gh-pages
  (cd .gh-pages && git checkout -q -B gh-pages origin/gh-pages)
fi
rsync -a --delete --exclude .git dist/ .gh-pages/
cd .gh-pages
git add -A
if git diff --cached --quiet; then echo "nothing changed"; exit 0; fi
git -c user.name="LiteETxO" -c user.email="noreply@github.com" commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q origin gh-pages:gh-pages
echo "deployed $(git rev-parse --short HEAD)"
