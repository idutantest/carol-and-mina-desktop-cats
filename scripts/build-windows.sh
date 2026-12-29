#!/usr/bin/env bash
# Windows portable build WITH the cat-face icon + version metadata edited into the .exe.
# electron-builder uses rcedit for that, which needs Wine when building on Linux
# (on Windows itself it just works). Code signing stays off (no certificate).
set -euo pipefail
cd "$(dirname "$0")/.."
if [ "$(uname -s)" != "Darwin" ] && [ "$(uname -s)" != "Linux" ]; then :; fi
if [ "$(uname -s)" = "Linux" ] && ! command -v wine >/dev/null 2>&1; then
  echo "Wine is required on Linux to edit the .exe icon/metadata (rcedit)." >&2
  echo "Install it first, e.g.: sudo apt install wine64" >&2
  echo "Falling back to a build without icon editing..." >&2
  CSC_IDENTITY_AUTO_DISCOVERY=false ./node_modules/.bin/electron-builder --win portable --x64 \
    --config.win.signAndEditExecutable=false
  exit 0
fi
CSC_IDENTITY_AUTO_DISCOVERY=false ./node_modules/.bin/electron-builder --win portable --x64 \
  --config.win.signAndEditExecutable=true \
  --config.win.signExecutable=false
