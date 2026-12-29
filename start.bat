@echo off
setlocal
cd /d "%~dp0"
set PORT=4173
set URL=http://127.0.0.1:%PORT%/
set HEALTH=%URL%health

call :check_health
if %errorlevel%==0 goto open_browser

where node >nul 2>nul
if %errorlevel%==0 goto run_node

where py >nul 2>nul
if %errorlevel%==0 goto run_py

where python >nul 2>nul
if %errorlevel%==0 goto run_python

echo.
echo  Node.js or Python 3 was not found.
echo  Start any static file server in this folder and open index.html through it.
echo  (Opening index.html directly will not work because ES modules need HTTP.)
echo.
pause
exit /b 1

:run_node
echo Starting YANGPU ATLAS with Node.js...
start "YANGPU ATLAS server" /min cmd /c "node server.js"
timeout /t 2 /nobreak >nul
call :check_health
if %errorlevel%==0 goto open_browser
goto offline

:run_py
echo Starting YANGPU ATLAS with Python...
start "YANGPU ATLAS server" /min cmd /c "py -m http.server %PORT% --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
call :check_health
if %errorlevel%==0 goto open_browser
goto offline

:run_python
echo Starting YANGPU ATLAS with Python...
start "YANGPU ATLAS server" /min cmd /c "python -m http.server %PORT% --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
call :check_health
if %errorlevel%==0 goto open_browser
goto offline

:open_browser
echo Opening %URL%
start "" "%URL%"
exit /b 0

:offline
echo.
echo The local server did not become ready.
echo Opening the self-contained offline page instead...
echo (index.html is bundled and can run without a server or network.)
echo.
start "" "%~dp0index.html"
exit /b 0

:check_health
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 '%HEALTH%'; if ($r.StatusCode -eq 200 -and $r.Content -eq 'yangpu-ok') { exit 0 } } catch {}; exit 1"
exit /b %errorlevel%
