# Vercel Deployment Guide

## Prerequisites

- Vercel account (free): https://vercel.com/signup
- Vercel CLI installed: `npm install -g vercel`

## Quick Deployment

### 1. Deploy to Vercel

From the project root:

```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **seniorjackets** (or your preferred name)
- In which directory is your code? **./** (press Enter)
- Override settings? **N**

### 2. Configure Environment Variables (for email)

Go to your Vercel project dashboard:
1. Click on your project
2. Go to **Settings** > **Environment Variables**
3. Add these variables:
   - Name: `EMAIL_USER`, Value: `your-email@gmail.com`
   - Name: `EMAIL_PASS`, Value: `your-gmail-app-password`

### 3. Redeploy

After adding environment variables:

```bash
vercel --prod
```

## What's Deployed

### Serverless Functions

The project now uses Vercel serverless functions instead of the Node.js server:

- `/api/api.js` - Handles `/api.php?api=getColors`, `getPatches`, `getArtWorks`
- `/api/save.js` - Handles `/save.php` for design submissions

### Routes

`vercel.json` maps the old PHP-style URLs to serverless functions:
- `/api.php?api=getColors` → `/api/api.js`
- `/save.php` → `/api/save.js`

## File Structure

```
seniorjackets/
├── api/
│   ├── api.js          # API endpoints serverless function
│   └── save.js         # Save design serverless function
├── assets/             # Static assets (CSS, fonts, images)
├── config.json         # Color configuration
├── index.html          # Main app
├── *.bundle.js         # Angular bundles
├── vercel.json         # Vercel configuration
└── package.json        # Dependencies
```

## Testing the Deployment

After deployment, Vercel will give you a URL like:
```
https://seniorjackets-abc123.vercel.app
```

Test these endpoints:
1. **Main app**: `https://your-app.vercel.app/`
2. **Colors API**: `https://your-app.vercel.app/api.php?api=getColors`
3. **Design a jacket** and submit the form

## Troubleshooting

### 403 Forbidden on API calls

**Problem**: Vercel returns 403 for `/api.php` endpoints

**Solution**: The `vercel.json` routes configuration should fix this. Make sure you've deployed the latest version with the serverless functions.

### Environment Variables Not Working

**Problem**: Email not sending even though variables are set

**Solution**:
1. Go to Vercel Dashboard → Settings → Environment Variables
2. Make sure variables are set for **Production** environment
3. Redeploy: `vercel --prod`

### Module Not Found Error

**Problem**: `Cannot find module 'nodemailer'`

**Solution**: Make sure `package.json` includes nodemailer in dependencies:
```json
"dependencies": {
  "nodemailer": "^7.0.12"
}
```

Then redeploy.

### Colors Not Loading

**Problem**: Color picker is empty

**Check**:
1. Visit `https://your-app.vercel.app/api.php?api=getColors`
2. Should return JSON array with 34 colors
3. If 403/404, check `vercel.json` routes
4. If empty array, check `config.json` exists

## Custom Domain

To use a custom domain:

1. Go to Vercel Dashboard → Settings → Domains
2. Add your domain (e.g., `designer.yourdomain.com`)
3. Follow DNS configuration instructions
4. Vercel will auto-provision SSL certificate

## Continuous Deployment

Link to Git repository for automatic deployments:

1. Push code to GitHub/GitLab/Bitbucket
2. In Vercel, click **Import Project**
3. Select your repository
4. Every push to `main` branch auto-deploys

## Local Development vs Production

**Local** (for development):
```bash
node api-server.js 8080
```

**Production** (Vercel):
```bash
vercel --prod
```

Both work the same way, but Vercel uses serverless functions instead of a persistent Node.js server.

## Cost

Vercel Free Tier includes:
- ✅ Unlimited serverless function invocations
- ✅ 100 GB bandwidth per month
- ✅ Automatic HTTPS
- ✅ Global CDN

Perfect for this project!

---

**Created**: December 31, 2025
**Purpose**: Deploy Senior Jackets Designer to Vercel with serverless functions
