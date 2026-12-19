import { photos, scholarship } from '../data/portfolio'
import { Img } from './Img'

/** How the journey in Europe began, told as a short timeline. */
export function Scholarship() {
  return (
    <section id="scholarship" aria-labelledby="scholarship-title" className="mt-[clamp(4rem,9vw,9rem)] bg-mist">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-[clamp(1.5rem,4vw,5rem)] px-[clamp(1.25rem,3.8vw,6rem)] py-[clamp(3rem,7vw,7rem)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <figure className="mx-auto w-full max-w-[30rem] self-start md:sticky md:top-24">
          <Img photo={photos.graduation} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5] w-full rounded-md object-cover object-[50%_35%]" />
          <figcaption className="mt-2 text-sm text-muted">Graduation day in front of the University of Debrecen main building, June 2026.</figcaption>
        </figure>

        <div>
          <p className="text-[clamp(1.0625rem,1.3vw,1.25rem)] font-[560] text-bronze">{scholarship.when}</p>
          <h2 id="scholarship-title" className="mt-1 text-[clamp(2rem,4.2vw,4rem)] leading-[1.02]">
            {scholarship.title}
          </h2>
          <p className="mt-6 max-w-[54ch] text-[clamp(1.125rem,1.4vw,1.375rem)] leading-relaxed">{scholarship.lead}</p>

          <h3 className="mt-10 text-[clamp(1.25rem,1.6vw,1.5rem)]">My Journey in Hungary</h3>
          <ol className="mt-4 max-w-[60ch] border-t border-ink/15">
            {scholarship.journey.map((step) => (
              <li key={step.title} className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-1 border-b border-ink/15 py-5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                <p className="font-[590] text-bronze tabular-nums">{step.when}</p>
                <div>
                  <p className="font-[620]">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-ink/85">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-[54ch] text-[clamp(1.125rem,1.4vw,1.375rem)] leading-relaxed font-[520]">{scholarship.closing}</p>
        </div>
      </div>
    </section>
  )
}
