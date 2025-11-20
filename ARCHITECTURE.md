# Decode Platform - Architecture

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                          │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              React Application (SPA)                │    │
│  │                                                      │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │  Pages   │  │Components│  │  Store   │         │    │
│  │  │          │  │          │  │ (Zustand)│         │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  │                                                      │    │
│  │  ┌──────────────────────────────────────────┐     │    │
│  │  │         React Router (Client-side)        │     │    │
│  │  └──────────────────────────────────────────┘     │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    SUPABASE BACKEND                          │
│                                                              │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────┐ │
│  │   PostgreSQL   │  │  Supabase Auth │  │   Realtime   │ │
│  │    Database    │  │                │  │   (Future)   │ │
│  │                │  │  - JWT Tokens  │  │              │ │
│  │  - 25+ Tables  │  │  - Sessions    │  │  - Live Data │ │
│  │  - RLS Enabled │  │  - Password    │  │  - WebSocket │ │
│  └────────────────┘  └────────────────┘  └──────────────┘ │
│                                                              │
│  ┌────────────────┐  ┌────────────────┐                    │
│  │    Storage     │  │   Edge Funcs   │                    │
│  │   (Future)     │  │   (Future)     │                    │
│  └────────────────┘  └────────────────┘                    │
└─────────────────────────────────────────────────────────────┘
```

## Application Flow

### 1. Authentication Flow

```
User Action          →  Frontend           →  Supabase Auth    →  Database
─────────────────────────────────────────────────────────────────────────
Sign Up              →  Form Submission    →  Create User      →  Insert Profile
                     →  Validation         →  Generate JWT     →  Return Session
                     →  Redirect           →  Store Session    →  

Login                →  Form Submission    →  Verify Password  →  Check User
                     →  Validation         →  Generate JWT     →  Return Session
                     →  Redirect           →  Store Session    →  

Logout               →  Clear State        →  End Session      →  Revoke Token
                     →  Redirect           →                   →  
```

### 2. Data Flow

```
┌──────────────┐
│   UI Layer   │  (React Components)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  State Layer │  (Zustand Store)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   API Layer  │  (Supabase Client)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Database   │  (PostgreSQL + RLS)
└──────────────┘
```

## Component Architecture

```
App.tsx
├── Router
│   ├── Public Routes
│   │   └── LandingPage
│   │
│   ├── Auth Routes (AuthLayout)
│   │   ├── LoginPage
│   │   └── SignupPage
│   │
│   └── Protected Routes (MainLayout)
│       ├── Navbar
│       ├── DashboardPage
│       ├── CoursesPage
│       │   └── CourseDetailPage
│       ├── ProfilePage
│       └── RewardsPage
│           └── LeaderboardPage
```

## Database Schema (Simplified)

```
┌─────────────┐
│  auth.users │  (Supabase Auth)
└──────┬──────┘
       │
       │ 1:1
       ▼
┌─────────────┐
│  profiles   │  (User data & stats)
└──────┬──────┘
       │
       │ 1:N
       ├──────────────────────────────────┐
       │                                   │
       ▼                                   ▼
┌──────────────────────┐      ┌────────────────────────┐
│ user_course_         │      │ points_transactions    │
│ enrollments          │      │                        │
└──────┬───────────────┘      └────────────────────────┘
       │
       │ N:1
       ▼
┌─────────────┐
│   courses   │
└──────┬──────┘
       │
       │ 1:N
       ▼
┌─────────────┐
│   course_   │
│   modules   │
└─────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Security Layers                     │
├─────────────────────────────────────────────────────┤
│                                                      │
│  1. Frontend Validation                             │
│     - Input sanitization                            │
│     - Type checking (TypeScript)                    │
│     - Form validation                               │
│                                                      │
│  2. Authentication                                  │
│     - JWT tokens                                    │
│     - Secure session storage                        │
│     - Protected routes                              │
│                                                      │
│  3. Row Level Security (RLS)                        │
│     - User can only access own data                 │
│     - Public data explicitly marked                 │
│     - Database-level enforcement                    │
│                                                      │
│  4. Environment Variables                           │
│     - API keys in .env                              │
│     - Not committed to git                          │
│     - Server-side only                              │
│                                                      │
└─────────────────────────────────────────────────────┘
```

## State Management

```
┌──────────────────────────────────────────┐
│         Zustand Store (authStore)        │
├──────────────────────────────────────────┤
│                                          │
│  State:                                  │
│  ├── user: User | null                   │
│  ├── profile: Profile | null             │
│  └── loading: boolean                    │
│                                          │
│  Actions:                                │
│  ├── setUser(user)                       │
│  ├── setProfile(profile)                 │
│  └── setLoading(loading)                 │
│                                          │
└──────────────────────────────────────────┘
```

## Routing Structure

```
/                           → LandingPage (Public)
/login                      → LoginPage (Auth)
/signup                     → SignupPage (Auth)
/dashboard                  → DashboardPage (Protected)
/courses                    → CoursesPage (Protected)
/courses/:id                → CourseDetailPage (Protected)
/courses/:id/learn          → CourseLearningPage (Protected) [Future]
/profile                    → ProfilePage (Protected)
/rewards                    → RewardsPage (Protected)
/rewards/leaderboard        → LeaderboardPage (Protected)
/decode-room                → DecodeRoomPage (Protected) [Future]
/marketplace                → MarketplacePage (Protected) [Future]
/referrals                  → ReferralsPage (Protected) [Future]
/ai-coach                   → AICoachPage (Protected) [Future]
```

## API Communication Pattern

```javascript
// Example: Fetching courses

1. Component mounts
   ↓
2. useEffect triggers
   ↓
3. Call Supabase client
   supabase.from('courses').select('*')
   ↓
4. Supabase validates JWT
   ↓
5. Check RLS policies
   ↓
6. Execute query
   ↓
7. Return data
   ↓
8. Update component state
   ↓
9. Re-render UI
```

## Build & Deployment Flow

```
Development:
npm run dev → Vite Dev Server → Hot Module Reload

Production:
npm run build
    ↓
TypeScript Compilation
    ↓
Vite Build (Rollup)
    ↓
Optimize & Bundle
    ↓
Generate dist/ folder
    ↓
Deploy to Hosting
    ↓
Serve Static Files
```

## Performance Optimizations

```
┌─────────────────────────────────────────┐
│         Performance Strategy            │
├─────────────────────────────────────────┤
│                                         │
│  Frontend:                              │
│  ├── Code splitting (React.lazy)       │
│  ├── Lazy loading images               │
│  ├── Memoization (useMemo, useCallback)│
│  └── Optimized re-renders              │
│                                         │
│  Backend:                               │
│  ├── Indexed database queries          │
│  ├── Efficient RLS policies            │
│  ├── Connection pooling                │
│  └── Query optimization                │
│                                         │
│  Network:                               │
│  ├── CDN for static assets             │
│  ├── Gzip compression                  │
│  ├── HTTP/2                            │
│  └── Caching strategies                │
│                                         │
└─────────────────────────────────────────┘
```

## Future Architecture Additions

### Phase 2-4 Enhancements

```
┌─────────────────────────────────────────┐
│         Planned Additions               │
├─────────────────────────────────────────┤
│                                         │
│  1. Real-time Features                  │
│     - WebSocket connections             │
│     - Live team collaboration           │
│     - Instant notifications             │
│                                         │
│  2. AI Integration                      │
│     - OpenAI API                        │
│     - Career coaching                   │
│     - Personalized recommendations      │
│                                         │
│  3. File Storage                        │
│     - Supabase Storage                  │
│     - User avatars                      │
│     - Project submissions               │
│                                         │
│  4. Advanced Analytics                  │
│     - User behavior tracking            │
│     - Learning patterns                 │
│     - Performance metrics               │
│                                         │
└─────────────────────────────────────────┘
```

## Technology Decisions

### Why React?
- Component-based architecture
- Large ecosystem
- Excellent TypeScript support
- Virtual DOM for performance

### Why Supabase?
- PostgreSQL (robust, scalable)
- Built-in authentication
- Real-time capabilities
- Row Level Security
- Free tier for development

### Why Tailwind CSS?
- Utility-first approach
- Rapid development
- Consistent design system
- Small production bundle

### Why Zustand?
- Simple API
- No boilerplate
- TypeScript support
- Small bundle size

### Why Vite?
- Fast development server
- Optimized builds
- Modern tooling
- Great DX

---

This architecture is designed to be:
- **Scalable**: Can handle growing user base
- **Maintainable**: Clear separation of concerns
- **Secure**: Multiple security layers
- **Performant**: Optimized at every level
- **Extensible**: Easy to add new features
