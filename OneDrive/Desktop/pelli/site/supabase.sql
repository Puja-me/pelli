-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run
create table if not exists public.wishes (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 1 and 50),
  relation    text,
  message     text not null check (char_length(message) between 1 and 500),
  approved    boolean not null default true,
  created_at  timestamptz not null default now()
);
-- Only the server (service_role key) touches this table; the browser never does.
alter table public.wishes enable row level security;
-- To remove or hide a wish: Table editor > wishes > delete the row, or set approved = false.
