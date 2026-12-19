import { photos, profile } from '../data/portfolio'
import { Img } from './Img'

/** Cinema opening: full-width still, then title, context and action in one row. */
export function Opening() {
  return (
    <section id="top" className="ts-cinema" aria-labelledby="opening-title">
      <figure className="work">
        <Img
          photo={photos.speech}
          priority
          sizes="100vw"
          className="block h-[min(60svh,46vw)] w-full object-cover object-[58%_30%] max-md:h-auto max-md:aspect-[4/3]"
        />
        <figcaption className="mt-2 text-sm text-muted max-md:px-[clamp(1.25rem,3.8vw,6rem)]">{profile.heroCaption}</figcaption>
      </figure>

      <h1 id="opening-title" className="title text-[clamp(2.6rem,6vw,6.25rem)] leading-[0.95] font-[520] [overflow-wrap:anywhere] lg:whitespace-nowrap">
        {profile.name}
      </h1>

      <div className="context max-w-[41ch]">
        <p className="text-[clamp(1.125rem,1.45vw,1.5rem)] leading-snug font-[560]">{profile.role}.</p>
        <p className="mt-2 text-[clamp(1.0625rem,1.2vw,1.25rem)] leading-normal text-muted">{profile.intro}</p>
      </div>

      <div className="action flex flex-wrap gap-3">
        <a className="ts-button" href={`mailto:${profile.email}`}>
          Email Me
        </a>
        <a className="ts-button quiet" href="#work">
          See My Work
        </a>
      </div>
    </section>
  )
}
