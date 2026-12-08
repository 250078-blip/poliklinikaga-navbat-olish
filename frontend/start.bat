taskkill /F /IM node.exe >nul 2>&1
cd /d "%~dp0backend"
node server.js
pause