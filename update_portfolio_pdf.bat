@echo off
title Kamalendu Portfolio - Interactive PDF Generator
echo =========================================================================
echo   KAMALENDU CHANDA - MASTER PORTFOLIO INTERACTIVE PDF GENERATOR
echo =========================================================================
echo.
echo Scanning script.js and assets/ for all projects and images...
echo.
python generate_interactive_portfolio_pdf.py
echo.
if %ERRORLEVEL% EQU 0 (
    echo =========================================================================
    echo   SUCCESS! Both Master and Preview PDFs have been updated in assets/
    echo =========================================================================
) else (
    echo =========================================================================
    echo   ERROR: An error occurred while generating the PDFs.
    echo =========================================================================
)
echo.
pause
