# Mr Chats Premium Landing Page

A production-ready mobile app landing page built with:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion

It includes:

- Premium SaaS-style responsive landing page
- Glassmorphism UI and gradient backgrounds
- Dark and light mode toggle
- 25 app showcase screens
- Dynamic blog index and blog detail pages
- Waitlist submission system with validation and basic anti-spam protection
- Protected admin panel at `/myrifat`
- First-run installer for admin setup
- Supabase-backed CMS storage with Supabase Storage image uploads

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Admin setup

On first visit to:

```bash
/myrifat
```

you will see the installer.

Use it to create:

- Admin email
- Admin password

This initializes the Supabase-backed CMS and signs you into the dashboard.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Create a Supabase project.
4. Run `supabase/schema.sql` in the Supabase SQL editor.
5. Add these Vercel environment variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SUPABASE_UPLOADS_BUCKET=uploads
```

6. Deploy with the default Next.js settings.
7. After the first deploy, open `/myrifat` and complete the installer.

## Storage

Content is stored in Supabase tables:

- `site_content` for landing page copy, theme, screenshots, and footer
- `blogs` for blog posts
- `waitlist` for waitlist submissions
- `admin_config` for installer/admin account state
- `admin_sessions` for admin sessions

Uploaded files are stored in the public Supabase Storage bucket configured by `NEXT_PUBLIC_SUPABASE_UPLOADS_BUCKET`.

## Security notes

- Admin access is protected with hashed passwords and HTTP-only cookies
- Waitlist and auth endpoints include basic rate limiting
- Forms are validated with Zod
- Waitlist includes a honeypot field for simple bot resistance

## Main routes

- `/` landing page
- `/blog` blog index
- `/blog/[slug]` blog details
- `/myrifat` admin login, installer, and dashboard

## Verification completed

- `npm run typecheck`
- `npm run build` with Supabase env vars configured
