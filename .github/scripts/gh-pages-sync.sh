#!/usr/bin/env bash
# Sync a PR preview directory on the gh-pages branch.
#
# Usage (run from inside a checkout of the gh-pages branch):
#   gh-pages-sync.sh deploy <pr-number> <dist-dir>
#   gh-pages-sync.sh remove <pr-number>
#
# Each attempt rebuilds the change on top of the latest origin/gh-pages state
# and retries the push, so concurrent updates to gh-pages (other previews,
# cleanups) never clobber each other and a stale deploy can never be
# resurrected by rebasing an old commit on top of a newer one.

set -euo pipefail

mode="${1:?Usage: gh-pages-sync.sh <deploy|remove> <pr-number> [dist-dir]}"
pr="${2:?Usage: gh-pages-sync.sh <deploy|remove> <pr-number> [dist-dir]}"
dist="${3:-}"

case "$mode" in
  deploy)
    if [ -z "$dist" ]; then
      echo "deploy mode requires a dist directory" >&2
      exit 1
    fi
    if [ ! -d "$dist" ]; then
      echo "dist directory not found: $dist" >&2
      exit 1
    fi
    ;;
  remove) ;;
  *)
    echo "Unknown mode: $mode (expected deploy or remove)" >&2
    exit 1
    ;;
esac

dir="previews/pr-$pr"
max_attempts=5

git config user.name "github-actions[bot]"
git config user.email "github-actions[bot]@users.noreply.github.com"

attempt=1
while [ "$attempt" -le "$max_attempts" ]; do
  # Always start from the latest remote state so this change is layered on
  # top of whatever landed since the checkout.
  git fetch origin gh-pages
  git reset --hard origin/gh-pages

  rm -rf "$dir"

  if [ "$mode" = "deploy" ]; then
    mkdir -p "$dir"
    cp -r "$dist"/. "$dir"/
    message="Deploy preview for PR #$pr"
  else
    message="Remove preview for PR #$pr"
  fi

  git add -A

  if git diff --staged --quiet; then
    echo "No gh-pages changes needed for PR #$pr"
    exit 0
  fi

  git commit -m "$message"

  if git push origin "HEAD:gh-pages"; then
    echo "Updated gh-pages: $message"
    exit 0
  fi

  echo "Push failed (attempt $attempt/$max_attempts); retrying on latest gh-pages" >&2
  attempt=$((attempt + 1))
  sleep 2
done

echo "Could not update gh-pages after $max_attempts attempts" >&2
exit 1
