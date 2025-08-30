# Fox Bot Management Tool - Simple Deployment Script
# PowerShell Script für Netlify Deployment

Write-Host "Fox Bot Management Tool - Deployment" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Set environment variables
$env:NETLIFY_AUTH_TOKEN = "nfp_WTRD7GQC35xkV7g3RkpmYMmKx4Ftxrfc2579"
$env:NETLIFY_SITE_ID = "a8e3500a-a6f5-4951-901e-56da281f3285"

Write-Host "Environment variables set" -ForegroundColor Green

# Build the project
Write-Host "Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "Build successful!" -ForegroundColor Green

# Deploy to Netlify
Write-Host "Deploying to Netlify..." -ForegroundColor Yellow
Write-Host "Site ID: $env:NETLIFY_SITE_ID" -ForegroundColor Cyan

npx netlify deploy --prod --dir=build --site=$env:NETLIFY_SITE_ID

if ($LASTEXITCODE -eq 0) {
    Write-Host "Deployment successful!" -ForegroundColor Green
    Write-Host "Your Fox Bot Management Tool is now live on Netlify!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Set environment variables in Netlify Dashboard" -ForegroundColor White
    Write-Host "2. Execute database schema in Supabase Dashboard" -ForegroundColor White
    Write-Host "3. Test Group Check feature" -ForegroundColor White
} else {
    Write-Host "Deployment failed!" -ForegroundColor Red
    exit 1
}
