#!/usr/bin/env bash
# Build and publish dist/ to the gh-pages branch (GitHub Pages, legacy build from branch).
# Used while GitHub Actions is unavailable on this account; the Actions workflow does the same when it runs.
set -euo pipefail
cd "$(dirname "$0")/.."
pnpm build
touch dist/.nojekyll
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="LiteETxO" -c user.email="noreply@github.com" commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "https://github.com/LiteETxO/adastraaddis.git" gh-pages:gh-pages
rm -rf .git
echo "pushed gh-pages"
