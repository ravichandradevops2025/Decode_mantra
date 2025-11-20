# 🚀 Quick Start Guide

Get Decode Platform running in 5 minutes!

## Prerequisites

- Install [Node.js](https://nodejs.org/) (v18 or higher)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create account at [supabase.com](https://supabase.com)
2. Create a new project
3. Get your credentials from **Settings > API**:
   - Project URL
   - anon/public key

### 3. Configure Environment

```bash
# Copy the example env file
copy .env.example .env

# Edit .env and add your Supabase credentials
```

### 4. Set Up Database

1. Go to **SQL Editor** in Supabase
2. Copy contents of `supabase-schema.sql`
3. Paste and run in SQL Editor
4. (Optional) Run `sample-data.sql` for demo data

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser!

## What's Included

✅ **Phase 1 (MVP) - Ready to Use:**
- User authentication (signup/login)
- User profiles with stats
- Course catalog and enrollment
- Points system
- Dashboard with progress tracking
- Rewards store
- Global leaderboard

🚧 **Phase 2-4 - Coming Soon:**
- Decode Room (team projects)
- Referral system
- Marketplace challenges
- AI Career Coach
- Skill Passport
- And more!

## First Steps

1. **Sign Up**: Create your account
2. **Browse Courses**: Check out available courses
3. **Enroll**: Start learning and earning points
4. **Compete**: Climb the leaderboard
5. **Redeem**: Use points for rewards

## Project Structure

```
decode-platform/
├── src/
│   ├── components/    # UI components
│   ├── pages/         # Page components
│   ├── lib/           # Utilities
│   ├── store/         # State management
│   └── types/         # TypeScript types
├── supabase-schema.sql    # Database schema
├── sample-data.sql        # Sample data
└── README.md              # Full documentation
```

## Need Help?

- 📖 Read the full [README.md](README.md)
- 📋 Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
- 🐛 Having issues? Check the troubleshooting section in SETUP_GUIDE.md

## Build for Production

```bash
npm run build
```

Deploy the `dist` folder to Vercel, Netlify, or any static hosting service.

---

**Happy Learning! 🎓**
