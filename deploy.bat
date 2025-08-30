@echo off
REM Fox Bot Management Tool - Deployment Script (Batch)
REM Alternative zu PowerShell

echo Fox Bot Management Tool - Deployment
echo =====================================

REM Check for required environment variables
if "%NETLIFY_AUTH_TOKEN%"=="" (
    echo ERROR: NETLIFY_AUTH_TOKEN environment variable not set!
    echo Please set it before running this script:
    echo set NETLIFY_AUTH_TOKEN=your_token_here
    pause
    exit /b 1
)

if "%NETLIFY_SITE_ID%"=="" (
    echo ERROR: NETLIFY_SITE_ID environment variable not set!
    echo Please set it before running this script:
    echo set NETLIFY_SITE_ID=your_site_id_here
    pause
    exit /b 1
)

echo Environment variables verified

REM Build the project
echo Building project...
call npm run build

if %ERRORLEVEL% neq 0 (
    echo Build failed!
    pause
    exit /b 1
)

echo Build successful!

REM Deploy to Netlify
echo Deploying to Netlify...
echo Site ID: %NETLIFY_SITE_ID%

call npx netlify deploy --prod --dir=build --site=%NETLIFY_SITE_ID%

if %ERRORLEVEL% equ 0 (
    echo Deployment successful!
    echo Your Fox Bot Management Tool is now live on Netlify!
    echo.
    echo Next steps:
    echo 1. Set environment variables in Netlify Dashboard
    echo 2. Execute database schema in Supabase Dashboard
    echo 3. Test Group Check feature
) else (
    echo Deployment failed!
    pause
    exit /b 1
)

pause
