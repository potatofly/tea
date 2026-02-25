#!/usr/bin/env bash
set -euo pipefail

# Deploy this static site to Synology NAS Web Station using rsync over SSH.
# Required env vars:
#   NAS_HOST       e.g. 192.168.1.20
#   NAS_USER       e.g. admin
# Optional env vars:
#   NAS_PORT       default 22
#   NAS_TARGET_DIR default /volume1/web/tea
#   DELETE_REMOTE  set to 1 to delete remote files not present locally

if [[ -z "${NAS_HOST:-}" || -z "${NAS_USER:-}" ]]; then
  echo "Usage: NAS_HOST=<host> NAS_USER=<user> [NAS_PORT=22] [NAS_TARGET_DIR=/volume1/web/tea] [DELETE_REMOTE=1] $0"
  exit 1
fi

NAS_PORT="${NAS_PORT:-22}"
NAS_TARGET_DIR="${NAS_TARGET_DIR:-/volume1/web/tea}"
DELETE_REMOTE="${DELETE_REMOTE:-0}"
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

RSYNC_DELETE_FLAG=""
if [[ "$DELETE_REMOTE" == "1" ]]; then
  RSYNC_DELETE_FLAG="--delete"
fi

echo "[1/3] Ensuring remote directory exists: ${NAS_TARGET_DIR}"
ssh -p "$NAS_PORT" "$NAS_USER@$NAS_HOST" "mkdir -p '$NAS_TARGET_DIR'"

echo "[2/3] Syncing files to NAS"
rsync -avz --progress \
  --exclude ".git" \
  --exclude ".vercel" \
  --exclude "node_modules" \
  $RSYNC_DELETE_FLAG \
  "$PROJECT_DIR/" "$NAS_USER@$NAS_HOST:$NAS_TARGET_DIR/"

echo "[3/3] Done"
echo "Site path on NAS: $NAS_TARGET_DIR"
