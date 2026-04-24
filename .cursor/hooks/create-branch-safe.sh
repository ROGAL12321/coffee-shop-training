#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Usage: .cursor/hooks/create-branch-safe.sh feat/<short-description>" >&2
  exit 1
fi

branch="$1"

if [[ ! "$branch" =~ ^feat/[a-z0-9._-]+$ ]]; then
  echo "Invalid branch name. Expected: feat/<short-description>" >&2
  exit 1
fi

git switch -c "$branch"
