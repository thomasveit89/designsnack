// Generates idempotent SQL that syncs situations, goals and examples from docs/situations/*.json.
// Usage: node scripts/situations-sql.mjs [--no-taxonomy] [examples-file ...] > out.sql
// Each listed principle's examples are replaced wholesale, so the JSON stays the source of truth.
import { readFileSync } from 'node:fs'

const args = process.argv.slice(2)
const taxonomy = !args.includes('--no-taxonomy')
const files = args.filter((a) => !a.startsWith('--'))

const q = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`)
const s = JSON.parse(readFileSync('docs/situations/situations.json', 'utf8'))
const situationIds = new Set(s.situations.map((x) => x.id))
const titles = Object.fromEntries(
  JSON.parse(readFileSync('docs/law-images/manifest.json', 'utf8')).map((e) => [e.slug, e.title]),
)
const out = ['begin;']

const upsert = (table, cols, rows) => {
  out.push(`insert into ${table} (${cols.join(', ')}) values\n` +
    rows.map((r) => `  (${r.map(q).join(', ')})`).join(',\n') +
    `\non conflict (id) do update set ${cols.filter((c) => c !== 'id').map((c) => `${c} = excluded.${c}`).join(', ')};`)
}
if (taxonomy) {
  upsert('situation_groups', ['id', 'label', 'sort'], s.groups.map((g, i) => [g.id, g.label, i]))
  upsert('situations', ['id', 'group_id', 'label', 'description', 'sort'], s.situations.map((x, i) => [x.id, x.group, x.label, x.description, i]))
  upsert('goals', ['id', 'label', 'description', 'sort'], s.goals.map((g, i) => [g.id, g.label, g.description, i]))
}

const rows = []
for (const file of files) {
  for (const p of JSON.parse(readFileSync(file, 'utf8')).principles) {
    const title = titles[p.slug]
    if (!title) throw new Error(`unknown slug ${p.slug}`)
    p.examples.forEach((e, i) => {
      if (!situationIds.has(e.situation)) throw new Error(`${p.slug}: unknown situation ${e.situation}`)
      if (!['research', 'practice'].includes(e.basis)) throw new Error(`${p.slug}: bad basis ${e.basis}`)
      rows.push({ t: title, si: e.situation, sc: e.scenario, g: e.guidance, b: e.basis, so: e.source ?? null, o: i })
    })
  }
}
if (rows.length) {
  const json = JSON.stringify(rows)
  if (json.includes('$j$')) throw new Error('content contains the dollar-quote tag')
  out.push(`create temp table _ex on commit drop as
  select p.id as principle_id, x.si, x.sc, x.g, x.b, x.so, x.o
  from json_to_recordset($j$${json}$j$) as x(t text, si text, sc text, g text, b text, so text, o int)
  join principles p on p.title = x.t;
delete from principle_examples where principle_id in (select principle_id from _ex);
insert into principle_examples (principle_id, situation_id, scenario, guidance, basis, source, sort)
  select principle_id, si, sc, g, b, so, o from _ex;`)
}
out.push('commit;')
console.log(out.join('\n'))
console.error(`${rows.length} examples`)
