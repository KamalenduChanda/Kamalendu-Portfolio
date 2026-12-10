@echo off
title Kamalendu Portfolio - Localhost Review Server
echo =========================================================================
echo   STARTING LOCALHOST SERVER FOR PORTFOLIO REVIEW
echo =========================================================================
echo.
echo Serving directory: %~dp0
echo.
echo Opening http://localhost:8000 in your browser...
start http://localhost:8000
echo.
echo Server is running at http://localhost:8000
echo Press Ctrl+C in this window to stop the server when you are done.
echo =========================================================================
echo.
python -m http.server 8000
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Port 8000 might be busy. Trying port 8080...
    start http://localhost:8080
    python -m http.server 8080
)
pause
