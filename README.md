# Apple-Inspired Portfolio CMS

A single Next.js 15 full-stack portfolio app with a small owner-facing CMS. It is designed for Vercel Hobby, Neon or Supabase Postgres, and Cloudinary Free.

## Stack

- Next.js 15 App Router, TypeScript, TailwindCSS
- Shadcn-style UI primitives
- Prisma ORM with PostgreSQL
- Custom JWT cookie auth
- React Hook Form, Zod, TipTap, dnd-kit
- Framer Motion, GSAP, Lenis
- Cloudinary uploads for images and resume PDFs

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL`, `AUTH_SECRET`, and Cloudinary credentials in `.env`.

4. Run the database migration:

```bash
npm run prisma:migrate
```

5. Seed demo content and the admin user:

```bash
npm run prisma:seed
```

Default seed login uses `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` from `.env`. The example email is `hoanggiakz@gmail.com`; set a strong private password before seeding a real database.

6. Start the dev server:

```bash
npm run dev
```

Open `http://localhost:3000` for the public portfolio and `http://localhost:3000/admin/login` for the CMS.

## CMS Features

- Edit hero, about, projects, skills, timeline, resume, and SEO
- Draft and Published status
- Published-only public rendering
- Drag-and-drop ordering for projects, skills, and timeline items
- Cloudinary image uploads and resume PDF uploads
- TipTap rich text editing for the About section

## Deployment

1. Create a Vercel project from this repository.
2. Create a Neon Free or Supabase Free PostgreSQL database.
3. Create a Cloudinary Free account.
4. Add all `.env.example` variables in Vercel Project Settings.
5. Run migrations against production:

```bash
npx prisma migrate deploy
```

6. Seed production once if needed:

```bash
npx tsx prisma/seed.ts
```

The app deploys as one Next.js application. Public pages use ISR/cache revalidation and admin pages are dynamic.

See `DEPLOYMENT.md` for the full deployment checklist and production environment variable list.

## Useful Commands

```bash
npm run lint
npm run build
npm run prisma:validate
npm run prisma:generate
```
