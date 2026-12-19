import { Briefcase, GraduationCap } from 'lucide-react'
import { timeline } from '../data/portfolio'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" eyebrow="Track record" title="Experience & Education" tinted>
      <ol className="relative space-y-8 border-l-2 border-slate-200 pl-8">
        {timeline.map((item) => {
          const Icon = item.kind === 'work' ? Briefcase : GraduationCap
          return (
            <li key={item.title + item.org} className="relative">
              <span className="absolute -left-[49px] flex size-8 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-accent">
                <Icon size={15} />
              </span>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                  <span className="font-mono text-xs text-slate-500">{item.period}</span>
                </div>
                <p className="mt-1 font-medium text-accent">{item.org}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-600">
                  {item.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
