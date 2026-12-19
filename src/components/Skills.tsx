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

/** Skills as a compact grid of cards (two rows on desktop); languages sit beside the heading. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-(--gutter) pt-[clamp(4rem,9vw,9rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h2 id="skills-title" className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05]">
            Skills
          </h2>
          <p className="mt-3 max-w-[44ch] text-muted">Each area comes with a place I used it, so you can check the work behind it.</p>
        </div>

        <div>
          <h3 className="flex items-center gap-2 text-[0.9375rem] font-[620]">
            <Languages aria-hidden="true" size={17} className="text-bronze" /> Languages
          </h3>
          <ul className="mt-2 grid grid-cols-3 gap-x-5 gap-y-2 sm:w-[26rem]">
            {languages.map((l) => (
              <li key={l.name} className="min-w-0">
                <p className="flex items-baseline justify-between gap-2 text-[0.875rem]">
                  <span className="truncate font-[590]">{l.name}</span>
                  <span className="font-[620] text-bronze">{l.level}</span>
                </p>
                <div className="mt-1 grid grid-cols-6 gap-0.5" role="img" aria-label={`${l.name}: level ${l.level} of C2${l.note ? `, ${l.note}` : ''}`}>
                  {CEFR.map((step, n) => (
                    <span key={step} className={`h-1 rounded-full ${n < l.step ? 'bg-bronze' : 'bg-mist'}`} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = ICONS[s.icon] ?? Layers
          const lead = i === 0
          return (
            <li
              key={s.area}
              className={`flex flex-col rounded-xl border p-[clamp(1rem,1.5vw,1.25rem)] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 ${
                lead
                  ? 'border-transparent bg-[radial-gradient(120%_140%_at_100%_0%,#9a6532_0%,var(--color-bronze)_40%,#3b2210_100%)] text-white shadow-[0_16px_36px_-18px_rgb(122_74_34/0.6)]'
                  : 'border-line bg-white shadow-[0_1px_2px_rgb(28_25_23/0.04)] hover:shadow-[0_12px_28px_-14px_rgb(28_25_23/0.18)]'
              }`}
            >
              <h3 className="flex items-center gap-2.5 text-[1.0625rem] font-[620]">
                <span aria-hidden="true" className={`grid size-8 shrink-0 place-items-center rounded-lg ${lead ? 'bg-white/15 text-white' : 'bg-bronze/10 text-bronze'}`}>
                  <Icon size={17} strokeWidth={1.9} />
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">{s.area}</span>
              </h3>

              <ul className="mt-3 mb-3 flex flex-wrap gap-1" aria-label={`${s.area} skills`}>
                {s.items.map((item) => (
                  <li
                    key={item}
                    className={`rounded-md px-2 py-0.5 text-[0.8125rem] leading-snug font-[520] ${lead ? 'bg-white/12 text-white ring-1 ring-white/20' : 'bg-mist/80 text-ink/85'}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <p className={`mt-auto flex items-start gap-1.5 text-[0.8125rem] ${lead ? 'text-white/85' : 'text-muted'}`}>
                <CornerDownRight aria-hidden="true" size={14} className={`mt-[0.2em] shrink-0 ${lead ? 'text-white/70' : 'text-bronze'}`} />
                <span>
                  <span className="font-[590]">Used in:</span> {s.usedIn}
                </span>
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
