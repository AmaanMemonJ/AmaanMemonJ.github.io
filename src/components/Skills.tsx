import type { LucideIcon } from 'lucide-react'
import { BrainCircuit, ChartColumn, CodeXml, CornerDownRight, Languages, Layers, ShieldCheck, SquareKanban } from 'lucide-react'
import { languages, skills } from '../data/portfolio'

const ICONS: Record<string, LucideIcon> = {
  ai: BrainCircuit,
  code: CodeXml,
  data: ChartColumn,
  eng: Layers,
  tools: SquareKanban,
  security: ShieldCheck,
}

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

const card = 'flex flex-col rounded-xl border p-[clamp(1.25rem,2vw,1.75rem)] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5'

/** Skills as a bento grid: machine learning leads, each card says where the skill was used. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-(--gutter) pt-[clamp(4rem,9vw,9rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 id="skills-title" className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05]">
          Skills
        </h2>
        <p className="max-w-[44ch] text-muted">Each area comes with a place I used it, so you can check the work behind it.</p>
      </div>

      <ul className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-[clamp(0.75rem,1.4vw,1.25rem)] sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = ICONS[s.icon] ?? Layers
          const lead = i === 0
          return (
            <li
              key={s.area}
              className={`${card} ${
                lead
                  ? 'border-transparent bg-[radial-gradient(120%_140%_at_100%_0%,#14918a_0%,var(--color-accent)_38%,#0b4f4a_100%)] text-white shadow-[0_18px_40px_-18px_rgb(15_118_110/0.55)] sm:col-span-2'
                  : 'border-line bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04)] hover:shadow-[0_12px_28px_-14px_rgb(15_23_42/0.18)]'
              }`}
            >
              <h3 className="flex items-center gap-3 text-[clamp(1.0625rem,1.3vw,1.25rem)] font-[620]">
                <span aria-hidden="true" className={`grid size-10 place-items-center rounded-lg ${lead ? 'bg-white/15 text-white' : 'bg-accent/10 text-accent'}`}>
                  <Icon size={20} strokeWidth={1.9} />
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">{s.area}</span>
              </h3>

              <ul className="mt-4 mb-5 flex flex-wrap gap-1.5" aria-label={`${s.area} skills`}>
                {s.items.map((item) => (
                  <li
                    key={item}
                    className={`rounded-md px-2.5 py-1 text-[0.875rem] leading-snug font-[520] ${lead ? 'bg-white/12 text-white ring-1 ring-white/20' : 'bg-mist/70 text-ink/85'}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <p className={`mt-auto flex items-start gap-1.5 border-t pt-3 text-[0.875rem] ${lead ? 'border-white/20 text-white/85' : 'border-line text-muted'}`}>
                <CornerDownRight aria-hidden="true" size={15} className={`mt-[0.2em] shrink-0 ${lead ? 'text-white/70' : 'text-accent'}`} />
                <span>
                  <span className="font-[590]">Used in:</span> {s.usedIn}
                </span>
              </p>
            </li>
          )
        })}

        <li className={`${card} border-line bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04)] hover:shadow-[0_12px_28px_-14px_rgb(15_23_42/0.18)] @container lg:col-span-2`}>
          <h3 className="flex items-center gap-3 text-[clamp(1.0625rem,1.3vw,1.25rem)] font-[620]">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-accent/10 text-accent">
              <Languages size={20} strokeWidth={1.9} />
            </span>
            Languages
          </h3>
          <ul className="mt-5 grid gap-x-8 gap-y-5 @lg:grid-cols-3">
            {languages.map((l) => (
              <li key={l.name}>
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-[590]">{l.name}</span>
                  <span className="text-[0.875rem] font-[590] text-accent">{l.level}</span>
                </p>
                <div className="mt-2 grid grid-cols-6 gap-1" role="img" aria-label={`${l.name}: level ${l.level} of C2`}>
                  {CEFR.map((step, n) => (
                    <span key={step} className={`h-1.5 rounded-full ${n < l.step ? 'bg-accent' : 'bg-mist'}`} />
                  ))}
                </div>
                {l.note && <p className="mt-1.5 text-[0.875rem] text-muted">{l.note}</p>}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </section>
  )
}
