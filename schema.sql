-- Run in the Supabase SQL editor. Each user can access only their own workspace.
create table if not exists public.workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.workspaces enable row level security;
create policy "own workspace read" on public.workspaces for select to authenticated using (auth.uid() = user_id);
create policy "own workspace insert" on public.workspaces for insert to authenticated with check (auth.uid() = user_id);
create policy "own workspace update" on public.workspaces for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own workspace delete" on public.workspaces for delete to authenticated using (auth.uid() = user_id);
