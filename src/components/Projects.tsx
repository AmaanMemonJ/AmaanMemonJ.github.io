import { ExternalLink } from 'lucide-react'
import { Github } from './BrandIcons'
import { projects } from '../data/portfolio'
import { Section } from './Section'

export function Projects() {
  const sorted = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

  return (
    <Section id="projects" eyebrow="Portfolio" title="Projects" intro="A selection of things I have built and worked on.">
      <div className="grid gap-6 md:grid-cols-2">
        {sorted.map((p) => (
          <article
            key={p.title}
            className={`flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg ${
              p.featured ? 'md:col-span-2 md:border-accent/30 md:bg-gradient-to-br md:from-white md:to-blue-50/60' : ''
            }`}
          >
            {p.featured && <p className="mb-2 font-mono text-xs font-semibold text-accent uppercase">Featured</p>}
            <h3 className="text-xl font-bold text-navy">{p.title}</h3>
            <p className="mt-3 flex-1 text-slate-600">{p.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700">{t}</span>
              ))}
            </div>

            {(p.github || p.demo) && (
              <div className="mt-5 flex gap-4 border-t border-slate-100 pt-4 text-sm font-semibold">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-navy hover:text-accent">
                    <Github size={16} /> Code
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-navy hover:text-accent">
                    <ExternalLink size={16} /> Live
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
