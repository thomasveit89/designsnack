// Generates SQL that saves evidence ratings and text corrections from docs/situations/evidence-*.json.
// Usage: node scripts/evidence-sql.mjs docs/situations/evidence-batch1.json > out.sql
// Each change must match exactly one current text (compared by md5), otherwise nothing is saved.
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const titles = Object.fromEntries(JSON.parse(readFileSync('docs/law-images/manifest.json', 'utf8')).map((e) => [e.slug, e.title]))
const ratings = ['established', 'mixed', 'limited', 'contested', 'rule-of-thumb']
const fields = ['oneLiner', 'definition', 'do', 'dont', 'example', 'exampleSource', 'source']
const md5 = (s) => createHash('md5').update(s).digest('hex')

const rows = process.argv.slice(2).flatMap((f) => JSON.parse(readFileSync(f, 'utf8')).principles).map((p) => {
  if (!titles[p.slug]) throw new Error(`unknown slug ${p.slug}`)
  if (!ratings.includes(p.rating)) throw new Error(`${p.slug}: bad rating`)
  for (const [f] of p.changes) if (!fields.includes(f)) throw new Error(`${p.slug}: bad field ${f}`)
  return { t: titles[p.slug], r: p.rating, w: p.why, c: p.changes.map(([f, now, next]) => [f, md5(now), next]) }
})
const json = JSON.stringify(rows)
if (json.includes('$j$') || json.includes('$do$')) throw new Error('content contains a dollar-quote tag')

console.log(`do $do$
declare r jsonb; c jsonb; pid uuid; n int; f text; h text; v text;
begin
  for r in select * from jsonb_array_elements($j$${json}$j$::jsonb) loop
    select id into strict pid from principles where title = r->>'t';
    insert into principle_evidence (principle_id, rating, why) values (pid, r->>'r', r->>'w')
      on conflict (principle_id) do update set rating = excluded.rating, why = excluded.why;
    for c in select * from jsonb_array_elements(r->'c') loop
      f := c->>0; h := c->>1; v := c->>2;
      if f = 'oneLiner' then update principles set one_liner = v where id = pid and md5(one_liner) = h;
      elsif f = 'definition' then update principles set definition = v where id = pid and md5(definition) = h;
      elsif f = 'do' then update principles set do_items = (select jsonb_agg(case when md5(x) = h then v else x end order by o) from jsonb_array_elements_text(do_items) with ordinality as a(x, o))
        where id = pid and (select count(*) from jsonb_array_elements_text(do_items) as a(x) where md5(x) = h) = 1;
      elsif f = 'dont' then update principles set dont_items = (select jsonb_agg(case when md5(x) = h then v else x end order by o) from jsonb_array_elements_text(dont_items) with ordinality as a(x, o))
        where id = pid and (select count(*) from jsonb_array_elements_text(dont_items) as a(x) where md5(x) = h) = 1;
      elsif f = 'source' then update principles set sources = (select jsonb_agg(case when md5(x) = h then v else x end order by o) from jsonb_array_elements_text(sources) with ordinality as a(x, o))
        where id = pid and (select count(*) from jsonb_array_elements_text(sources) as a(x) where md5(x) = h) = 1;
      elsif f = 'example' then update principle_examples set guidance = v where principle_id = pid and md5(guidance) = h;
      elsif f = 'exampleSource' then update principle_examples set source = v where principle_id = pid and md5(source) = h;
      end if;
      get diagnostics n = row_count;
      if n <> 1 then raise exception '%: % matched % rows', r->>'t', f, n; end if;
    end loop;
  end loop;
end $do$;`)
console.error(`${rows.length} ratings, ${rows.flatMap((r) => r.c).length} changes`)
