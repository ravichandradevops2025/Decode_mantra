# Decode Platform - Deployment Guide

## 🚀 Recommended: Deploy to Vercel (Private Access)

Vercel is the best option for deploying your React + Vite application with private access before going public.

### Why Vercel?
- ✅ **Free tier** with generous limits
- ✅ **Password protection** for private access
- ✅ **Automatic deployments** from GitHub
- ✅ **Environment variables** support
- ✅ **Custom domains**
- ✅ **Excellent performance** with edge network
- ✅ **Zero configuration** for Vite apps

---

## Step 1: Push to GitHub

### Initialize Git Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Decode Platform MVP"

# Create a new repository on GitHub (https://github.com/new)
# Then connect and push:
git remote add origin https://github.com/YOUR_USERNAME/decode-platform.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard (Easiest)

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with GitHub
3. **Click "Add New Project"**
4. **Import your GitHub repository** (decode-platform)
5. **Configure Project:**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

6. **Add Environment Variables:**
   Click "Environment Variables" and add:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

7. **Click "Deploy"**

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? decode-platform
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY

# Deploy to production
vercel --prod
```

---

## Step 3: Enable Password Protection (Private Access)

### For Vercel Pro (Recommended for Private Access)

1. **Upgrade to Vercel Pro** ($20/month)
2. **Go to Project Settings**
3. **Navigate to "Deployment Protection"**
4. **Enable "Password Protection"**
5. **Set a password** for your team
6. **Share the password** with internal users only

### Alternative: Use Vercel's Free Protection

1. **Go to Project Settings**
2. **Enable "Vercel Authentication"**
3. **Only users with Vercel accounts** can access
4. **Invite team members** to your Vercel team

### DIY Password Protection (Free)

Add a simple password gate to your app:

```typescript
// src/components/PasswordGate.tsx
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const INTERNAL_PASSWORD = 'decode2024' // Change this!

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('internal_access') === 'true'
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === INTERNAL_PASSWORD) {
      localStorage.setItem('internal_access', 'true')
      setIsAuthenticated(true)
    } else {
      alert('Incorrect password')
    }
  }

  if (isAuthenticated) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Internal Access Only</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" className="w-full">
              Access Platform
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
```

Then wrap your App:

```typescript
// src/main.tsx
import PasswordGate from './components/PasswordGate'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PasswordGate>
      <App />
    </PasswordGate>
  </React.StrictMode>,
)
```

---

## Alternative Hosting Options

### 1. Netlify (Also Great)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Add environment variables in Netlify dashboard
```

**Netlify Configuration:**
- Build command: `npm run build`
- Publish directory: `dist`
- Add `_redirects` file:
  ```
  /*    /index.html   200
  ```

**Password Protection:**
- Netlify Pro: $19/month for password protection
- Or use the DIY method above

### 2. GitHub Pages (Public Only - Not Recommended for Private)

GitHub Pages is **always public** and cannot be password protected unless you have GitHub Enterprise.

If you still want to use it:

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Add to vite.config.ts:
base: '/decode-platform/'

# Deploy
npm run deploy
```

### 3. Railway (Backend + Frontend)

- Free tier available
- Can host both frontend and Supabase alternative
- Good for full-stack apps
- Visit [railway.app](https://railway.app)

### 4. Render (Free Tier)

- Free static site hosting
- Automatic deployments from GitHub
- Visit [render.com](https://render.com)

---

## Recommended Setup for Your Use Case

### For Internal Testing (Before Public Launch):

**Option 1: Vercel Pro with Password Protection** ⭐ BEST
- Cost: $20/month
- Perfect for internal team access
- Professional and secure
- Easy to remove protection when going public

**Option 2: Vercel Free + DIY Password Gate** ⭐ FREE
- Cost: $0
- Good enough for small teams
- Easy to implement
- Can remove password gate when going public

**Option 3: Netlify Pro with Password Protection**
- Cost: $19/month
- Similar to Vercel
- Good alternative

### For Public Launch:

**Vercel or Netlify (Free Tier)**
- Remove password protection
- Keep environment variables
- Add custom domain
- Enable analytics

---

## Post-Deployment Checklist

### After Deploying:

- [ ] Test all pages and features
- [ ] Verify Supabase connection works
- [ ] Test authentication (signup/login)
- [ ] Check course enrollment
- [ ] Test Decode Room features
- [ ] Verify environment variables are set
- [ ] Test on mobile devices
- [ ] Check performance with Lighthouse
- [ ] Set up custom domain (optional)
- [ ] Enable analytics (Vercel/Netlify built-in)

### Security:

- [ ] Environment variables are not in code
- [ ] `.env` is in `.gitignore`
- [ ] Supabase RLS policies are enabled
- [ ] HTTPS is enabled (automatic on Vercel/Netlify)
- [ ] Password protection is active (if needed)

### Monitoring:

- [ ] Set up error tracking (Sentry)
- [ ] Monitor Supabase usage
- [ ] Check Vercel/Netlify analytics
- [ ] Set up uptime monitoring

---

## Quick Commands Reference

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview

# Deploy to Vercel
vercel --prod

# Deploy to Netlify
netlify deploy --prod

# Check build size
npm run build && du -sh dist

# Test production build locally
npm run preview
```

---

## Environment Variables

Make sure these are set in your hosting platform:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important:** Never commit `.env` file to GitHub!

---

## Custom Domain Setup

### On Vercel:

1. Go to Project Settings
2. Click "Domains"
3. Add your domain (e.g., `decode.yourcompany.com`)
4. Follow DNS configuration instructions
5. Wait for SSL certificate (automatic)

### On Netlify:

1. Go to Domain Settings
2. Add custom domain
3. Configure DNS
4. SSL is automatic

---

## Troubleshooting

### Build Fails:

```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Environment Variables Not Working:

- Make sure they start with `VITE_`
- Redeploy after adding variables
- Check they're set in the hosting dashboard

### 404 on Refresh:

- Make sure `vercel.json` or `_redirects` is configured
- SPA routing needs proper configuration

### Supabase Connection Issues:

- Verify environment variables are correct
- Check Supabase project is active
- Verify RLS policies allow access

---

## Cost Comparison

| Platform | Free Tier | Pro Tier | Password Protection |
|----------|-----------|----------|---------------------|
| **Vercel** | ✅ Generous | $20/month | Pro only |
| **Netlify** | ✅ Good | $19/month | Pro only |
| **Railway** | ✅ Limited | $5/month | Not built-in |
| **Render** | ✅ Basic | $7/month | Not built-in |
| **GitHub Pages** | ✅ Unlimited | N/A | ❌ Not available |

---

## Recommendation

**For your use case (internal testing before public launch):**

1. **Start with Vercel Free + DIY Password Gate** (Cost: $0)
   - Quick to set up
   - Good enough for internal testing
   - Easy to remove password when going public

2. **Upgrade to Vercel Pro when needed** (Cost: $20/month)
   - Better password protection
   - More team features
   - Professional appearance

3. **Remove password protection when going public**
   - Keep the same deployment
   - Just disable the password gate
   - No migration needed

---

## Next Steps

1. **Push code to GitHub** (see Step 1)
2. **Deploy to Vercel** (see Step 2)
3. **Add password protection** (see Step 3)
4. **Share with internal team**
5. **Gather feedback**
6. **Iterate and improve**
7. **Remove password when ready to launch publicly**

---

**Need help?** Check the troubleshooting section or reach out to the deployment platform's support.

**Ready to deploy?** Follow Step 1 to push to GitHub! 🚀
