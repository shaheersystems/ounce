# AI Support - Authentication Setup Guide

This project uses **Better Auth** with **Prisma** adapter and **PostgreSQL** database for authentication.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud-hosted)
- npm or yarn package manager

## Setup Instructions

### 1. Install Dependencies

The dependencies are already installed, but if needed, run:

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory by copying `.env.example`:

```bash
# On Windows PowerShell
Copy-Item .env.example .env

# On macOS/Linux
cp .env.example .env
```

Update the `.env` file with your actual values:

```env
# Database - Replace with your PostgreSQL credentials
DATABASE_URL="postgresql://username:password@localhost:5432/ai-support?schema=public"

# Better Auth Secret - Generate a random secret
BETTER_AUTH_SECRET="your-secret-key-here"
BETTER_AUTH_URL="http://localhost:3000"

# Next.js Public Variables
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
```

#### Generate a Secret Key

You can generate a secure random secret using:

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Or using OpenSSL
openssl rand -base64 32
```

### 3. Set Up PostgreSQL Database

#### Option A: Local PostgreSQL

1. Install PostgreSQL on your system
2. Create a database:
   ```sql
   CREATE DATABASE "ai-support";
   ```
3. Update the `DATABASE_URL` in `.env` with your local credentials

#### Option B: Cloud PostgreSQL (Recommended)

Use a cloud provider like:
- **Neon** (https://neon.tech) - Free tier available
- **Supabase** (https://supabase.com) - Free tier available
- **Railway** (https://railway.app) - Free tier available
- **Vercel Postgres** (https://vercel.com/storage/postgres) - Hobby plan available

Get your connection string from the provider and update `DATABASE_URL` in `.env`.

### 4. Run Database Migration

After setting up your database, run the Prisma migration:

```bash
# Create and apply migration
npx prisma migrate dev --name init

# Or if the database already exists, push the schema
npx prisma db push
```

This will create all the necessary tables (User, Account, Session, Verification) in your database.

### 5. Generate Prisma Client

If not already generated, run:

```bash
npx prisma generate
```

### 6. Start the Development Server

```bash
npm run dev
```

Visit http://localhost:3000 to see your application!

## Project Structure

```
src/
├── app/
│   ├── api/auth/[...all]/route.ts  # Better Auth API routes
│   ├── auth/
│   │   ├── signin/page.tsx         # Sign-in page
│   │   └── signup/page.tsx         # Sign-up page
│   ├── dashboard/page.tsx          # Protected dashboard
│   └── page.tsx                    # Landing page
├── lib/
│   ├── auth.ts                     # Better Auth server config
│   └── auth-client.ts              # Better Auth client config
└── generated/
    └── prisma/                     # Generated Prisma client

prisma/
└── schema.prisma                   # Database schema
```

## Database Schema

The following tables are created by Better Auth:

- **User**: Stores user information (id, name, email, emailVerified, image)
- **Account**: Stores authentication accounts and passwords
- **Session**: Manages user sessions
- **Verification**: Handles email verification tokens

## Features

✓ Email and password authentication
✓ Session management
✓ Protected routes
✓ Type-safe database access with Prisma
✓ PostgreSQL database
✓ Modern UI with Tailwind CSS

## Usage

### Sign Up

1. Navigate to `/auth/signup`
2. Fill in your name, email, and password (minimum 8 characters)
3. Click "Sign Up"
4. You'll be redirected to the dashboard

### Sign In

1. Navigate to `/auth/signin`
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard

### Dashboard

The dashboard displays:
- User information
- Session status
- Sign-out functionality

## Troubleshooting

### Database Connection Error

- Verify your `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check network connectivity to your database

### Migration Errors

```bash
# Reset the database (WARNING: This will delete all data)
npx prisma migrate reset

# Or push schema without migration history
npx prisma db push --force-reset
```

### Authentication Not Working

- Ensure `BETTER_AUTH_SECRET` is set in `.env`
- Check that the API route is accessible at `/api/auth/*`
- Verify your browser allows cookies

## Additional Configuration

### Enable Email Verification

Update `src/lib/auth.ts`:

```typescript
export const auth = betterAuth({
  // ... other config
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true, // Enable email verification
    sendVerificationEmail: async ({ user, url, token }) => {
      // Implement your email sending logic here
      // Use services like Resend, SendGrid, or Nodemailer
    },
  },
});
```

### Add Social Providers

You can extend Better Auth with social providers:

```bash
# Install provider plugins if needed
npm install better-auth
```

Update `src/lib/auth.ts` to add providers like Google, GitHub, etc.

## Production Deployment

1. Update `BETTER_AUTH_URL` and `NEXT_PUBLIC_BETTER_AUTH_URL` to your production domain
2. Use a strong, unique `BETTER_AUTH_SECRET`
3. Ensure your production database is secure
4. Enable SSL/TLS for database connections
5. Consider enabling email verification for production

## Resources

- [Better Auth Documentation](https://better-auth.com)
- [Prisma Documentation](https://prisma.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)

## Support

If you encounter any issues, please check:
1. Environment variables are correctly set
2. Database is accessible
3. Prisma client is generated
4. All dependencies are installed

For more help, refer to the official Better Auth documentation.

