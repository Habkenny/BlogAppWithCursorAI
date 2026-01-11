# 🚀 Deployment Guide - Habtech Blog

This guide covers multiple deployment options for your production-ready blog app.

## Pre-Deployment Checklist

- [ ] Run `npm run build` successfully (no errors)
- [ ] Test production build locally with `npm run preview`
- [ ] Update `.env` with production values
- [ ] Review and test all features
- [ ] Check all links and navigation work
- [ ] Test on mobile devices
- [ ] Verify localStorage works in production environment
- [ ] Check for any console errors
- [ ] Update package.json homepage if needed

## Production Build

```bash
# Install all dependencies
npm install

# Create production build
npm run build

# The optimized files will be in the dist/ folder
```

### Build Size Analysis

```bash
npm run build  # Check console output for bundle sizes
```

Expected sizes:

- `vendor-*.js`: ~256KB (React + dependencies)
- `index-*.js`: ~15KB (App code)
- `index-*.css`: ~9KB (Styles)
- `index.html`: ~2KB

## Deployment Options

### 1. Vercel (Recommended - Easiest)

Vercel is specifically optimized for Vite applications.

**Steps:**

1. Sign up at [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Vercel auto-detects Vite and builds correctly
4. Custom domain setup (Settings > Domains)

**Manual Deployment:**

```bash
npm install -g vercel
vercel
```

**Environment Variables in Vercel:**

- Go to Project Settings > Environment Variables
- Add any variables from `.env.example`
- Re-deploy for changes to take effect

### 2. Netlify

**Via GitHub (Recommended):**

1. Push to GitHub repository
2. Sign up at [netlify.com](https://netlify.com)
3. New site → Connect to Git
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy

**Manual Deployment:**

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**Netlify Configuration File:**

Create `netlify.toml`:

```toml
[build]
command = "npm run build"
publish = "dist"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200

[[headers]]
for = "/*"
[headers.values]
X-Content-Type-Options = "nosniff"
X-Frame-Options = "SAMEORIGIN"
```

### 3. GitHub Pages

GitHub Pages is free but requires some setup for SPAs.

```bash
# 1. Update package.json
# Add "homepage": "https://yourusername.github.io/habtech-blog"

# 2. Install gh-pages
npm install --save-dev gh-pages

# 3. Add deploy script to package.json
# "deploy": "npm run build && gh-pages -d dist"

# 4. Deploy
npm run deploy
```

**Important:** For GitHub Pages with custom domain:

1. Add CNAME file in public/ folder with your domain
2. Configure DNS to point to GitHub Pages

### 4. AWS S3 + CloudFront

**Steps:**

1. Create S3 bucket for your domain
2. Enable static website hosting
3. Set bucket policy to allow public read access
4. Upload `dist/` contents to bucket
5. Create CloudFront distribution (optional but recommended)
6. Configure custom domain

**AWS CLI:**

```bash
aws s3 sync dist/ s3://your-bucket-name --delete
```

### 5. Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize
firebase login
firebase init hosting

# Deploy
npm run build
firebase deploy
```

### 6. Docker Deployment

**Dockerfile:**

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

**Build and run:**

```bash
docker build -t habtech-blog .
docker run -p 3000:3000 habtech-blog
```

## Environment Configuration

Create `.env.local` for production:

```
VITE_ENV=production
VITE_API_URL=https://api.yourdomain.com
VITE_APP_TITLE=Habtech Blog
```

## Performance Optimization Tips

### 1. Caching

Set cache headers on your hosting:

```
/assets/* -> Cache-Control: max-age=31536000, immutable
/index.html -> Cache-Control: max-age=0, must-revalidate
```

### 2. GZIP Compression

Most hosting platforms enable this automatically. Verify:

```bash
# Check if response is gzipped
curl -I -H "Accept-Encoding: gzip" https://yourdomain.com
```

### 3. CDN Configuration

Use a CDN for static assets:

- Cloudflare (free tier available)
- AWS CloudFront
- Bunny CDN

### 4. Monitoring

Set up error tracking:

- Sentry for error monitoring
- Google Analytics for user tracking
- LogRocket for session replay

## SSL/HTTPS Setup

All modern hosting platforms provide free SSL:

- **Vercel**: Automatic
- **Netlify**: Automatic
- **GitHub Pages**: Automatic (with custom domain)
- **AWS S3**: Use CloudFront
- **Firebase**: Automatic

## DNS Configuration

For custom domain setup:

**Option 1: Subdomain (Easy)**

```
CNAME record: yourdomain.com -> provider.com
```

**Option 2: Apex Domain (Advanced)**

```
A records: yourdomain.com -> provider's IP
```

Example for Vercel:

```
yourdomain.com -> 76.75.26.0 (Vercel IP)
www.yourdomain.com -> cname.vercel-dns.com
```

## Post-Deployment Testing

### Automated Tests

```bash
# Lighthouse CLI
npm install -g lighthouse
lighthouse https://yourdomain.com
```

### Manual Testing Checklist

- [ ] Home page loads
- [ ] Create blog post works
- [ ] Edit blog post works
- [ ] Delete confirms before deleting
- [ ] Search filters posts correctly
- [ ] Sort changes order correctly
- [ ] Comments persist
- [ ] Mobile layout responsive
- [ ] All links work
- [ ] No 404 errors
- [ ] localStorage persists after page reload
- [ ] Works in different browsers

## Continuous Deployment (CI/CD)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Troubleshooting Deployment Issues

### Issue: 404 on page refresh

**Solution:** Configure server to redirect all routes to `index.html`

- Vercel: Automatic
- Netlify: Add `netlify.toml` redirect rules
- GitHub Pages: Requires SPA configuration

### Issue: Styles not loading

**Solution:** Check build output includes CSS files in dist/assets/

### Issue: localStorage not working

**Solution:** Check browser allows localStorage in production domain

### Issue: Slow loading time

**Solution:**

- Enable gzip compression
- Use CDN
- Check bundle size with `npm run build`
- Enable caching headers

## Security Checklist

- [ ] Remove `sourcemap: true` from production builds ✅
- [ ] Verify input sanitization is in place ✅
- [ ] Check for sensitive data in code ✅
- [ ] Enable HTTPS ✅
- [ ] Set security headers ✅
- [ ] No hardcoded secrets in code ✅
- [ ] Update dependencies regularly: `npm audit`

## Monitoring & Analytics

### Error Tracking

```javascript
// In production, consider adding:
// - Sentry
// - Bugsnag
// - LogRocket
```

### Analytics

```javascript
// Add Google Analytics or similar
// Track user behavior and engagement
```

## Rollback Plan

In case of deployment issues:

**Vercel:**

- Go to Deployments tab
- Click "Revert" on previous deployment

**Netlify:**

- Go to Deploys
- Select previous production deployment
- Click "Publish"

**GitHub Pages:**

```bash
git revert <commit-hash>
git push origin main
```

## Support & Issues

If deployment fails:

1. Check build logs
2. Verify all dependencies installed (`npm ci`)
3. Test locally first (`npm run preview`)
4. Check Node version matches requirement
5. Clear cache and rebuild

Contact your hosting provider support if issues persist.

---

**Last Updated:** January 2026
**Status:** Production Ready ✅
