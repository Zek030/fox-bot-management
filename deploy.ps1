# Fox Bot Management Tool - Netlify Deployment Script (PowerShell)

Write-Host "🚀 Starting Netlify Deployment..." -ForegroundColor Green

# Set environment variables
$env:NETLIFY_AUTH_TOKEN = "nfp_WTRD7GQC35xkV7g3RkpmYMmKx4Ftxrfc2579"
$env:NETLIFY_SITE_ID = "a8e3500a-a6f5-4951-901e-56da281f3285"

# Build the project
Write-Host "📦 Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build successful!" -ForegroundColor Green

# Deploy to Netlify
Write-Host "🌐 Deploying to Netlify..." -ForegroundColor Yellow
npx netlify deploy --prod --dir=build --site=$env:NETLIFY_SITE_ID

if ($LASTEXITCODE -eq 0) {
    Write-Host "🎉 Deployment successful!" -ForegroundColor Green
    Write-Host "🌍 Your app is now live on Netlify!" -ForegroundColor Green
} else {
    Write-Host "❌ Deployment failed!" -ForegroundColor Red
    exit 1
}
