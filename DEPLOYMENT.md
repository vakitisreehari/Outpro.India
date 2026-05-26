# Deployment Guide for Outpro.India Website

## Overview
This guide covers deployment options for the Outpro.India corporate website built with Next.js.

## Recommended Deployments

### 1. Vercel (Recommended for Next.js)

**Advantages:**
- Optimized for Next.js
- Zero-config deployment
- Automatic SSL
- Global CDN
- Preview deployments
- Built-in analytics

**Steps:**
```bash
# Push to GitHub first
git push origin main

# Connect to Vercel
# 1. Go to vercel.com
# 2. Import your repository
# 3. Add environment variables in Vercel dashboard
# 4. Deploy automatically on git push
```

**Environment Variables to Add:**
- NEXT_PUBLIC_GA_ID
- NEXT_PUBLIC_API_URL
- NEXT_PUBLIC_APP_URL

### 2. AWS Amplify

**Steps:**
1. Connect GitHub repository
2. Configure build settings (uses buildspec.yml)
3. Add environment variables
4. Deploy

**Configuration:**
- Uses `buildspec.yml` for build process
- Supports automatic deployments from git

### 3. Google Cloud Platform (Cloud Run)

**Steps:**
```bash
# Build Docker image
docker build -t outpro-india .

# Deploy to Cloud Run
gcloud run deploy outpro-india --image outpro-india
```

### 4. Azure App Service

**Steps:**
1. Create App Service
2. Connect GitHub repository
3. Configure runtime (Node 18+)
4. Deploy

### 5. Self-Hosted (Traditional Hosting)

**Requirements:**
- Node.js 18+
- npm or yarn
- Reverse proxy (Nginx/Apache)
- SSL certificate

**Steps:**
```bash
# SSH into server
ssh user@server.com

# Clone repository
git clone https://github.com/yourrepo/outpro.india.git
cd outpro.india

# Install dependencies
npm install

# Build application
npm run build

# Start production server
npm start

# Use PM2 for process management
npm install -g pm2
pm2 start "npm start" --name "outpro"
pm2 save
pm2 startup
```

## Environment Variables

Create `.env.production.local` with:

```bash
NEXT_PUBLIC_GA_ID=UA-XXXXXXX-X
NEXT_PUBLIC_API_URL=https://outpro.india/api
NEXT_PUBLIC_APP_URL=https://outpro.india
NEXT_PUBLIC_EMAIL_FROM=noreply@outpro.india
```

## Pre-Deployment Checklist

- [ ] All images replaced with actual images
- [ ] Company information updated in constants.ts
- [ ] Contact form backend configured
- [ ] Analytics ID added
- [ ] SEO meta tags verified
- [ ] Security headers configured
- [ ] Performance optimized
- [ ] All links working
- [ ] Forms tested
- [ ] Mobile responsive verified
- [ ] SSL certificate valid
- [ ] Domain DNS configured

## Post-Deployment

### Monitoring
- Set up Sentry for error tracking
- Configure analytics
- Monitor performance metrics

### Maintenance
- Regular dependency updates
- Security patches
- Performance monitoring
- Backup configuration

### Content Updates
- Contact form submissions
- Portfolio updates
- Testimonials management
- News/blog posts

## Performance Optimization

Already implemented:
- ✅ Image optimization
- ✅ CSS/JS minification
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Server-side rendering

## Security Measures

Already implemented:
- ✅ HTTPS/SSL
- ✅ Security headers
- ✅ XSS protection
- ✅ CSRF protection
- ✅ Content Security Policy

## Troubleshooting

### Build Fails
- Check Node.js version (needs 18+)
- Clear .next folder: `rm -rf .next`
- Reinstall dependencies: `npm ci`

### Performance Issues
- Run Lighthouse audit
- Check image sizes
- Monitor Core Web Vitals
- Enable compression on server

### Deploy Issues
- Check environment variables
- Verify dependencies installed
- Check disk space
- Review logs

## Support

For deployment support:
- Email: info@outpro.india
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
