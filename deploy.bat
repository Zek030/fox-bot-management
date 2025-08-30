@echo off
REM Fox Bot Management Tool - Deployment Script (Batch)
REM Alternative zu PowerShell

echo Fox Bot Management Tool - Deployment
echo =====================================

REM Set environment variables
set NETLIFY_AUTH_TOKEN=nfp_WTRD7GQC35xkV7g3RkpmYMmKx4Ftxrfc2579
set NETLIFY_SITE_ID=a8e3500a-a6f5-4951-901e-56da281f3285

echo Environment variables set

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
