import { useEffect, useState } from 'react'
import { alsoOnGitHub, moreProjects } from '../data/portfolio'

function initialId() {
  const fromUrl = new URLSearchParams(window.location.search).get('project')
  return moreProjects.some((p) => p.id === fromUrl) ? fromUrl! : moreProjects[0].id
}

/** Browse the remaining projects by name; the list stays in place and the detail swaps beside it. */
export function Projects() {
  const [active, setActive] = useState(initialId)
  const project = moreProjects.find((p) => p.id === active)!

  // Keep the choice in the URL so it can be shared.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (active === moreProjects[0].id) url.searchParams.delete('project')
    else url.searchParams.set('project', active)
    window.history.replaceState(null, '', url)
  }, [active])

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = moreProjects[(index + dir + moreProjects.length) % moreProjects.length]
    setActive(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(4rem,9vw,9rem)]">
      <h2 id="projects-title" className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05]">
        More Projects
      </h2>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.5rem,4vw,5rem)] gap-y-6 border-t border-line pt-6 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div role="tablist" aria-label="Projects" aria-orientation="vertical" className="flex flex-col">
          {moreProjects.map((p, i) => {
            const selected = p.id === active
            return (
              <button
                key={p.id}
                id={`tab-${p.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="project-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(p.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`group flex min-h-14 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3 text-left transition-colors ${
                  selected ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span className={`text-[clamp(1.125rem,1.5vw,1.375rem)] leading-snug ${selected ? 'font-[590] underline decoration-bronze decoration-2 underline-offset-[.3em]' : 'font-[470]'}`}>
                  {p.name}
                </span>
                <span className="text-sm">{p.when}</span>
              </button>
            )
          })}
        </div>

        <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${project.id}`} aria-live="polite" className="min-w-0">
          <h3 className="text-[clamp(1.375rem,2vw,1.875rem)] leading-tight">{project.name}</h3>
          <p className="mt-1 text-[0.9375rem] text-muted">{project.when}</p>
          <p className="mt-4 max-w-[56ch]">{project.text}</p>
          {project.video && (
            <figure className="mt-6">
              <video
                key={project.video.src}
                className="aspect-video w-full rounded-md bg-ink"
                src={project.video.src}
                poster={project.video.poster.src}
                width={project.video.poster.width}
                height={project.video.poster.height}
                controls
                muted
                playsInline
                preload="none"
                aria-label={project.video.poster.alt}
              />
              <figcaption className="mt-2 text-sm text-muted">{project.video.caption}</figcaption>
            </figure>
          )}
          {project.facts && (
            <ul className="mt-5 max-w-[56ch] border-t border-line" aria-label="Results">
              {project.facts.map((f) => (
                <li key={f} className="border-b border-line py-2.5 font-[520] tabular-nums">
                  {f}
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] text-muted" aria-label="Tools and methods">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {project.credits && <p className="mt-4 text-[0.9375rem] text-muted">{project.credits}</p>}
          {project.code && (
            <a className="link mt-5 inline-block font-[560]" href={project.code} target="_blank" rel="noreferrer">
              View Code on GitHub
            </a>
          )}
        </div>
      </div>

      <p className="mt-8 text-[0.9375rem] text-muted">
        Also on GitHub:{' '}
        {alsoOnGitHub.map((r, i) => (
          <span key={r.href}>
            {i > 0 && ', '}
            <a className="link font-[560]" href={r.href} target="_blank" rel="noreferrer">
              {r.name}
            </a>{' '}
            ({r.text})
          </span>
        ))}
        .
      </p>
    </section>
  )
}
