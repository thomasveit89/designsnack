-- Situations, goals and examples for the Laws & Patterns library.
-- Additive only: the existing `principles` table and its columns stay untouched,
-- so the iOS app keeps working until it moves to the new data.
-- Applied 2026-12-16 as migration `laws_situations_goals_examples`.
-- Content is synced with: node scripts/situations-sql.mjs docs/situations/<examples>.json

create table if not exists situation_groups (
  id    text primary key,
  label text not null,
  sort  int  not null default 0
);

create table if not exists situations (
  id          text primary key,
  group_id    text not null references situation_groups(id),
  label       text not null,
  description text,
  sort        int  not null default 0
);

create table if not exists goals (
  id          text primary key,
  label       text not null,
  description text,
  sort        int  not null default 0
);

create table if not exists principle_examples (
  id           uuid primary key default gen_random_uuid(),
  principle_id uuid not null references principles(id) on delete cascade,
  situation_id text not null references situations(id),
  scenario     text not null,
  guidance     text not null,
  basis        text not null check (basis in ('research', 'practice')),
  source       text,
  sort         int  not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists principle_examples_principle_idx on principle_examples(principle_id);
create index if not exists principle_examples_situation_idx on principle_examples(situation_id);

create table if not exists principle_goals (
  principle_id uuid not null references principles(id) on delete cascade,
  goal_id      text not null references goals(id),
  primary key (principle_id, goal_id)
);
create index if not exists principle_goals_goal_idx on principle_goals(goal_id);

-- Public read access, like `principles`. Writes need the service role.
alter table situation_groups   enable row level security;
alter table situations         enable row level security;
alter table goals              enable row level security;
alter table principle_examples enable row level security;
alter table principle_goals    enable row level security;

create policy "public read" on situation_groups   for select to anon, authenticated using (true);
create policy "public read" on situations         for select to anon, authenticated using (true);
create policy "public read" on goals              for select to anon, authenticated using (true);
create policy "public read" on principle_examples for select to anon, authenticated using (true);
create policy "public read" on principle_goals    for select to anon, authenticated using (true);
