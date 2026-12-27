#!/bin/bash
# Zet de laatste commit live op Vercel: npm run live
# Werkt vanuit een schone kopie, zodat losse wijzigingen niet meegaan. De betaalde pdf's staan
# niet in git (de repo is openbaar) en worden hier apart meegekopieerd.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
if grep -qE "(all|single|team): ''" src/data/guides.ts; then echo "Er ontbreken Stripe-prijzen in src/data/guides.ts."; exit 1; fi
git fetch -q
[ "$(git rev-parse HEAD)" = "$(git rev-parse '@{u}')" ] || { echo "Push eerst je commits."; exit 1; }
tmp="$(mktemp -d)/site"
trap 'git worktree remove --force "$tmp" 2>/dev/null || true' EXIT
git worktree add -q --detach "$tmp" HEAD
mkdir -p "$tmp/.vercel" "$tmp/private/handleidingen"
cp .vercel/project.json "$tmp/.vercel/"
cp private/handleidingen/*.pdf "$tmp/private/handleidingen/"
(cd "$tmp" && vercel deploy --prod --yes)
