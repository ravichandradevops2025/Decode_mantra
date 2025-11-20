# Troubleshooting Guide

Common issues and their solutions for Decode Platform.

## Installation Issues

### ❌ "npm is not recognized"

**Problem**: Node.js is not installed or not in system PATH.

**Solution**:
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Run the installer
3. Restart your computer
4. Open a new Command Prompt
5. Verify: `node --version`

---

### ❌ "Cannot find module" errors during npm install

**Problem**: Corrupted node_modules or package-lock.json.

**Solution**:
```bash
# Delete node_modules and package-lock.json
rmdir /s /q node_modules
del package-lock.json

# Reinstall
npm install
```

---

### ❌ "EACCES" or permission errors

**Problem**: Insufficient permissions.

**Solution**:
- Run Command Prompt as Administrator
- Or fix npm permissions: `npm config set prefix %APPDATA%\npm`

---

## Environment Configuration Issues

### ❌ "Missing Supabase environment variables"

**Problem**: .env file doesn't exist or is misconfigured.

**Solution**:
1. Check if `.env` file exists in project root
2. If not, copy from `.env.example`:
   ```bash
   copy .env.example .env
   ```
3. Open `.env` and add your credentials:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
4. Restart dev server

---

### ❌ Environment variables not loading

**Problem**: Vite requires restart after .env changes.

**Solution**:
1. Stop dev server (Ctrl+C)
2. Start again: `npm run dev`
3. Clear browser cache (Ctrl+Shift+Delete)

---

## Database Issues

### ❌ "relation does not exist" errors

**Problem**: Database schema not applied.

**Solution**:
1. Go to Supabase dashboard
2. Open SQL Editor
3. Copy entire `supabase-schema.sql`
4. Paste and run
5. Wait for "Success" message

---

### ❌ "permission denied for table" errors

**Problem**: Row Level Security policies not set up correctly.

**Solution**:
1. Check if RLS is enabled on the table
2. Verify policies exist for the operation
3. Re-run the schema SQL file
4. Check Supabase logs for details

---

### ❌ Cannot insert into profiles table

**Problem**: Profile creation failing on signup.

**Solution**:
1. Check if profiles table exists
2. Verify RLS policies allow INSERT
3. Check if user_id matches auth.uid()
4. Look at browser console for specific error

---

## Authentication Issues

### ❌ "Invalid login credentials"

**Problem**: Wrong email/password or user doesn't exist.

**Solution**:
1. Verify email is correct
2. Check if account was created
3. Try password reset (if implemented)
4. Check Supabase Auth logs

---

### ❌ Stuck on loading screen after login

**Problem**: Profile fetch failing or infinite loop.

**Solution**:
1. Check browser console for errors
2. Verify profile exists in database
3. Check network tab for failed requests
4. Clear browser cache and cookies

---

### ❌ Automatically logged out

**Problem**: Session expired or token invalid.

**Solution**:
1. Check Supabase Auth settings for session duration
2. Verify JWT is being stored correctly
3. Check for auth state changes in console
4. Re-login to get fresh token

---

## UI/Styling Issues

### ❌ Styles not loading or look broken

**Problem**: Tailwind not compiling or CSS not loaded.

**Solution**:
1. Verify `tailwind.config.js` exists
2. Check `postcss.config.js` is present
3. Restart dev server
4. Clear browser cache
5. Check if `index.css` is imported in `main.tsx`

---

### ❌ Components look unstyled

**Problem**: Tailwind classes not being applied.

**Solution**:
1. Check `content` array in `tailwind.config.js`
2. Verify file extensions match (`.tsx`, `.ts`)
3. Restart dev server
4. Run: `npm install -D tailwindcss postcss autoprefixer`

---

### ❌ Dark mode not working

**Problem**: Dark mode class not being applied.

**Solution**:
1. Check if `darkMode: ["class"]` is in `tailwind.config.js`
2. Verify dark mode toggle implementation
3. Check if `dark` class is on `<html>` element

---

## Development Server Issues

### ❌ "Port 5173 already in use"

**Problem**: Another process is using the port.

**Solution**:
1. Find and close the other process
2. Or change port in `vite.config.ts`:
   ```ts
   export default defineConfig({
     server: {
       port: 3000,
     },
   })
   ```

---

### ❌ Hot reload not working

**Problem**: Vite HMR not detecting changes.

**Solution**:
1. Check if files are being saved
2. Restart dev server
3. Check file watchers limit (Linux/Mac)
4. Disable antivirus temporarily

---

### ❌ "Failed to fetch dynamically imported module"

**Problem**: Build cache issue or module not found.

**Solution**:
1. Stop dev server
2. Delete `.vite` folder
3. Clear browser cache
4. Restart: `npm run dev`

---

## Build Issues

### ❌ TypeScript errors during build

**Problem**: Type errors in code.

**Solution**:
1. Check the specific error message
2. Fix type issues in the mentioned files
3. Run: `npm run build` again
4. Use `// @ts-ignore` as last resort (not recommended)

---

### ❌ "Out of memory" during build

**Problem**: Not enough memory for build process.

**Solution**:
1. Close other applications
2. Increase Node memory:
   ```bash
   set NODE_OPTIONS=--max-old-space-size=4096
   npm run build
   ```

---

## Runtime Errors

### ❌ "Cannot read property of undefined"

**Problem**: Accessing property on null/undefined object.

**Solution**:
1. Check browser console for stack trace
2. Add null checks: `user?.profile?.name`
3. Use optional chaining
4. Verify data is loaded before accessing

---

### ❌ Infinite re-render loop

**Problem**: State update causing re-render causing state update.

**Solution**:
1. Check useEffect dependencies
2. Avoid state updates in render
3. Use useCallback for functions
4. Check for missing dependency array

---

### ❌ "Maximum update depth exceeded"

**Problem**: Component updating itself infinitely.

**Solution**:
1. Check setState calls in render
2. Review useEffect dependencies
3. Look for circular dependencies
4. Add proper dependency arrays

---

## Data Fetching Issues

### ❌ Data not loading

**Problem**: API call failing or not triggered.

**Solution**:
1. Check browser Network tab
2. Verify Supabase credentials
3. Check RLS policies
4. Look for console errors
5. Verify table/column names

---

### ❌ "Failed to fetch" errors

**Problem**: Network issue or CORS.

**Solution**:
1. Check internet connection
2. Verify Supabase URL is correct
3. Check if Supabase project is active
4. Look at Supabase dashboard for issues

---

### ❌ Stale data showing

**Problem**: Cache not invalidating.

**Solution**:
1. Implement proper refetching
2. Clear browser cache
3. Use cache-busting strategies
4. Check if data is actually updating in DB

---

## Deployment Issues

### ❌ Build succeeds but site is blank

**Problem**: Routing issue or missing base path.

**Solution**:
1. Check browser console for errors
2. Verify `base` in `vite.config.ts`
3. Check if assets are loading (Network tab)
4. Verify environment variables are set

---

### ❌ Environment variables not working in production

**Problem**: Variables not set on hosting platform.

**Solution**:
1. Add variables in hosting dashboard
2. Prefix with `VITE_` for client-side
3. Redeploy after adding variables
4. Check build logs for confirmation

---

### ❌ 404 errors on page refresh

**Problem**: SPA routing not configured on server.

**Solution**:

**Vercel**: Add `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Netlify**: Add `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Performance Issues

### ❌ Slow page loads

**Problem**: Large bundle size or unoptimized assets.

**Solution**:
1. Implement code splitting
2. Lazy load components
3. Optimize images
4. Check bundle size: `npm run build`
5. Use production build for testing

---

### ❌ Slow database queries

**Problem**: Missing indexes or inefficient queries.

**Solution**:
1. Add indexes to frequently queried columns
2. Use `.select()` to limit columns
3. Add `.limit()` to queries
4. Check Supabase query performance

---

## Browser-Specific Issues

### ❌ Works in Chrome but not Firefox/Safari

**Problem**: Browser compatibility issue.

**Solution**:
1. Check browser console for errors
2. Verify polyfills are included
3. Test in different browsers
4. Check for browser-specific CSS

---

## Getting More Help

If your issue isn't listed here:

1. **Check Browser Console** (F12)
   - Look for error messages
   - Check Network tab for failed requests
   - Review Console tab for warnings

2. **Check Supabase Logs**
   - Go to Supabase dashboard
   - Check Logs section
   - Look for error details

3. **Review Documentation**
   - README.md
   - SETUP_GUIDE.md
   - Official docs for libraries

4. **Search for Error Messages**
   - Copy exact error message
   - Search on Google
   - Check Stack Overflow
   - Look at GitHub issues

5. **Debug Systematically**
   - Isolate the problem
   - Test one thing at a time
   - Use console.log() liberally
   - Comment out code sections

---

## Useful Debugging Commands

```bash
# Check Node/npm versions
node --version
npm --version

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rmdir /s /q node_modules
del package-lock.json
npm install

# Check for outdated packages
npm outdated

# Run with verbose logging
npm run dev --verbose

# Build with source maps
npm run build -- --sourcemap
```

## Useful Browser DevTools Tips

- **F12**: Open DevTools
- **Ctrl+Shift+C**: Inspect element
- **Ctrl+Shift+Delete**: Clear cache
- **Ctrl+Shift+R**: Hard refresh
- **Ctrl+Shift+I**: Open DevTools (alternative)

---

**Still stuck?** Create a detailed issue report including:
- What you were trying to do
- What happened instead
- Error messages (full text)
- Browser console output
- Steps to reproduce
- Your environment (OS, Node version, etc.)
