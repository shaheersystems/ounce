# 🚀 Quick Start Guide

## What's Been Set Up

✅ Better Auth with Prisma adapter installed
✅ PostgreSQL database schema configured
✅ Authentication pages created (Sign Up, Sign In)
✅ Protected dashboard page
✅ API routes for authentication
✅ Modern UI with Tailwind CSS

## Next Steps (Required)

### 1. Create Your `.env` File

**IMPORTANT:** You need to manually create a `.env` file in the root directory.

```bash
# Copy the example file
cp .env.example .env
```

Then edit `.env` and add your actual values:

```env
# Replace with your PostgreSQL connection string
DATABASE_URL="postgresql://username:password@localhost:5432/ai-support?schema=public"

# Generate a random secret (see below)
BETTER_AUTH_SECRET="your-generated-secret-here"
BETTER_AUTH_URL="http://localhost:3000"

NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
```

#### Generate a Secret Key:

```bash
# Option 1: Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Option 2: Using OpenSSL (if available)
openssl rand -base64 32
```

### 2. Set Up PostgreSQL Database

Choose one option:

**Option A: Use a Free Cloud Database (Recommended)**

- [Neon](https://neon.tech) - Free tier, instant setup
- [Supabase](https://supabase.com) - Free tier, includes more features
- [Railway](https://railway.app) - Free tier

After creating your database, copy the connection string to `DATABASE_URL` in `.env`.

**Option B: Use Local PostgreSQL**

1. Install PostgreSQL
2. Create a database: `CREATE DATABASE "ai-support";`
3. Update `DATABASE_URL` with your local credentials

### 3. Run Database Migration

```bash
# This creates all the necessary tables
npx prisma migrate dev --name init

# Alternative (if the above fails)
npx prisma db push
```

### 4. Start the App

```bash
npm run dev
```

### 5. Test It Out! 🎉

1. Open http://localhost:3000
2. Click "Get Started" to sign up
3. Fill in your details and create an account
4. You'll be redirected to the dashboard
5. Try signing out and signing back in

## File Structure Overview

```
📁 Project Root
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📁 api/auth/[...all]/ ← Auth API endpoints
│   │   ├── 📁 auth/
│   │   │   ├── 📄 signin/page.tsx ← Sign in page
│   │   │   └── 📄 signup/page.tsx ← Sign up page
│   │   ├── 📄 dashboard/page.tsx ← Protected page
│   │   └── 📄 page.tsx ← Landing page
│   ├── 📁 lib/
│   │   ├── 📄 auth.ts ← Server config
│   │   └── 📄 auth-client.ts ← Client config
│   └── 📁 generated/prisma/ ← Generated code
├── 📁 prisma/
│   └── 📄 schema.prisma ← Database schema
├── 📄 .env ← YOU NEED TO CREATE THIS
└── 📄 .env.example ← Template
```

## Troubleshooting

### "Environment variable not found: DATABASE_URL"
➡️ You haven't created the `.env` file. See Step 1 above.

### "Can't reach database server"
➡️ Check your `DATABASE_URL` is correct and the database is running.

### "Prisma schema failed to parse"
➡️ Run `npx prisma generate` to regenerate the client.

### Authentication not working
➡️ Make sure `BETTER_AUTH_SECRET` is set in your `.env` file.

## What You Can Do Now

### 1. Customize the UI
- Edit `src/app/page.tsx` for the landing page
- Modify `src/app/auth/signup/page.tsx` and `signin/page.tsx`
- Update `src/app/dashboard/page.tsx` for the dashboard

### 2. Add Email Verification
Edit `src/lib/auth.ts`:

```typescript
emailAndPassword: {
  enabled: true,
  requireEmailVerification: true,
  sendVerificationEmail: async ({ user, url, token }) => {
    // Add your email sending logic
    // Use services like Resend, SendGrid, etc.
  },
}
```

### 3. Add Social Providers
Better Auth supports Google, GitHub, and more. Check the [Better Auth documentation](https://better-auth.com/docs/plugins/social-providers).

### 4. Explore the Database
```bash
npx prisma studio
```
This opens a visual database editor at http://localhost:5555

## Need More Help?

- 📖 Read the detailed [SETUP.md](./SETUP.md)
- 📚 Check [Better Auth docs](https://better-auth.com)
- 📚 Check [Prisma docs](https://prisma.io/docs)
- 📚 Check [Next.js docs](https://nextjs.org/docs)

## Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start               # Start production server

# Database
npx prisma studio       # Open database GUI
npx prisma migrate dev  # Create new migration
npx prisma db push      # Push schema without migration
npx prisma generate     # Generate Prisma client

# Other
npm run lint            # Run linter
```

---

**Happy coding! 🎉**

