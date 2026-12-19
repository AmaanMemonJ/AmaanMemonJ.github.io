import { useState } from 'react'
import { skills, type SkillCategory } from '../data/portfolio'
import { Section } from './Section'

export function Skills() {
  const categories = ['All', ...new Set(skills.map((s) => s.category))] as const
  const [active, setActive] = useState<'All' | SkillCategory>('All')
  const shown = active === 'All' ? skills : skills.filter((s) => s.category === active)

  return (
    <Section id="skills" eyebrow="Technical skills" title="Tech Stack" tinted>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              active === c ? 'bg-navy text-white' : 'border border-slate-300 bg-white text-slate-600 hover:border-navy hover:text-navy'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((s) => (
          <div key={s.name} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold text-navy">{s.name}</p>
              {s.core && <span className="rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-bold text-accent uppercase">Core</span>}
            </div>
            <p className="mt-1 text-xs text-slate-500">{s.category}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
