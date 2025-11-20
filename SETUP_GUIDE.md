# Decode Platform - Complete Setup Guide

## Step-by-Step Installation

### 1. Install Node.js and npm

1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS (Long Term Support) version for Windows
3. Run the installer and follow the prompts
4. Verify installation by opening Command Prompt and running:
   ```bash
   node --version
   npm --version
   ```

### 2. Set Up the Project

1. Open Command Prompt in the project directory
2. Install all dependencies:
   ```bash
   npm install
   ```
   This will install:
   - React and React DOM
   - TypeScript
   - Vite (build tool)
   - Tailwind CSS
   - Supabase client
   - React Router
   - Zustand (state management)
   - All UI components

### 3. Set Up Supabase Backend

#### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up or log in
4. Click "New Project"
5. Fill in:
   - Project name: `decode-platform`
   - Database password: (create a strong password and save it)
   - Region: Choose closest to you
6. Click "Create new project" (takes ~2 minutes)

#### Get Your API Credentials

1. Once the project is ready, go to **Settings** (gear icon)
2. Click **API** in the sidebar
3. You'll see:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)
4. Copy these values

#### Configure Environment Variables

1. In your project folder, copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
2. Open `.env` in a text editor
3. Replace the placeholder values:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

#### Set Up the Database

1. In Supabase dashboard, click **SQL Editor** in the sidebar
2. Click **New Query**
3. Open `supabase-schema.sql` from your project folder
4. Copy ALL the contents
5. Paste into the SQL Editor
6. Click **Run** (bottom right)
7. Wait for "Success. No rows returned" message

#### Add Sample Data (Optional)

1. In SQL Editor, create a new query
2. Open `sample-data.sql` from your project folder
3. Copy and paste the contents
4. Click **Run**

### 4. Run the Development Server

1. In Command Prompt, run:
   ```bash
   npm run dev
   ```
2. You should see:
   ```
   VITE v5.x.x  ready in xxx ms

   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```
3. Open your browser and go to `http://localhost:5173`

### 5. Test the Application

1. Click **Sign Up** on the landing page
2. Create an account with:
   - Full name
   - Email
   - Password (minimum 6 characters)
3. You should be redirected to the dashboard
4. Explore the features:
   - Browse courses
   - View your profile
   - Check the leaderboard
   - Visit the rewards store

## Common Issues and Solutions

### Issue: "npm is not recognized"
**Solution**: Node.js is not installed or not in PATH. Reinstall Node.js and restart Command Prompt.

### Issue: "Missing Supabase environment variables"
**Solution**: Make sure you created the `.env` file and added your Supabase credentials.

### Issue: Database errors when signing up
**Solution**: Make sure you ran the `supabase-schema.sql` file in the SQL Editor.

### Issue: Port 5173 is already in use
**Solution**: Either:
- Close the other application using that port
- Or change the port in `vite.config.ts`:
  ```ts
  export default defineConfig({
    plugins: [react()],
    server: {
      port: 3000, // Change to any available port
    },
  })
  ```

### Issue: Styles not loading correctly
**Solution**: 
1. Stop the dev server (Ctrl+C)
2. Delete `node_modules` folder
3. Run `npm install` again
4. Run `npm run dev`

## Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click "Deploy"

### Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" > "Import an existing project"
4. Select your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variables in Site settings
7. Click "Deploy"

## Next Steps

After setup, you can:

1. **Add More Courses**: Insert course data in the `courses` table
2. **Customize Design**: Modify colors in `src/index.css`
3. **Add Features**: Implement Phase 2 features (Decode Room, etc.)
4. **Configure Email**: Set up email templates in Supabase Auth settings
5. **Add Analytics**: Integrate Google Analytics or similar

## Support

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Check the terminal for build errors
3. Review the Supabase logs in the dashboard
4. Refer to the documentation:
   - [React](https://react.dev)
   - [Supabase](https://supabase.com/docs)
   - [Tailwind CSS](https://tailwindcss.com/docs)

## Development Tips

- Use React DevTools browser extension for debugging
- Enable Supabase Realtime for live updates
- Use the Network tab to debug API calls
- Keep your dependencies updated with `npm update`

Happy coding! 🚀
