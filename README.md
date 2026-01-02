# Next.js + tRPC + Clerk + Drizzle + Neon + TanStack Query Starter

A modern, type-safe full-stack starter with **Clerk** managed authentication - built as an educational tutorial.

## Learning Through Git History

**This repository is designed to teach.** Each commit represents a logical step with extensive comments explaining:

- **WHY** - The reasoning behind each decision
- **WHAT** - What the code does
- **FUTURE** - Potential improvements

### How to Learn

```bash
git log --oneline --reverse  # See all steps
git show <commit-hash>        # View step details
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [tRPC](https://trpc.io/) | End-to-end type-safe APIs |
| [Clerk](https://clerk.com/) | **Managed authentication** |
| [Drizzle ORM](https://orm.drizzle.team/) | Type-safe database access |
| [Neon](https://neon.tech/) | Serverless Postgres |
| [TanStack Query](https://tanstack.com/query) | Data fetching and caching |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | UI components |

## Clerk vs NextAuth

This starter uses **Clerk** instead of NextAuth. Key differences:

| Aspect | Clerk | NextAuth |
|--------|-------|----------|
| User data | Managed in Clerk cloud | Stored in your database |
| Setup | Dashboard configuration | Code configuration |
| UI Components | Pre-built (`<SignIn />`) | Build your own |
| OAuth providers | Dashboard setup | Code setup |
| Database | App data only | Auth + app data |

## Getting Started

### Prerequisites

- Node.js 18+
- A [Clerk](https://clerk.com/) account (free tier available)
- A [Neon](https://neon.tech/) database (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/GeorgeQLe/tutorial-starting-point-nextjs-trpc-clerk-drizzle-neon-tanstack.git
   cd tutorial-starting-point-nextjs-trpc-clerk-drizzle-neon-tanstack
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Clerk**
   - Create app at [dashboard.clerk.com](https://dashboard.clerk.com)
   - Enable OAuth providers (Google, GitHub) in dashboard
   - Copy API keys

4. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   ```env
   DATABASE_URL="postgres://..."
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
   CLERK_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
   NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
   ```

5. **Push database schema**
   ```bash
   npm run db:push
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── app/
│   ├── api/trpc/[trpc]/     # tRPC handler
│   ├── sign-in/[[...sign-in]]/ # Clerk SignIn
│   ├── sign-up/[[...sign-up]]/ # Clerk SignUp
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page
│   └── home-content.tsx     # Client content
├── components/
│   ├── header.tsx           # Nav with UserButton
│   └── providers.tsx        # ClerkProvider + TRPCProvider
├── lib/db/
│   ├── index.ts             # Database connection
│   └── schema.ts            # App tables (not auth tables!)
├── trpc/
│   ├── init.ts              # tRPC with Clerk auth
│   ├── client.ts            # Client hooks
│   ├── server.ts            # Server caller
│   └── routers/
│       ├── _app.ts
│       └── user.ts          # User procedures
└── middleware.ts            # Clerk route protection
```

## Clerk Components

```tsx
// Conditional rendering
<SignedIn>Only for authenticated users</SignedIn>
<SignedOut>Only for guests</SignedOut>

// Pre-built components
<SignIn />          // Full sign-in page
<SignUp />          // Full sign-up page
<UserButton />      // User avatar with dropdown

// Hooks
const { user, isLoaded } = useUser();  // Client
const user = await currentUser();       // Server
```

## Tutorial Steps

| Step | Description |
|------|-------------|
| 1 | Environment variables (Clerk keys) |
| 2 | Next.js + Tailwind + shadcn/ui |
| 3 | Install dependencies (@clerk/nextjs) |
| 4 | Drizzle schema (app tables only) |
| 5 | Clerk middleware |
| 6 | tRPC with Clerk auth context |
| 7 | User router with Clerk API |
| 8 | Providers (ClerkProvider) |
| 9 | Sign-in/sign-up pages |
| 10 | Home page with Clerk components |
| 11 | README documentation |

## Related Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [tRPC Documentation](https://trpc.io/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/docs)

## License

MIT
