// Generates idempotent SQL that syncs situations, goals and examples from docs/situations/*.json.
// Usage: node scripts/situations-sql.mjs [examples-file ...] > out.sql
import { readFileSync } from 'node:fs'

const q = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`)
const s = JSON.parse(readFileSync('docs/situations/situations.json', 'utf8'))
const titles = Object.fromEntries(
  JSON.parse(readFileSync('docs/law-images/manifest.json', 'utf8')).map((e) => [e.slug, e.title]),
)
const out = ['begin;']

const upsert = (table, cols, rows) => {
  if (!rows.length) return
  out.push(`insert into ${table} (${cols.join(', ')}) values\n` +
    rows.map((r) => `  (${r.map(q).join(', ')})`).join(',\n') +
    `\non conflict (id) do update set ${cols.filter((c) => c !== 'id').map((c) => `${c} = excluded.${c}`).join(', ')};`)
}
upsert('situation_groups', ['id', 'label', 'sort'], s.groups.map((g, i) => [g.id, g.label, i]))
upsert('situations', ['id', 'group_id', 'label', 'description', 'sort'], s.situations.map((x, i) => [x.id, x.group, x.label, x.description, i]))
upsert('goals', ['id', 'label', 'description', 'sort'], s.goals.map((g, i) => [g.id, g.label, g.description, i]))

for (const file of process.argv.slice(2)) {
  const d = JSON.parse(readFileSync(file, 'utf8'))
  for (const p of d.principles) {
    const title = titles[p.slug]
    if (!title) throw new Error(`unknown slug ${p.slug}`)
    const pid = `(select id from principles where title = ${q(title)})`
    // Replace this principle's examples wholesale so the JSON stays the source of truth.
    out.push(`delete from principle_examples where principle_id = ${pid};`)
    p.examples.forEach((e, i) => {
      out.push(`insert into principle_examples (principle_id, situation_id, scenario, guidance, basis, source, sort) values (${pid}, ${q(e.situation)}, ${q(e.scenario)}, ${q(e.guidance)}, ${q(e.basis)}, ${q(e.source)}, ${i});`)
    })
    if (p.goals) {
      out.push(`delete from principle_goals where principle_id = ${pid};`)
      for (const g of p.goals) out.push(`insert into principle_goals (principle_id, goal_id) values (${pid}, ${q(g)});`)
    }
  }
}
out.push('commit;')
console.log(out.join('\n'))
