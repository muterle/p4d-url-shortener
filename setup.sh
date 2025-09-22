#!/bin/bash
set -e
REPO_URL="https://github.com/muterle/p4d-url-shortener.git"
PROJECT_DIR="p4d-url-shortener"

echo "Copying files to $PROJECT_DIR..."
mkdir -p "$PROJECT_DIR"
rsync -a --exclude='.git' ./ "$PROJECT_DIR/"
cd "$PROJECT_DIR"
if [ ! -d .git ]; then
  git init
  git remote add origin "$REPO_URL" || true
fi

git add .
if git rev-parse --verify HEAD >/dev/null 2>&1; then
  git commit -m "Update project files"
else
  git commit -m "Initial commit: full URL shortener"
fi

echo "Pushing to origin/main (you must have push access)..."
git branch -M main || true
git push -u origin main

echo "Done. If push fails, check your credentials and remote URL."
