@echo off
setlocal
python -X utf8 "%~dp0check.py" %*
set "result=%errorlevel%"
pause
exit /b %result%
