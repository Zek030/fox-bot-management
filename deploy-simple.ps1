# Fox Bot Management Tool - Simple Deployment Script
# PowerShell Script für Netlify Deployment

Write-Host "Fox Bot Management Tool - Deployment" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Check for required environment variables
if (-not $env:NETLIFY_AUTH_TOKEN) {
    Write-Host "ERROR: NETLIFY_AUTH_TOKEN environment variable not set!" -ForegroundColor Red
    Write-Host "Please set it before running this script:" -ForegroundColor Yellow
    Write-Host '$env:NETLIFY_AUTH_TOKEN = "your_token_here"' -ForegroundColor Cyan
    exit 1
}

if (-not $env:NETLIFY_SITE_ID) {
    Write-Host "ERROR: NETLIFY_SITE_ID environment variable not set!" -ForegroundColor Red
    Write-Host "Please set it before running this script:" -ForegroundColor Yellow
    Write-Host '$env:NETLIFY_SITE_ID = "your_site_id_here"' -ForegroundColor Cyan
    exit 1
}

Write-Host "Environment variables verified" -ForegroundColor Green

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
