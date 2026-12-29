@echo off
setlocal
cd /d "%~dp0"
title Carol and Mina

rem --- 1. Node.js is needed once (it brings npm) ---
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is not installed, so Carol and Mina cannot start yet.
  echo  Opening https://nodejs.org - install the LTS version, then double-click this file again.
  echo.
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)

rem --- 2. first run: download Electron (about 100 MB, takes a minute or two) ---
if not exist "node_modules\electron\dist\electron.exe" (
  echo  First start: installing Electron, please wait...
  call npm install
  if errorlevel 1 (
    echo.
    echo  npm install failed - see the messages above. Take a screenshot of this window.
    pause
    exit /b 1
  )
)
rem newer npm versions skip Electron's own download step, so run it directly when the app is missing
if not exist "node_modules\electron\dist\electron.exe" (
  echo  Downloading Electron, please wait a minute or two...
  node "node_modules\electron\install.js"
)
if not exist "node_modules\electron\dist\electron.exe" (
  echo.
  echo  Electron could not be downloaded - see the messages above. Take a screenshot of this window.
  pause
  exit /b 1
)

rem --- 3. start the cats ---
echo  Starting Carol and Mina...
start "" "node_modules\electron\dist\electron.exe" .
timeout /t 8 /nobreak >nul
tasklist /FI "IMAGENAME eq electron.exe" 2>nul | find /I "electron.exe" >nul
if errorlevel 1 (
  echo.
  echo  Carol and Mina did not start. Running again here to show the error:
  echo.
  "node_modules\electron\dist\electron.exe" . --enable-logging
  echo.
  echo  Take a screenshot of this window and send it over.
  pause
  exit /b 1
)
echo  They are running - look at the bottom of your screen and for the cat icon in the tray - click the small arrow near the clock.
timeout /t 4 >nul
