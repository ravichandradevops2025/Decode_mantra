# Installation Checklist ✅

Use this checklist to ensure you've completed all setup steps correctly.

## Prerequisites

- [ ] Node.js v18+ installed
- [ ] npm installed (comes with Node.js)
- [ ] Text editor installed (VS Code recommended)
- [ ] Modern web browser (Chrome, Firefox, Edge)
- [ ] Supabase account created

## Project Setup

- [ ] Project files downloaded/cloned
- [ ] Opened Command Prompt in project directory
- [ ] Ran `npm install` successfully
- [ ] All dependencies installed without errors

## Supabase Configuration

- [ ] Created new Supabase project
- [ ] Project is fully initialized (green checkmark)
- [ ] Copied Project URL from Settings > API
- [ ] Copied anon/public key from Settings > API
- [ ] Created `.env` file from `.env.example`
- [ ] Added Supabase URL to `.env`
- [ ] Added Supabase anon key to `.env`

## Database Setup

- [ ] Opened SQL Editor in Supabase dashboard
- [ ] Created new query
- [ ] Copied entire `supabase-schema.sql` content
- [ ] Pasted into SQL Editor
- [ ] Ran query successfully
- [ ] Saw "Success. No rows returned" message
- [ ] (Optional) Ran `sample-data.sql` for demo data

## Verification

- [ ] Ran `npm run dev` in Command Prompt
- [ ] Saw "ready in xxx ms" message
- [ ] Opened http://localhost:5173 in browser
- [ ] Landing page loads correctly
- [ ] No console errors (press F12 to check)

## First User Test

- [ ] Clicked "Get Started Free" or "Sign Up"
- [ ] Filled in signup form
- [ ] Successfully created account
- [ ] Redirected to dashboard
- [ ] Dashboard shows user stats
- [ ] Navigation bar appears
- [ ] Can navigate to different pages

## Feature Testing

- [ ] **Courses**: Can browse course catalog
- [ ] **Courses**: Can view course details
- [ ] **Courses**: Can enroll in a course
- [ ] **Profile**: Can view profile page
- [ ] **Profile**: Can edit profile information
- [ ] **Rewards**: Can view rewards store
- [ ] **Leaderboard**: Can see rankings
- [ ] **Logout**: Can log out successfully
- [ ] **Login**: Can log back in

## Troubleshooting Completed

If you encountered issues, check these:

- [ ] Verified Node.js version: `node --version`
- [ ] Verified npm version: `npm --version`
- [ ] Checked browser console for errors (F12)
- [ ] Verified `.env` file exists and has correct values
- [ ] Confirmed Supabase project is active
- [ ] Checked that database schema was applied
- [ ] Restarted dev server after `.env` changes
- [ ] Cleared browser cache if styles look wrong

## Optional Enhancements

- [ ] Added custom courses in Supabase
- [ ] Customized color scheme in `src/index.css`
- [ ] Updated landing page content
- [ ] Added company logo/branding
- [ ] Configured email templates in Supabase
- [ ] Set up custom domain

## Production Deployment

- [ ] Ran `npm run build` successfully
- [ ] Tested production build locally
- [ ] Chose deployment platform (Vercel/Netlify)
- [ ] Connected GitHub repository
- [ ] Added environment variables to platform
- [ ] Deployed successfully
- [ ] Tested live site
- [ ] Verified all features work in production

## Documentation Review

- [ ] Read README.md
- [ ] Reviewed SETUP_GUIDE.md
- [ ] Checked PROJECT_OVERVIEW.md
- [ ] Understood project structure
- [ ] Familiar with tech stack

## Next Steps

- [ ] Plan Phase 2 features to implement
- [ ] Set up version control (Git)
- [ ] Create development roadmap
- [ ] Consider adding tests
- [ ] Plan content strategy (courses, challenges)

---

## Quick Reference

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Run Linter
```bash
npm run lint
```

### Access Application
- Local: http://localhost:5173
- Supabase Dashboard: https://app.supabase.com

### Important Files
- Environment: `.env`
- Database Schema: `supabase-schema.sql`
- Sample Data: `sample-data.sql`
- Main Config: `package.json`

---

**Status**: [ ] Setup Complete ✅

**Date Completed**: _______________

**Notes**: 
_______________________________________
_______________________________________
_______________________________________
