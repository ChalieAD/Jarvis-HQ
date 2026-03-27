-- Task queue table for Jarvis HQ
-- Stores actions queued from the Brain Brief for Claude to execute on session start

create table if not exists task_queue (
  id           uuid primary key default gen_random_uuid(),
  task         text not null,
  source       text not null,
  status       text not null default 'pending',
  created_at   timestamptz not null default now(),
  executed_at  timestamptz
);

-- Index for fast pending queries (used on every session start)
create index if not exists task_queue_status_idx on task_queue (status, created_at desc);

-- RLS: allow anonymous inserts (publishable key) and reads
alter table task_queue enable row level security;

create policy "allow_insert" on task_queue
  for insert with check (true);

create policy "allow_read" on task_queue
  for select using (true);

create policy "allow_update" on task_queue
  for update using (true);
