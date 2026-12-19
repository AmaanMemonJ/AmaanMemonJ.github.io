import { photos, profile } from '../data/portfolio'
import { Github, Linkedin } from './BrandIcons'
import { Img } from './Img'

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-[clamp(1.125rem,1.4vw,1.3125rem)] font-[620]">{title}</h2>
      <ul className="mt-3 border-t border-line">
        {items.map((item) => (
          <li key={item} className="flex gap-3 border-b border-line py-3">
            <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-bronze" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Introduction: portrait and about text, what I'm doing now, then the graduation speech still. */
export function Opening() {
  return (
    <section id="top" aria-labelledby="opening-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(2rem,5vw,5rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-[clamp(2rem,5vw,6rem)] gap-y-7 md:grid-cols-[auto_minmax(0,1fr)]">
        <Img
          photo={photos.portraitCircle}
          priority
          sizes="(min-width: 768px) 16rem, 10rem"
          className="aspect-square w-[clamp(9rem,22vw,17rem)] rounded-full object-cover shadow-[0_0_0_1px_var(--color-line)]"
        />

        <div className="max-w-[62ch]">
          <h1 id="opening-title" className="text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.98] font-[560] tracking-[-0.025em] [overflow-wrap:anywhere]">
            {profile.name}
          </h1>
          <p className="mt-3 text-[clamp(1.125rem,1.5vw,1.4375rem)] font-[560] text-bronze">{profile.role}</p>
          <div className="mt-5 space-y-3 text-[clamp(1.0625rem,1.2vw,1.1875rem)] leading-relaxed text-ink/90">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a className="ts-button" href={`mailto:${profile.email}`}>
              Email Me
            </a>
            <a className="ts-button quiet" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a className="ts-button quiet" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
            <a className="link ml-1 font-[560]" href="#work">
              See My Work
            </a>
          </div>
        </div>
      </div>

      <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(2rem,5vw,6rem)] gap-y-8 md:grid-cols-2">
        <List title="What I’m Doing Now" items={profile.now} />
        <div>
          <List title="Open To" items={profile.openTo} />
          <p className="mt-4 text-[0.9375rem] text-muted">
            <span className="font-[590] text-ink">Tech stack:</span> {profile.techStack}
          </p>
        </div>
      </div>

      <figure className="mt-[clamp(3rem,6vw,6rem)] max-md:-mx-[clamp(1.25rem,3.8vw,6rem)]">
        <Img
          photo={photos.speech}
          sizes="100vw"
          className="block h-[min(62svh,46vw)] w-full object-cover object-[58%_30%] max-md:h-auto max-md:aspect-[4/3] md:rounded-md"
        />
        <figcaption className="mt-3 max-w-[60ch] text-[clamp(1rem,1.15vw,1.125rem)] text-muted max-md:px-[clamp(1.25rem,3.8vw,6rem)]">
          {profile.heroCaption}
        </figcaption>
      </figure>
    </section>
  )
}
