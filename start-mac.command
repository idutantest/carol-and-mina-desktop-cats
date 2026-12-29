#!/bin/bash
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js is not installed. Opening https://nodejs.org - install the LTS version, then run this again."
  open "https://nodejs.org/en/download"; exit 1
fi
[ -d node_modules/electron ] || npm install
# newer npm versions skip Electron's own download step, so run it directly when the app is missing
[ -d node_modules/electron/dist ] || node node_modules/electron/install.js
npm start
