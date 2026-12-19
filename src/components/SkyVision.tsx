import { photos, skyvision } from '../data/portfolio'
import { Img } from './Img'

/** Project one: the full run in reading order, each step named, with credits. */
export function SkyVision() {
  return (
    <section id="skyvision" aria-labelledby="skyvision-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(4rem,9vw,9rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-[clamp(1.5rem,3vw,4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h2 id="skyvision-title" className="text-[clamp(2rem,4.2vw,4rem)] leading-[1.02]">
            {skyvision.title}
          </h2>
          <p className="mt-2 text-[clamp(1.125rem,1.5vw,1.5rem)] leading-snug font-[560] text-muted">{skyvision.subtitle}</p>
          <p className="mt-5 max-w-[48ch]">{skyvision.summary}</p>

          <ol className="mt-8 max-w-[52ch] divide-y divide-line border-y border-line">
            {skyvision.steps.map((s) => (
              <li key={s.name} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 py-4 max-sm:grid-cols-1 max-sm:gap-1">
                <div>
                  <p className="font-[590]">{s.name}</p>
                  <p className="text-sm text-muted">{s.who}</p>
                </div>
                <p className={s.name === 'Result' ? 'font-[560] tabular-nums' : 'tabular-nums'}>{s.text}</p>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-[0.9375rem] text-muted">{skyvision.credits}</p>
          <a className="link mt-3 inline-block font-[560]" href={skyvision.code} target="_blank" rel="noreferrer">
            View the SkyVision Code on GitHub
          </a>
        </div>

        <div className="grid content-start gap-3">
          <figure>
            <Img photo={photos.skyvisionStage} sizes="(min-width: 1024px) 55vw, 100vw" className="w-full rounded-md" />
            <figcaption className="mt-2 text-sm text-muted">Presenting SkyVision at the TU Berlin Machine Learning Hackathon, December 2026.</figcaption>
          </figure>
          <figure className="w-2/3 justify-self-end max-sm:w-full">
            <Img photo={photos.skyvisionGroup} sizes="(min-width: 1024px) 36vw, 100vw" className="w-full rounded-md" />
            <figcaption className="mt-2 text-sm text-muted">Participants of the hackathon.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
