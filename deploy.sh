#!/bin/bash

# Fox Bot Management Tool - Netlify Deployment Script

echo "🚀 Starting Netlify Deployment..."

# Set environment variables
export NETLIFY_AUTH_TOKEN="nfp_WTRD7GQC35xkV7g3RkpmYMmKx4Ftxrfc2579"
export NETLIFY_SITE_ID="a8e3500a-a6f5-4951-901e-56da281f3285"

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "✅ Build successful!"

# Deploy to Netlify
echo "🌐 Deploying to Netlify..."
npx netlify deploy --prod --dir=build --site=$NETLIFY_SITE_ID

if [ $? -eq 0 ]; then
    echo "🎉 Deployment successful!"
    echo "🌍 Your app is now live on Netlify!"
else
    echo "❌ Deployment failed!"
    exit 1
fi
