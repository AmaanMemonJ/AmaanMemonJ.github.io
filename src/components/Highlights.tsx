import { highlights } from '../data/portfolio'
import { Img } from './Img'

/** A selection aligned on its top edge; each item is named and links to its section. */
export function Highlights() {
  return (
    <section aria-label="Highlights" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(1rem,3vw,3rem)]">
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,9.5rem),1fr))] items-start gap-x-[clamp(.75rem,1.8vw,2.25rem)] gap-y-8 lg:grid-cols-[repeat(4,minmax(0,1fr))]">
        {highlights.map((h) => (
          <li key={h.title}>
            <a href={h.href} className="group block">
              <div className="overflow-hidden rounded-md bg-mist">
                <Img
                  photo={h.photo}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 leading-snug font-[560] group-hover:underline group-hover:underline-offset-[.21em]">{h.title}</p>
              <p className="text-[0.9375rem] text-muted">{h.when}</p>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-[45ch] text-muted lg:ml-[50%]">
        Four years in Debrecen and my first months in Berlin, in four pictures. Select one to jump to the full story.
      </p>
    </section>
  )
}
