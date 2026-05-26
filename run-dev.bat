@echo off
echo Run-Dev helper - copies reference image from Downloads, installs deps, starts dev server

set "USER_DOWNLOADS=%USERPROFILE%\Downloads"
set "SOURCE_HERO=%USER_DOWNLOADS%\ChatGPT Image May 22, 2026, 07_18_00 PM (1).png"
set "SOURCE_LOGO=%USER_DOWNLOADS%\ChatGPT Image May 22, 2026, 07_18_00 PM (1).png"
set "PROJECT_ROOT=%~dp0"
set "PUBLIC_ASSETS=%PROJECT_ROOT%public\assets"

echo Project root: %PROJECT_ROOT%
echo Looking for hero image at: %SOURCE_HERO%

if not exist "%PUBLIC_ASSETS%" mkdir "%PUBLIC_ASSETS%"
if not exist "%PUBLIC_ASSETS%\portfolio" mkdir "%PUBLIC_ASSETS%\portfolio"
if not exist "%PUBLIC_ASSETS%\about" mkdir "%PUBLIC_ASSETS%\about"
if not exist "%PUBLIC_ASSETS%\team" mkdir "%PUBLIC_ASSETS%\team"

if exist "%SOURCE_HERO%" (
  copy /Y "%SOURCE_HERO%" "%PUBLIC_ASSETS%\hero-reference.png"
  echo Copied hero image to %PUBLIC_ASSETS%\hero-reference.png
) else (
  echo Hero image not found in Downloads. Please copy it to %PUBLIC_ASSETS%\hero-reference.png
)

if exist "%SOURCE_LOGO%" (
  copy /Y "%SOURCE_LOGO%" "%PUBLIC_ASSETS%\logo.png"
  echo Copied logo to %PUBLIC_ASSETS%\logo.png
) else (
  echo Logo not found in Downloads. Please copy it to %PUBLIC_ASSETS%\logo.png
)

echo.
echo Installing dependencies...
npm install

echo Starting dev server...
npm run dev

pause
