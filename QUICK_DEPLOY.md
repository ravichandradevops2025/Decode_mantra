# ⚡ Quick Deploy Guide - 10 Minutes

## 🎯 Deploy Your App in 3 Steps

### Step 1: Push to GitHub (2 min)

```bash
git init
git add .
git commit -m "Initial commit: Decode Platform"
git remote add origin https://github.com/YOUR_USERNAME/decode-platform.git
git push -u origin main
```

### Step 2: Deploy to Vercel (5 min)

1. Go to **vercel.com** → Sign up with GitHub
2. Click **"Add New Project"**
3. Import **decode-platform**
4. Add environment variables:
   - `VITE_SUPABASE_URL` = your_url
   - `VITE_SUPABASE_ANON_KEY` = your_key
5. Click **"Deploy"**

### Step 3: Add Password (3 min)

Edit `src/main.tsx`:
```typescript
import PasswordGate from './components/PasswordGate'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PasswordGate>
      <App />
    </PasswordGate>
  </React.StrictMode>,
)
```

Change password in `src/components/PasswordGate.tsx`:
```typescript
const INTERNAL_PASSWORD = 'your-password-here'
```

Push changes:
```bash
git add .
git commit -m "Add password protection"
git push
```

## ✅ Done!

Your app is live at: `https://your-app.vercel.app`

Share with team:
- URL: `https://your-app.vercel.app`
- Password: `your-password-here`

---

## 🔄 Update Your App

```bash
# Make changes
git add .
git commit -m "Your update"
git push

# Vercel auto-deploys in 1-2 minutes!
```

---

## 📚 Full Guides

- **Detailed Setup**: See `DEPLOYMENT_GUIDE.md`
- **GitHub Help**: See `GITHUB_SETUP.md`
- **Checklist**: See `FINAL_CHECKLIST.md`
- **Summary**: See `DEPLOYMENT_SUMMARY.md`

---

**Need help?** Check the full deployment guide!

**Ready?** Let's deploy! 🚀
