-- Adds payment tracking to event signups.
-- Run this once in the Supabase SQL Editor (safe to run even if columns already exist).

alter table public.event_registrations
  add column if not exists paid boolean not null default false;

alter table public.event_registrations
  add column if not exists paid_at timestamptz;
