@echo off
REM Windows Task Scheduler entry point for the free-model benchmark.
REM Runs rank/daily.sh (deep mode, writes a new version + RESULT.md).
setlocal
set "GITBASH=C:\Program Files\Git\bin\bash.exe"
if not exist "%GITBASH%" set "GITBASH=C:\Program Files (x86)\Git\bin\bash.exe"
"%GITBASH%" "%~dp0daily.sh" >> "%~dp0logs\scheduler.log" 2>&1
exit /b %ERRORLEVEL%
