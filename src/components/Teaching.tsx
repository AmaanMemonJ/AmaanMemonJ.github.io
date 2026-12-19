import { teaching } from '../data/portfolio'
import { Img } from './Img'

/** A second sequence at a different scale: photos carried to both edges, captions inset. */
export function Teaching() {
  return (
    <section id="teaching" aria-labelledby="teaching-title" className="pt-[clamp(4rem,9vw,9rem)]">
      <div className="px-[clamp(1.25rem,3.8vw,6rem)]">
        <h2 id="teaching-title" className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05]">
          Teaching &amp; Leadership
        </h2>
      </div>

      <div className="strip mt-8" tabIndex={0} aria-label="Photos from teaching and events, scroll sideways for more">
        {teaching.strip.map((s) => (
          <figure key={s.caption} className="relative m-0 min-w-0">
            <Img photo={s.photo} sizes="(min-width: 1024px) 34vw, 80vw" className="h-[clamp(18rem,34vw,30rem)] w-full object-cover" style={s.focus ? { objectPosition: s.focus } : undefined} />
            <figcaption className="absolute bottom-3 left-3 right-3 w-fit rounded bg-white/90 px-2.5 py-1 text-sm leading-snug text-ink">
              {s.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 px-[clamp(1.25rem,3.8vw,6rem)] md:grid-cols-2">
        {teaching.roles.map((r) => (
          <article key={r.title} className="max-w-[52ch]">
            <h3 className="text-[clamp(1.25rem,1.6vw,1.5rem)] leading-snug">{r.title}</h3>
            <p className="text-[0.9375rem] text-muted">
              {r.org} · {r.when}
            </p>
            <p className="mt-3">{r.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
