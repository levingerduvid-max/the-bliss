-- The Bliss — clean slate. Safe to run even if nothing exists yet (uses IF EXISTS everywhere).
-- Run this BEFORE re-running schema.sql if you want to guarantee a fresh start.

drop policy if exists "public_read_media" on storage.objects;
drop policy if exists "admin_write_media" on storage.objects;
drop policy if exists "admin_update_media" on storage.objects;
drop policy if exists "admin_delete_media" on storage.objects;

delete from storage.buckets where id in ('event-flyers', 'gallery', 'podcast-thumbnails', 'avatars');

drop table if exists public.newsletter_subscribers cascade;
drop table if exists public.sponsors cascade;
drop table if exists public.staff cascade;
drop table if exists public.testimonials cascade;
drop table if exists public.services cascade;
drop table if exists public.gallery_items cascade;
drop table if exists public.podcast_episodes cascade;
drop table if exists public.past_winners cascade;
drop table if exists public.competition_registrations cascade;
drop table if exists public.competitions cascade;
drop table if exists public.event_registrations cascade;
drop table if exists public.events cascade;
drop table if exists public.profiles cascade;

drop function if exists public.bump_competition_registrations() cascade;
drop function if exists public.bump_event_registrations() cascade;
drop function if exists public.set_updated_at() cascade;
drop function if exists public.prevent_role_escalation() cascade;
drop function if exists public.is_owner() cascade;
drop function if exists public.is_admin() cascade;
drop function if exists public.handle_new_user() cascade;

drop trigger if exists on_auth_user_created on auth.users;
