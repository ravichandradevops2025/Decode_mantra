# GitHub Setup Guide

## Quick Start: Push to GitHub

### 1. Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `decode-platform`
3. Description: `Learning and Career Acceleration Platform`
4. Choose: **Private** (for internal testing) or **Public**
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"

### 2. Initialize Git and Push

Open your terminal in the project directory and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Make first commit
git commit -m "Initial commit: Decode Platform MVP with all features"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/decode-platform.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 3. Verify Upload

Go to your GitHub repository URL:
`https://github.com/YOUR_USERNAME/decode-platform`

You should see all your files uploaded!

---

## What Gets Pushed to GitHub

✅ **Included:**
- All source code (`src/`)
- Configuration files
- Documentation
- Package.json
- Database schemas

❌ **Excluded (via .gitignore):**
- `node_modules/` (dependencies)
- `dist/` (build output)
- `.env` (environment variables)
- `.vercel/` (deployment config)

---

## Repository Settings

### Make Repository Private (Recommended for Internal Testing)

1. Go to repository Settings
2. Scroll to "Danger Zone"
3. Click "Change visibility"
4. Select "Make private"
5. Confirm

### Add Collaborators

1. Go to Settings > Collaborators
2. Click "Add people"
3. Enter GitHub usernames
4. They'll get email invitations

---

## Branch Protection (Optional but Recommended)

Protect your main branch from accidental changes:

1. Go to Settings > Branches
2. Click "Add rule"
3. Branch name pattern: `main`
4. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass
5. Save changes

---

## GitHub Actions (Optional - CI/CD)

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm install
      
    - name: Build
      run: npm run build
      
    - name: Run linter
      run: npm run lint
```

This will automatically:
- Build your project on every push
- Run linter to check code quality
- Notify you of any errors

---

## Useful Git Commands

```bash
# Check status
git status

# Add specific files
git add src/pages/NewPage.tsx

# Commit changes
git commit -m "Add new feature"

# Push changes
git push

# Pull latest changes
git pull

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch
git merge feature/new-feature

# View commit history
git log --oneline

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Discard all local changes
git reset --hard HEAD
```

---

## Best Practices

### Commit Messages

Use clear, descriptive commit messages:

```bash
# Good ✅
git commit -m "Add AI voice assistant to Decode Room"
git commit -m "Fix authentication redirect issue"
git commit -m "Update course catalog with 60+ courses"

# Bad ❌
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

### Commit Frequency

- Commit often (after completing a feature)
- Don't commit broken code to main
- Use branches for experimental features

### .gitignore

Already configured! Make sure these are never committed:
- `.env` (contains secrets)
- `node_modules/` (too large)
- `dist/` (generated files)

---

## Troubleshooting

### "Permission denied" error

```bash
# Use HTTPS instead of SSH
git remote set-url origin https://github.com/YOUR_USERNAME/decode-platform.git
```

### "Repository not found"

- Check repository name is correct
- Verify you have access to the repository
- Make sure you're logged into GitHub

### Large files error

```bash
# Remove large files from git history
git rm --cached large-file.zip
git commit -m "Remove large file"
```

### Merge conflicts

```bash
# Pull latest changes
git pull

# Fix conflicts in your editor
# Look for <<<<<<< HEAD markers

# After fixing, add and commit
git add .
git commit -m "Resolve merge conflicts"
git push
```

---

## Next Steps

After pushing to GitHub:

1. ✅ **Verify all files are uploaded**
2. ✅ **Set repository to private** (if needed)
3. ✅ **Add collaborators** (if working with a team)
4. ✅ **Proceed to deployment** (see DEPLOYMENT_GUIDE.md)

---

## Quick Reference

```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/decode-platform.git
git push -u origin main

# Regular workflow
git add .
git commit -m "Your message"
git push

# Update from remote
git pull
```

---

**Ready to deploy?** After pushing to GitHub, follow the [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) to deploy to Vercel! 🚀
