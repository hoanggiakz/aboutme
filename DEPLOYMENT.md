# Deployment Checklist

This project is ready for free-tier deployment on Vercel, Neon or Supabase, and Cloudinary.

## 1. Required Accounts

- GitHub: `git@github.com:hoanggiakz/aboutme.git`
- Vercel Hobby: import the GitHub repository
- Neon Free or Supabase Free: PostgreSQL database
- Cloudinary Free: image and PDF upload storage

## 2. Environment Variables

Add these variables in Vercel Project Settings and in local `.env` when running migration or seed commands.

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
AUTH_SECRET="replace-with-a-strong-random-secret"
NEXT_PUBLIC_SITE_URL="https://your-vercel-domain.vercel.app"

CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

SEED_ADMIN_EMAIL="hoanggiakz@gmail.com"
SEED_ADMIN_PASSWORD="replace-with-a-strong-admin-password"
```

Generate a strong `AUTH_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Use a different strong value for `SEED_ADMIN_PASSWORD`. Do not commit real secrets to GitHub.

## 3. Production Database Setup

After the production `DATABASE_URL` is available:

```bash
npm run prisma:deploy
npm run prisma:seed
```

The seed creates the initial CMS admin account from:

- `SEED_ADMIN_EMAIL`
- `SEED_ADMIN_PASSWORD`

The CMS login page is:

```text
/admin/login
```

## 4. Vercel Build

Vercel can use the default build command:

```bash
npm run build
```

The app uses:

- ISR/static rendering for public pages
- Dynamic rendering for admin pages
- Cloudinary for file uploads
- PostgreSQL through Prisma

## 5. Post-deploy Checks

- Open the public homepage.
- Visit `/admin/login`.
- Log in with the seeded admin account.
- Update Hero/About content.
- Upload one image to Cloudinary.
- Upload one resume PDF.
- Confirm draft content does not appear publicly.
