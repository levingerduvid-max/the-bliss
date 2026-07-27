# The Bliss — Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Supabase (Postgres, Auth,
Storage). The public site and the admin dashboard are both live and backed by a real database.

## Setup

```bash
npm install
```

Create `.env.local` (if it doesn't already exist) with your Supabase project's credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
```

The first two come from Project Settings → Data API. `SUPABASE_SECRET_KEY` (the "secret" /
service_role key from the same page) is required for the admin team-invite feature — the site
still runs without it, but inviting staff logins will fail until it's set.

### Database setup (one time)

1. Open the Supabase Dashboard → SQL Editor.
2. Paste and run [`supabase/schema.sql`](supabase/schema.sql) — creates every table, role, and
   row-level security policy.
3. Paste and run [`supabase/seed.sql`](supabase/seed.sql) — populates events, competitions,
   podcast episodes, gallery photos, services, testimonials, and sponsors with launch content.
4. Go to Authentication → Users → **Add User**, create your own login (email + password).
5. Back in the SQL Editor, run:
   ```sql
   update public.profiles set role = 'owner' where email = 'you@example.com';
   ```
6. Run the app and log in at `/admin/login` — you're now the Owner.

```bash
npm run dev
```

Then open http://localhost:3000 (public site) or http://localhost:3000/admin/login (dashboard).

## Structure

- `src/app/(site)/` — all public routes (Home, About, Services, Events, Competitions, Podcast,
  Gallery, Contact), wrapped in their own layout (Navbar + Footer).
- `src/app/admin/` — the dashboard. `/admin/login` is unprotected; everything under
  `/admin/(dashboard)` requires a logged-in session and renders the sidebar nav.
- `src/components/admin/` — shared admin UI (image uploader, delete-confirm button, form fields,
  owner-only gate).
- `src/lib/supabase/` — Supabase client helpers (browser, server, middleware, service-role admin
  client) and hand-written DB row types.
- `src/lib/mappers.ts` — converts Supabase rows into the shape the (already-built) public UI
  components expect, so none of the presentational components had to change.
- `src/data/` — now just type definitions the public UI still imports (`EventItem`, `Service`,
  etc.) plus the original mock arrays, which are no longer read by any page but are what
  `supabase/seed.sql` was generated from.
- `supabase/schema.sql` — full schema, roles, RLS policies, storage buckets.
- `supabase/seed.sql` — launch content matching the original design.

## Roles

- **Owner** — full access, including event/competition signups, staff, sponsors, testimonials,
  newsletter subscribers, and inviting/removing other admins.
- **Editor** — can manage events, competitions (content only, not signups), podcast episodes,
  gallery, and services. Cannot see signups or touch staff/sponsors/testimonials/newsletter.

Enforced at two layers: Postgres row-level security (so it holds even if someone bypasses the UI)
and page-level checks in the admin dashboard.

## What's real vs. still a placeholder

- Event and competition registration forms write to the database — signups show up in
  `/admin/events/:id/registrations` and `/admin/competitions/:id/registrations` (Owner only).
- Newsletter signup writes to `newsletter_subscribers` (Owner can view + export CSV).
- Image uploads (event flyers, gallery, podcast thumbnails, avatars/logos) go to Supabase Storage.
- The **contact form** is still UI-only — submissions aren't saved anywhere yet.
- The Google Map embed uses a generic Albuquerque query, not a pinned address.
- Phone/email/address are still placeholders — update them in `src/components/Footer.tsx` and
  `src/app/(site)/contact/page.tsx`.
- Podcast YouTube auto-sync is still manual upload only (as originally scoped).
