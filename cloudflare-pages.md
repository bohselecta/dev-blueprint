# Cloudflare Pages Deployment Guide

This static site is configured for deployment on Cloudflare Pages.

## Quick Setup

1. **Go to Cloudflare Dashboard**
   - Navigate to [Workers & Pages](https://dash.cloudflare.com/)
   - Click "Create application" → "Pages" → "Connect to Git"

2. **Connect GitHub Repository**
   - Select your GitHub account
   - Choose the repository: `bohselecta/dev-blueprint`
   - Click "Begin setup"

3. **Configure Build Settings**
   - **Framework preset**: None (or "Static")
   - **Build command**: (leave empty - no build needed)
   - **Build output directory**: `/` (root directory)
   - **Root directory**: `/` (root)

4. **Deploy**
   - Click "Save and Deploy"
   - Cloudflare will automatically deploy your site
   - You'll get a URL like: `https://your-project.pages.dev`

## Custom Domain (Optional)

1. In your Pages project, go to "Custom domains"
2. Add your domain
3. Follow DNS setup instructions

## Environment Variables

No environment variables needed for this static site.

## Automatic Deployments

- Every push to `main` branch will trigger a new deployment
- Cloudflare Pages will automatically build and deploy

## Notes

- This is a static site with no build process required
- All files are served directly from the repository root
- The `wrangler.toml` file is included but not required for Pages deployment

