@echo off
setlocal
cd /d "%~dp0"
where bun >nul 2>nul
if errorlevel 1 (
  echo Bun is required. Install Bun, then open Demo.cmd again.
  pause
  exit /b 1
)
if not exist "demo\node_modules\vite\package.json" (
  call bun install --frozen-lockfile
  if errorlevel 1 goto failed
)
call bun --cwd demo run dev --host 127.0.0.1 --open
if not errorlevel 1 exit /b 0
:failed
echo The demo could not start. Check the messages above.
pause
exit /b 1
