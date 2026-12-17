// Generates idempotent SQL that adds new principles, their goals and evidence ratings from docs/situations/principles-*.json.
// Usage: node scripts/principles-sql.mjs docs/situations/principles-batch3.json > out.sql
// Existing titles are skipped, never overwritten. Sync the examples afterwards with scripts/situations-sql.mjs --no-taxonomy <same file>.
import { readFileSync } from 'node:fs'

const s = JSON.parse(readFileSync('docs/situations/situations.json', 'utf8'))
const goalIds = new Set(s.goals.map((g) => g.id))
const ratings = ['established', 'mixed', 'limited', 'contested', 'rule-of-thumb']
const principles = process.argv.slice(2).flatMap((f) => JSON.parse(readFileSync(f, 'utf8')).principles)

const rows = principles.map((p) => {
  for (const g of p.goals) if (!goalIds.has(g)) throw new Error(`${p.slug}: unknown goal ${g}`)
  if (!ratings.includes(p.evidence.rating)) throw new Error(`${p.slug}: bad rating ${p.evidence.rating}`)
  return {
    type: p.type, title: p.title, one_liner: p.oneLiner, definition: p.definition,
    applies_when: p.appliesWhen, do_items: p.do, dont_items: p.dont, tags: p.tags,
    category: p.category, sources: p.sources, goals: p.goals,
    rating: p.evidence.rating, why: p.evidence.why,
  }
})
const json = JSON.stringify(rows)
if (json.includes('$j$')) throw new Error('content contains the dollar-quote tag')

console.log(`begin;
create temp table _p on commit drop as
  select * from json_to_recordset($j$${json}$j$) as x(type text, title text, one_liner text, definition text,
    applies_when jsonb, do_items jsonb, dont_items jsonb, tags jsonb, category text, sources jsonb, goals jsonb, rating text, why text);
insert into principles (type, title, one_liner, definition, applies_when, do_items, dont_items, tags, category, sources)
  select type, title, one_liner, definition, applies_when, do_items, dont_items, tags, category, sources from _p
  where not exists (select 1 from principles p where p.title = _p.title);
insert into principle_goals (principle_id, goal_id)
  select p.id, g.goal from _p join principles p on p.title = _p.title, jsonb_array_elements_text(_p.goals) as g(goal)
  on conflict do nothing;
insert into principle_evidence (principle_id, rating, why)
  select p.id, _p.rating, _p.why from _p join principles p on p.title = _p.title
  on conflict (principle_id) do update set rating = excluded.rating, why = excluded.why;
commit;`)
console.error(`${rows.length} principles`)
