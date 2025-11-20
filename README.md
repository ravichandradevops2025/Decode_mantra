# Decode Platform

> Learn. Build. Earn Rewards. Get Referred.

A comprehensive learning and career acceleration platform that bridges the gap between learning and corporate readiness.

## 🚀 Features

- **Authentication System** - Secure email/password authentication with Supabase
- **Courses** - Browse and enroll in practical courses with progress tracking
- **Decode Room** - Collaborate on real-world projects with teams
- **Referral System** - Get referred to companies by professionals
- **Marketplace** - Participate in company challenges and win prizes
- **Skill Passport** - Showcase your achievements and skills
- **Points & Rewards** - Earn points and redeem for rewards
- **AI Career Coach** - Get personalized career guidance
- **Leaderboard** - Compete with other learners globally

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **State Management**: Zustand
- **Routing**: React Router v6
- **Notifications**: Sonner

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A [Supabase](https://supabase.com/) account

## 🏁 Getting Started

### 1. Install Node.js

Download and install Node.js from [nodejs.org](https://nodejs.org/)

### 2. Clone and Install Dependencies

```bash
# Install dependencies
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API to get your credentials
3. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
4. Update `.env` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 4. Set Up Database

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy the contents of `supabase-schema.sql`
4. Paste and run it in the SQL Editor

### 5. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
decode-platform/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── ui/          # Shadcn/ui components
│   │   ├── layouts/     # Layout components
│   │   └── Navbar.tsx   # Navigation bar
│   ├── pages/           # Page components
│   │   ├── auth/        # Authentication pages
│   │   ├── courses/     # Course pages
│   │   └── rewards/     # Rewards pages
│   ├── lib/             # Utility functions
│   │   ├── supabase.ts  # Supabase client
│   │   └── utils.ts     # Helper functions
│   ├── store/           # State management
│   │   └── authStore.ts # Auth state
│   ├── types/           # TypeScript types
│   │   └── database.ts  # Database types
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── supabase-schema.sql  # Database schema
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## 🎨 Design System

### Colors
- **Primary**: Professional blue (#0066CC / hsl(210, 100%, 45%))
- **Secondary**: Teal/Cyan (#14B8A6 / hsl(185, 80%, 50%))
- **Success**: Green for achievements
- **Gradients**: Blue-to-teal throughout

### Design Principles
- Modern SaaS aesthetic
- Smooth animations and transitions
- Responsive across all devices
- Professional corporate look
- Card-based layouts with shadows

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Secure API keys in environment variables
- Input validation on all forms
- XSS and CSRF protection

## 📦 Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## 🚀 Deployment

You can deploy this application to:
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

Make sure to set your environment variables in your deployment platform.

## 📝 Development Phases

### Phase 1 (MVP) ✅
- Authentication system
- User profiles
- Course catalog and enrollment
- Points system basics
- Dashboard

### Phase 2 (Core Features)
- Decode Room (basic version)
- Skill Passport
- Rewards store
- Leaderboards

### Phase 3 (Advanced)
- Referral system
- Marketplace challenges
- AI Career Coach
- Notifications

### Phase 4 (Polish)
- Advanced analytics
- Mobile optimization
- Performance optimization
- Testing and bug fixes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@decode-platform.com or join our Discord community.

---

Built with ❤️ by the Decode Team
