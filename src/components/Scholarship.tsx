import { photos, scholarship } from '../data/portfolio'
import { Img } from './Img'

/** How the journey in Europe began. */
export function Scholarship() {
  return (
    <section id="scholarship" aria-labelledby="scholarship-title" className="mt-[clamp(4rem,9vw,9rem)] bg-mist">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(1.5rem,4vw,5rem)] px-[clamp(1.25rem,3.8vw,6rem)] py-[clamp(3rem,7vw,7rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <figure className="mx-auto w-full max-w-[30rem]">
          <Img photo={photos.graduation} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5] w-full rounded-md object-cover object-[50%_35%]" />
          <figcaption className="mt-2 text-sm text-muted">Graduation day in front of the University of Debrecen main building, June 2026.</figcaption>
        </figure>

        <div>
          <p className="text-[clamp(1.0625rem,1.3vw,1.25rem)] font-[560] text-bronze">{scholarship.when}</p>
          <h2 id="scholarship-title" className="mt-1 text-[clamp(2rem,4.2vw,4rem)] leading-[1.02]">
            {scholarship.title}
          </h2>
          <div className="mt-6 max-w-[52ch] space-y-4 text-[clamp(1.0625rem,1.25vw,1.25rem)] leading-relaxed">
            {scholarship.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
