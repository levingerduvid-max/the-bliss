-- Allows events and competitions to be published without a date ("Coming Soon").
-- Run this once in the Supabase SQL Editor.

alter table public.events alter column event_date drop not null;
alter table public.competitions alter column competition_date drop not null;
