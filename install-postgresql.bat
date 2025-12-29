@echo off
REM PostgreSQL Installation Script for Windows
REM This script will download and install PostgreSQL

echo.
echo ========================================
echo PostgreSQL Installation for Windows
echo ========================================
echo.

REM Check if running as Administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: Please run this script as Administrator!
    echo Right-click on Command Prompt and select "Run as Administrator"
    pause
    exit /b 1
)

echo Downloading PostgreSQL 16...
echo.

REM Download PostgreSQL
powershell -Command "(New-Object Net.WebClient).DownloadFile('https://get.enterprisedb.com/postgresql/postgresql-16.4-1-windows-x64.exe', '%TEMP%\postgresql-installer.exe')"

if not exist "%TEMP%\postgresql-installer.exe" (
    echo.
    echo ERROR: Download failed!
    echo.
    echo Please download PostgreSQL manually from:
    echo https://www.postgresql.org/download/windows/
    echo.
    echo Click "Interactive installer by EDB" and run the installer
    echo.
    pause
    exit /b 1
)

echo.
echo Download completed successfully!
echo.
echo Starting PostgreSQL installer...
echo.
echo IMPORTANT: When the setup wizard opens:
echo   1. Click Next through the wizard
echo   2. Set the password for 'postgres' user (you can use: postgres)
echo   3. Keep the port as 5432
echo   4. Complete the installation
echo.
echo Press any key to continue...
pause

REM Run the installer
start /wait "%TEMP%\postgresql-installer.exe"

echo.
echo ========================================
echo Installation complete!
echo ========================================
echo.
echo Next steps:
echo 1. Open a new PowerShell window
echo 2. Run: cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce
echo 3. Run: node setup-db.js
echo.
pause
