import type { LucideIcon } from 'lucide-react'
import { ArrowDown, BrainCircuit, Briefcase, CodeXml, Compass, FlaskConical, GraduationCap, Languages, Mail, Search, Sparkles, Trophy, Users } from 'lucide-react'
import { photos, profile } from '../data/portfolio'
import { Github, Linkedin } from './BrandIcons'
import { Img } from './Img'

const ICONS: Record<string, LucideIcon> = {
  study: GraduationCap,
  language: Languages,
  trophy: Trophy,
  search: Search,
  ai: BrainCircuit,
  research: FlaskConical,
  work: Briefcase,
  team: Users,
}

type Item = { icon: string; text: string }

/** A compact card: icon heading, then the items in one or two columns depending on the card's own width. */
function Card({ title, icon: Icon, items, children }: { title: string; icon: LucideIcon; items: Item[]; children?: React.ReactNode }) {
  return (
    <div className="@container rounded-xl border border-line bg-white p-[clamp(1.25rem,2vw,1.75rem)] shadow-[0_1px_2px_rgb(15_23_42/0.04),0_8px_24px_-12px_rgb(15_23_42/0.08)]">
      <h2 className="flex items-center gap-3 text-[clamp(1.0625rem,1.3vw,1.25rem)] font-[620]">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg bg-accent/10 text-accent">
          <Icon size={19} strokeWidth={1.9} />
        </span>
        {title}
      </h2>
      <ul className="mt-4 grid gap-x-6 gap-y-3 @md:grid-cols-2">
        {items.map(({ icon, text }) => {
          const ItemIcon = ICONS[icon] ?? Sparkles
          return (
            <li key={text} className="flex items-start gap-2.5 text-[0.9875rem] leading-snug">
              <ItemIcon aria-hidden="true" size={17} strokeWidth={1.9} className="mt-[0.1em] shrink-0 text-accent" />
              <span>{text}</span>
            </li>
          )
        })}
      </ul>
      {children}
    </div>
  )
}

/** Introduction: portrait and about text, what I'm doing now, then the graduation speech still. */
export function Opening() {
  return (
    <section id="top" aria-labelledby="opening-title" className="px-(--gutter) pt-[clamp(2rem,5vw,5rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-[clamp(2rem,5vw,6rem)] gap-y-7 md:grid-cols-[auto_minmax(0,1fr)]">
        {/* Phones get the full-width upright portrait; wider screens get the circle. */}
        <picture className="block">
          <source media="(max-width: 767px)" srcSet={photos.portrait.src} width={photos.portrait.width} height={photos.portrait.height} />
          <img
            src={photos.portraitCircle.src}
            alt={photos.portraitCircle.alt}
            width={photos.portraitCircle.width}
            height={photos.portraitCircle.height}
            fetchPriority="high"
            decoding="async"
            className="w-full aspect-[4/5] rounded-xl object-cover object-[50%_62%] md:aspect-square md:w-[clamp(11rem,20vw,17rem)] md:rounded-full md:object-center md:shadow-[0_0_0_1px_var(--color-line)]"
          />
        </picture>

        <div className="max-w-[62ch]">
          <h1 id="opening-title" className="text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[0.98] font-[560] tracking-[-0.025em] [overflow-wrap:anywhere]">
            {profile.name}
          </h1>
          <p className="mt-3 text-[clamp(1.125rem,1.5vw,1.4375rem)] font-[560] text-accent">{profile.role}</p>
          <div className="mt-5 space-y-3 text-[clamp(1.0625rem,1.2vw,1.1875rem)] leading-relaxed text-ink/90">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a className="ts-button" href={`mailto:${profile.email}`}>
              <Mail size={18} /> Email Me
            </a>
            <a className="ts-button quiet" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a className="ts-button quiet" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
            <a className="link ml-1 inline-flex items-center gap-1.5 font-[560]" href="#work">
              See My Work <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-[minmax(0,1fr)] gap-[clamp(1rem,2vw,1.5rem)] md:grid-cols-2">
        <Card title="What I’m Doing Now" icon={Sparkles} items={profile.now} />
        <Card title="Open To" icon={Compass} items={profile.openTo}>
          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-line pt-4">
            <span className="mr-1 inline-flex items-center gap-1.5 text-[0.875rem] font-[590]">
              <CodeXml aria-hidden="true" size={16} className="text-accent" /> Tech stack
            </span>
            {profile.techStack.map((t) => (
              <span key={t} className="rounded-md bg-mist px-2 py-0.5 text-[0.8125rem] font-[520] text-ink/85">
                {t}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <figure className="mt-[clamp(3rem,6vw,6rem)] max-md:-mx-(--gutter)">
        <Img
          photo={photos.speech}
          sizes="100vw"
          className="block h-[min(62svh,46vw)] w-full object-cover object-[58%_30%] max-md:h-auto max-md:aspect-[4/3] md:rounded-md"
        />
        <figcaption className="mt-3 max-w-[60ch] text-[clamp(1rem,1.15vw,1.125rem)] text-muted max-md:px-(--gutter)">
          {profile.heroCaption}
        </figcaption>
      </figure>
    </section>
  )
}
