-- The Bliss — database schema, roles, and row-level security
-- Run this once in the Supabase Dashboard: SQL Editor -> New query -> paste -> Run.

-- ============================================================
-- 1. PROFILES (admin users) + ROLES
-- ============================================================

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'editor' check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Auto-create a profile row whenever a new auth user is created
-- (default role is 'editor' -- the first user must be promoted to 'owner' manually, see bottom of this file)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', new.email), 'editor');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Helper functions used by RLS policies everywhere below
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('owner', 'editor')
  );
$$;

create or replace function public.is_owner()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'owner'
  );
$$;

-- Prevent editors from promoting themselves to owner
create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role <> old.role and not public.is_owner() then
    raise exception 'Only an owner can change roles';
  end if;
  return new;
end;
$$;

create trigger trg_prevent_role_escalation
  before update on public.profiles
  for each row execute procedure public.prevent_role_escalation();

create policy "profiles_select" on public.profiles
  for select using (auth.uid() = id or public.is_owner());

create policy "profiles_update" on public.profiles
  for update using (auth.uid() = id or public.is_owner())
  with check (auth.uid() = id or public.is_owner());

create policy "profiles_delete" on public.profiles
  for delete using (public.is_owner());

-- ============================================================
-- 2. EVENTS + EVENT REGISTRATIONS
-- ============================================================

create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  description text not null default '',
  event_date date not null,
  event_time text not null default '',
  location text not null default '',
  price text,
  spots_total integer not null default 0,
  registrations_count integer not null default 0,
  registration_url text,
  image_url text,
  featured boolean not null default false,
  sold_out boolean not null default false,
  gallery jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index events_date_idx on public.events (event_date);

create table public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  name text not null,
  email text not null,
  phone text,
  party_size integer not null default 1,
  notes text,
  paid boolean not null default false,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index event_registrations_event_id_idx on public.event_registrations (event_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_events_updated_at
  before update on public.events
  for each row execute procedure public.set_updated_at();

create or replace function public.bump_event_registrations()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.events set registrations_count = registrations_count + 1 where id = new.event_id;
    return new;
  else
    update public.events set registrations_count = greatest(registrations_count - 1, 0) where id = old.event_id;
    return old;
  end if;
end;
$$;

create trigger trg_event_registrations_insert
  after insert on public.event_registrations
  for each row execute procedure public.bump_event_registrations();

create trigger trg_event_registrations_delete
  after delete on public.event_registrations
  for each row execute procedure public.bump_event_registrations();

alter table public.events enable row level security;
alter table public.event_registrations enable row level security;

create policy "events_select_public" on public.events
  for select using (true);

create policy "events_write_admin" on public.events
  for all using (public.is_admin()) with check (public.is_admin());

create policy "event_registrations_insert_public" on public.event_registrations
  for insert with check (true);

create policy "event_registrations_select_admin" on public.event_registrations
  for select using (public.is_admin());

create policy "event_registrations_delete_admin" on public.event_registrations
  for delete using (public.is_admin());

-- ============================================================
-- 3. COMPETITIONS + COMPETITION REGISTRATIONS (signups)
-- ============================================================

create table public.competitions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  status text not null default 'upcoming' check (status in ('upcoming', 'open', 'past')),
  category text not null,
  competition_date date not null,
  location text not null default '',
  prize text,
  description text not null default '',
  image_url text,
  registrations_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.competition_registrations (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid not null references public.competitions (id) on delete cascade,
  team_name text,
  contact_name text not null,
  email text not null,
  phone text,
  members text,
  notes text,
  created_at timestamptz not null default now()
);

create index competition_registrations_competition_id_idx on public.competition_registrations (competition_id);

create table public.past_winners (
  id uuid primary key default gen_random_uuid(),
  event_label text not null,
  winner text not null,
  detail text,
  created_at timestamptz not null default now()
);

create trigger trg_competitions_updated_at
  before update on public.competitions
  for each row execute procedure public.set_updated_at();

create or replace function public.bump_competition_registrations()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.competitions set registrations_count = registrations_count + 1 where id = new.competition_id;
    return new;
  else
    update public.competitions set registrations_count = greatest(registrations_count - 1, 0) where id = old.competition_id;
    return old;
  end if;
end;
$$;

create trigger trg_competition_registrations_insert
  after insert on public.competition_registrations
  for each row execute procedure public.bump_competition_registrations();

create trigger trg_competition_registrations_delete
  after delete on public.competition_registrations
  for each row execute procedure public.bump_competition_registrations();

alter table public.competitions enable row level security;
alter table public.competition_registrations enable row level security;
alter table public.past_winners enable row level security;

create policy "competitions_select_public" on public.competitions
  for select using (true);

create policy "competitions_write_admin" on public.competitions
  for all using (public.is_admin()) with check (public.is_admin());

create policy "competition_registrations_insert_public" on public.competition_registrations
  for insert with check (true);

-- Only the owner can see or remove competition signups
create policy "competition_registrations_select_owner" on public.competition_registrations
  for select using (public.is_owner());

create policy "competition_registrations_delete_owner" on public.competition_registrations
  for delete using (public.is_owner());

create policy "past_winners_select_public" on public.past_winners
  for select using (true);

create policy "past_winners_write_admin" on public.past_winners
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 4. PODCAST EPISODES
-- ============================================================

create table public.podcast_episodes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  number integer not null,
  title text not null,
  description text not null default '',
  episode_date date not null,
  duration text,
  thumbnail_url text,
  video_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_podcast_episodes_updated_at
  before update on public.podcast_episodes
  for each row execute procedure public.set_updated_at();

alter table public.podcast_episodes enable row level security;

create policy "podcast_episodes_select_public" on public.podcast_episodes
  for select using (true);

create policy "podcast_episodes_write_admin" on public.podcast_episodes
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 5. GALLERY
-- ============================================================

create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  image_url text not null,
  caption text not null default '',
  created_at timestamptz not null default now()
);

alter table public.gallery_items enable row level security;

create policy "gallery_items_select_public" on public.gallery_items
  for select using (true);

create policy "gallery_items_write_admin" on public.gallery_items
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 6. SERVICES
-- ============================================================

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text,
  description text not null default '',
  icon_name text not null default 'Sparkles',
  color text not null default 'blue' check (color in ('blue', 'purple', 'orange', 'lime')),
  image_url text,
  offerings jsonb not null default '[]'::jsonb,
  cta_label text not null default 'Learn More',
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_services_updated_at
  before update on public.services
  for each row execute procedure public.set_updated_at();

alter table public.services enable row level security;

create policy "services_select_public" on public.services
  for select using (true);

create policy "services_write_admin" on public.services
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 7. TESTIMONIALS, STAFF, SPONSORS  (owner-only management)
-- ============================================================

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  quote text not null,
  avatar_url text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.staff (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  bio text,
  photo_url text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;
alter table public.staff enable row level security;
alter table public.sponsors enable row level security;

create policy "testimonials_select_public" on public.testimonials
  for select using (true);

create policy "testimonials_write_owner" on public.testimonials
  for all using (public.is_owner()) with check (public.is_owner());

create policy "staff_select_public" on public.staff
  for select using (true);

create policy "staff_write_owner" on public.staff
  for all using (public.is_owner()) with check (public.is_owner());

create policy "sponsors_select_public" on public.sponsors
  for select using (true);

create policy "sponsors_write_owner" on public.sponsors
  for all using (public.is_owner()) with check (public.is_owner());

-- ============================================================
-- 8. NEWSLETTER SUBSCRIBERS  (public can join, owner-only can view)
-- ============================================================

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;

create policy "newsletter_insert_public" on public.newsletter_subscribers
  for insert with check (true);

create policy "newsletter_select_owner" on public.newsletter_subscribers
  for select using (public.is_owner());

create policy "newsletter_delete_owner" on public.newsletter_subscribers
  for delete using (public.is_owner());

-- ============================================================
-- 9. STORAGE BUCKETS (flyers, gallery photos, thumbnails, avatars)
-- ============================================================

insert into storage.buckets (id, name, public)
values
  ('event-flyers', 'event-flyers', true),
  ('gallery', 'gallery', true),
  ('podcast-thumbnails', 'podcast-thumbnails', true),
  ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "public_read_media" on storage.objects
  for select using (bucket_id in ('event-flyers', 'gallery', 'podcast-thumbnails', 'avatars'));

create policy "admin_write_media" on storage.objects
  for insert with check (
    bucket_id in ('event-flyers', 'gallery', 'podcast-thumbnails', 'avatars') and public.is_admin()
  );

create policy "admin_update_media" on storage.objects
  for update using (
    bucket_id in ('event-flyers', 'gallery', 'podcast-thumbnails', 'avatars') and public.is_admin()
  );

create policy "admin_delete_media" on storage.objects
  for delete using (
    bucket_id in ('event-flyers', 'gallery', 'podcast-thumbnails', 'avatars') and public.is_admin()
  );

-- ============================================================
-- DONE. One manual step remains:
--
-- 1. Go to the site's /admin/login page and try to log in once with the
--    email/password you want to use as the Owner account -- this fails
--    (no account exists yet), so instead:
-- 2. In the Supabase Dashboard, go to Authentication -> Users -> Add User,
--    create yourself with an email + password.
-- 3. Back here in the SQL Editor, run:
--      update public.profiles set role = 'owner' where email = 'you@example.com';
-- 4. Now log in at /admin/login with that email/password -- you're the Owner.
-- ============================================================
