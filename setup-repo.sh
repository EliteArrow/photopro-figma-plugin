#!/usr/bin/env bash
# setup-repo.sh — One-shot helper to swap the placeholder GitHub URL and initialize the repo.
#
# Usage:
#   ./setup-repo.sh <github-username> [repo-name]
# Example:
#   ./setup-repo.sh alex-codes photopro-figma-plugin
#
# This script will:
#   1. Replace every "YOUR_USERNAME" in the codebase with your GitHub username.
#   2. Replace every "photopro-figma-plugin" with the repo name if you passed one.
#   3. Run `git init`, add all files, and create the initial commit.
#   4. Print the exact commands to create the remote on GitHub and push.

set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: $0 <github-username> [repo-name]"
  exit 1
fi

# Friendly pre-checks
if ! command -v git >/dev/null 2>&1; then
  echo "❌ git is not installed. Install it from https://git-scm.com/downloads first."
  exit 1
fi
if ! git config --get user.email >/dev/null 2>&1 || ! git config --get user.name >/dev/null 2>&1; then
  echo "❌ Your git identity is not configured. Run these first:"
  echo "   git config --global user.name  \"Your Name\""
  echo "   git config --global user.email \"you@example.com\""
  exit 1
fi

USER="$1"
REPO="${2:-photopro-figma-plugin}"

echo "→ Replacing YOUR_USERNAME with: $USER"
# macOS and Linux compatible sed -i
if [[ "$OSTYPE" == "darwin"* ]]; then
  SEDI=(sed -i '')
else
  SEDI=(sed -i)
fi

# Files we touch (avoid binary, node_modules, .git)
FILES=$(grep -rl --exclude-dir=.git --exclude="*.png" --exclude="setup-repo.sh" "YOUR_USERNAME\|photopro-figma-plugin" . || true)

if [ -n "$FILES" ]; then
  echo "$FILES" | xargs "${SEDI[@]}" "s|YOUR_USERNAME|$USER|g"
  if [ "$REPO" != "photopro-figma-plugin" ]; then
    echo "→ Replacing photopro-figma-plugin with: $REPO"
    echo "$FILES" | xargs "${SEDI[@]}" "s|photopro-figma-plugin|$REPO|g"
  fi
fi

echo "→ Initializing git"
git init -b main >/dev/null 2>&1 || git init >/dev/null
git add .
git commit -m "Initial commit: PhotoPro Figma plugin v1.0.0" >/dev/null

cat <<MSG

✅ Local repo is ready.

Next steps:
  1. Create an EMPTY repo on GitHub at: https://github.com/new
     - Repository name: $REPO
     - Owner: $USER
     - Public, no README, no .gitignore, no license (we already have them).
  2. Connect this folder to it:

       git remote add origin https://github.com/$USER/$REPO.git
       git branch -M main
       git push -u origin main

  3. (Optional) Install GitHub CLI and skip step 1 + 2 with one command:

       gh repo create $USER/$REPO --public --source=. --remote=origin --push

MSG
