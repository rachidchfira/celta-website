# CELTA Prep Morocco

A comprehensive CELTA preparation course platform with LMS functionality, built with Next.js 16.

## Features

- **Landing Page**: Professional landing page with course information
- **Course Platform**: Full LMS with video lessons and progress tracking
- **Admin Panel**: Manage enrollments and student progress
- **Booklet Downloads**: Secure PDF downloads via Supabase Storage
- **Mobile Responsive**: Fully responsive design for all devices

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Database**: PostgreSQL (Vercel Postgres)
- **ORM**: Prisma
- **Auth**: NextAuth.js
- **Storage**: Supabase Storage

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```env
# Database (Vercel Postgres)
DATABASE_URL="postgres://..."
DIRECT_DATABASE_URL="postgres://..."

# NextAuth
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://your-domain.vercel.app"

# Admin Password
ADMIN_PASSWORD="your-secure-password"

# WhatsApp
WHATSAPP_NUMBER="84703027485"

# Supabase Storage
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

## Local Development

```bash
# Install dependencies
bun install

# Setup database
bun run db:push

# Run development server
bun run dev
```

## Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### 2. Create Vercel Project

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Configure environment variables in Vercel dashboard

### 3. Add Vercel Postgres

1. In Vercel dashboard, go to Storage
2. Create a Postgres database
3. Copy the database URLs to environment variables

### 4. Deploy

Vercel will automatically deploy when you push to main branch.

## Project Structure

```
├── prisma/
│   └── schema.prisma      # Database schema
├── src/
│   ├── app/
│   │   ├── admin/         # Admin panel
│   │   ├── api/           # API routes
│   │   ├── course/        # Course platform
│   │   └── page.tsx       # Landing page
│   ├── components/        # React components
│   └── lib/               # Utilities
├── public/                # Static assets
└── .env.example           # Environment template
```

## Admin Panel

Access the admin panel at `/admin` with the password set in `ADMIN_PASSWORD`.

## License

Private - All rights reserved
