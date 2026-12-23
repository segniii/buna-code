@echo off
cd /d "%~dp0"
set PORT=8765
echo.
echo   Buna Code is running at http://localhost:%PORT%
echo   Leave this window open while you learn. Close it to stop.
echo.
start "" http://localhost:%PORT%
python -m http.server %PORT% 2>nul || py -m http.server %PORT%
pause
