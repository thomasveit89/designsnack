-- Applied 2026-12-17 as migration `principle_evidence`. Content: scripts/principles-sql.mjs
-- How well each principle is backed by research. Additive: `principles` stays untouched for the iOS app.
create table if not exists principle_evidence (
  principle_id uuid primary key references principles(id) on delete cascade,
  rating       text not null check (rating in ('established', 'mixed', 'contested', 'rule-of-thumb')),
  why          text not null
);

-- Public read access, like `principles`. Writes need the service role.
alter table principle_evidence enable row level security;
create policy "public read" on principle_evidence for select to anon, authenticated using (true);
