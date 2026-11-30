@echo off
cd /d "%~dp0"
set PORT=8080
echo ============================================
echo   XunWei YunYou - Local Server
echo ============================================
echo.

where python >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Python found. Starting server...
  echo      http://localhost:%PORT%/
  echo.
  echo Close this window to stop the server.
  start "" "http://localhost:%PORT%/"
  python -m http.server %PORT%
  goto :end
)

where py >nul 2>nul
if %errorlevel%==0 (
  echo [OK] Python launcher found. Starting server...
  echo      http://localhost:%PORT%/
  echo.
  echo Close this window to stop the server.
  start "" "http://localhost:%PORT%/"
  py -m http.server %PORT%
  goto :end
)

echo [WARN] Python not found on this PC.
echo.
echo Option 1: Install Python from https://www.python.org/downloads/
echo           then double-click this file again.
echo Option 2: Just double-click index.html to open offline.
echo           (all data is embedded, but live refresh is disabled)
echo.
pause

:end
