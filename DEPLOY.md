# Novasa Frontend Deployment Guide

## Production URLs
- **Frontend**: https://novasa.com (Vercel)
- **Backend API**: https://api.novasa.com/api (VPS/PM2)

## Local Development

```bash
npm install
npm run dev    # Starts on http://localhost:5174
```

## Build & Test

```bash
npm run build
npm run preview
```

## Environment Variables

### Development (.env.local)
```
VITE_API_URL=http://localhost:5001/api
```

### Production (.env.production)
```
VITE_API_URL=https://api.novasa.com/api
```

## Vercel Deployment (Recommended)

### One-time Setup
```bash
npx vercel login
npx vercel link    # Link to your Vercel project
```

### Deploy Production
```bash
npm run deploy
# Or manually:
npx vercel deploy --prod
```

### Auto-deploy from Git
- Push to `main` branch
- Vercel automatically builds and deploys
- Uses `VITE_API_URL` from `.env.production`

## Deployment Checklist

- [ ] All products have valid images (no jewelry/broken links)
- [ ] Hero videos load correctly
- [ ] All marketing sections display proper images
- [ ] Product categories show correct images
- [ ] Mobile responsive design works
- [ ] No console errors
- [ ] API endpoints respond correctly
- [ ] Environment variables configured
- [ ] Build passes without warnings

## Troubleshooting

### Images not showing
1. Check backend is responding: `curl https://api.novasa.com/api/products`
2. Verify Cloudinary configuration
3. Check `.env.production` has correct API URL

### Videos not loading
1. Verify Cloudinary video URLs
2. Check browser console for CORS errors
3. Test video URLs directly in browser

### Build fails
1. Clear `node_modules`: `rm -rf node_modules && npm install`
2. Check for TypeScript errors: `npm run build --verbose`
3. Verify all env vars are set

## Performance Optimization

- Images are lazy-loaded
- Videos are optimized for web
- Cloudinary CDN handles image transformations
- Cache headers set on static assets

## Rollback

If deployment has issues:
```bash
# Revert to previous deployment on Vercel dashboard
# Or redeploy from git:
npx vercel deploy --prod
```
