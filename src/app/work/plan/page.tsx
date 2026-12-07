import type { Metadata } from 'next'
import { getCaseStudy } from '@/data/work'
import { CaseStudyLayout } from '@/components/work/CaseStudyLayout'
import { CaseStudyBody, Intro, Chapter, Closing } from '@/components/work/CaseStudyBody'

const description =
  'Shift planning for Swiss nursing homes, with an auto-planner that knows Swiss labour law. Designed, built, and running in a pilot.'

export const metadata: Metadata = {
  title: 'Plan — DESIGNSNACK',
  description,
  openGraph: {
    title: 'Plan — DESIGNSNACK',
    description,
    url: 'https://designsnack.ch/work/plan',
  },
}

export default function PlanPage() {
  const project = getCaseStudy('plan')!
  const nextProject = getCaseStudy(project.nextSlug) ?? null

  return (
    <CaseStudyLayout
      title={project.title}
      oneLiner={project.oneLiner}
      meta={project.meta}
      heroImage={project.heroImage}
      tools={project.tools}
      url={project.url}
      urlLabel={project.urlLabel}
      nextProject={nextProject}
    >
      <CaseStudyBody>
        <Intro>
          A month of shifts in a Swiss nursing home is a puzzle with dozens of people, two houses,
          a dozen shift types and a long list of rules: staffing targets per station, qualification
          levels, rest times, weekends, holidays, the Arbeitsgesetz. Most of it lives in the
          planner&apos;s head. Plan puts it into software, so the first draft of a month takes
          seconds and the planner spends their time on the decisions that need a person.
        </Intro>

        <Chapter heading="A first draft, not magic" image="/assets/work/plan/plan-gaps.jpg">
          The auto-planner is a constraint solver. Hard rules are never broken: availability,
          minimum qualification per shift, forward rotation, rest after night blocks, at most six
          days in a row. Everything else is weighed: staffing gaps first, then qualification mix,
          fair hours, fair weekends, personal wishes. It only fills empty days, never overwrites
          what a planner already decided, and nothing is saved until they confirm it.
        </Chapter>

        <Chapter heading="Planning from the station, not the spreadsheet" image="/assets/work/plan/plan-bedarf.jpg">
          The model starts with demand, not people. For every station, shift and weekday the house
          sets how many people it needs and which qualification level leads. The plan is then
          readable from both sides: by employee, with target and actual hours per row, or by
          station, where every red cell is an open gap with a list of who could fill it.
        </Chapter>

        <Chapter heading="Rules you can read" image="/assets/work/plan/plan-rules.jpg">
          A solver nobody understands is a solver nobody trusts. Every rule the auto-planner
          follows is written down in plain German on its own page, and the same rules mark
          violations directly in the grid. When the plan looks odd, the answer is one click away,
          not in the code.
        </Chapter>

        <Closing>
          Plan is built in collaboration with Rexpert and runs in a pilot at a Swiss care home, with
          real staff and real months. I designed and built the product end to end: the interface,
          the data model, and the solver behind it. The people shown here are made up.
        </Closing>
      </CaseStudyBody>
    </CaseStudyLayout>
  )
}
