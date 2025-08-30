#!/bin/bash

# Fox Bot Management Tool - Netlify Deployment Script

echo "🚀 Starting Netlify Deployment..."

# Check for required environment variables
if [ -z "$NETLIFY_AUTH_TOKEN" ]; then
    echo "❌ ERROR: NETLIFY_AUTH_TOKEN environment variable not set!"
    echo "Please set it before running this script:"
    echo "export NETLIFY_AUTH_TOKEN=your_token_here"
    exit 1
fi

if [ -z "$NETLIFY_SITE_ID" ]; then
    echo "❌ ERROR: NETLIFY_SITE_ID environment variable not set!"
    echo "Please set it before running this script:"
    echo "export NETLIFY_SITE_ID=your_site_id_here"
    exit 1
fi

echo "✅ Environment variables verified"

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
