# AI Support - Authentication System

A modern authentication system built with **Better Auth**, **Prisma**, and **PostgreSQL** for Next.js 15.

## 🚀 Quick Start

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your environment:**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   ```

3. **Configure your database:**
   - Update the `DATABASE_URL` in `.env` with your PostgreSQL credentials
   - Generate a secure secret for `BETTER_AUTH_SECRET`

4. **Run database migration:**
   ```bash
   npx prisma migrate dev --name init
   # or
   npx prisma db push
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## 📚 Documentation

For detailed setup instructions, see [SETUP.md](./SETUP.md)

## ✨ Features

- 🔐 **Email & Password Authentication** - Secure user authentication
- 🗄️ **PostgreSQL Database** - Production-ready database
- 🔒 **Session Management** - Secure session handling
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 🛡️ **Type-Safe** - Full TypeScript support with Prisma
- ⚡ **Better Auth** - Framework-agnostic authentication

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Authentication:** Better Auth
- **Database:** PostgreSQL with Prisma ORM
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## 📁 Project Structure

```
ai-support/
├── src/
│   ├── app/
│   │   ├── api/auth/[...all]/     # Auth API routes
│   │   ├── auth/                  # Auth pages (signin, signup)
│   │   ├── dashboard/             # Protected dashboard
│   │   └── page.tsx               # Landing page
│   ├── lib/
│   │   ├── auth.ts                # Server-side auth config
│   │   └── auth-client.ts         # Client-side auth config
│   └── generated/prisma/          # Generated Prisma client
├── prisma/
│   └── schema.prisma              # Database schema
├── .env.example                   # Environment variables template
└── SETUP.md                       # Detailed setup guide
```

## 🔑 Environment Variables

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/ai-support?schema=public"

# Better Auth
BETTER_AUTH_SECRET="your-secret-key"
BETTER_AUTH_URL="http://localhost:3000"

# Next.js Public
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
```

## 📖 Usage

### Authentication Flow

1. **Sign Up**: Navigate to `/auth/signup` to create a new account
2. **Sign In**: Go to `/auth/signin` to log into your account
3. **Dashboard**: Access `/dashboard` to view your protected content
4. **Sign Out**: Click the sign-out button in the dashboard

### Protected Routes

The dashboard page (`/dashboard`) is protected and requires authentication. If a user is not authenticated, they will be redirected to the sign-in page.

## 🗃️ Database Schema

The system uses four main tables:

- **User**: User profiles and information
- **Account**: Authentication credentials and provider data
- **Session**: Active user sessions
- **Verification**: Email verification tokens

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma migrate dev` - Create and apply migrations
- `npx prisma generate` - Generate Prisma client

## 🚀 Deployment

### Prerequisites

1. Set up a production PostgreSQL database
2. Configure environment variables in your hosting platform
3. Build the application

### Recommended Platforms

- **Vercel** (Recommended for Next.js)
- **Railway**
- **Render**
- **Netlify**

### Environment Variables for Production

Make sure to update:
- `DATABASE_URL` - Production database connection string
- `BETTER_AUTH_SECRET` - Strong, unique secret
- `BETTER_AUTH_URL` - Your production domain
- `NEXT_PUBLIC_BETTER_AUTH_URL` - Your production domain

## 🔐 Security Best Practices

- ✅ Use strong, unique secrets in production
- ✅ Enable SSL/TLS for database connections
- ✅ Regularly update dependencies
- ✅ Enable email verification for production
- ✅ Implement rate limiting on auth endpoints
- ✅ Use environment variables for sensitive data

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Database Connection Issues

- Verify your `DATABASE_URL` format
- Ensure PostgreSQL is running
- Check firewall/network settings

### Authentication Errors

- Confirm `BETTER_AUTH_SECRET` is set
- Verify API routes are accessible
- Check browser console for errors

For more detailed troubleshooting, see [SETUP.md](./SETUP.md)

## 📚 Resources

- [Better Auth Documentation](https://better-auth.com)
- [Prisma Documentation](https://prisma.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## ⭐ Show Your Support

If you find this project helpful, please give it a star!

---

Built with ❤️ using Better Auth, Prisma, and Next.js
