import { photos, trackify } from '../data/portfolio'
import { Img } from './Img'

// Position of the AI insight card inside the screenshot, in percent.
const CROP = { left: 60.75, top: 52, width: 33.75, height: 32.5 }

/** Project two, seen closer: the whole screen, then one detail enlarged under it. */
export function Trackifly() {
  const ratio = (photos.trackify.width * CROP.width) / (photos.trackify.height * CROP.height)

  return (
    <section id="trackifly" aria-labelledby="trackifly-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(4rem,9vw,9rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-[clamp(1.5rem,3vw,4rem)] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          <h2 id="trackifly-title" className="text-[clamp(2rem,4.2vw,4rem)] leading-[1.02]">
            {trackify.title}
          </h2>
          <p className="mt-2 text-[clamp(1.125rem,1.5vw,1.5rem)] leading-snug font-[560] text-muted">{trackify.subtitle}</p>
          <p className="mt-1 text-[0.9375rem] text-muted">{trackify.context}</p>
          <p className="mt-5 max-w-[48ch]">{trackify.text}</p>
          <p className="mt-5 max-w-[48ch] text-[0.9375rem] text-muted">Built with {trackify.stack.join(', ')}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="ts-button" href={trackify.live} target="_blank" rel="noreferrer">
              Open the Prototype
            </a>
            <a className="ts-button quiet" href={trackify.code} target="_blank" rel="noreferrer">
              View Code
            </a>
          </div>
        </div>
        <div className="grid content-start gap-6 lg:order-first">
          <figure className="max-w-[800px]">
            <div className="relative">
              <Img photo={photos.trackify} sizes="(min-width: 1024px) 50vw, 100vw" className="block w-full rounded-md shadow-[0_0_0_1px_var(--color-line)]" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-sm ring-2 ring-bronze"
                style={{ left: `${CROP.left}%`, top: `${CROP.top}%`, width: `${CROP.width}%`, height: `${CROP.height}%` }}
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted">The Trackifly dashboard. The outlined card is enlarged below.</figcaption>
          </figure>

          <figure className="w-full max-w-[26rem] justify-self-end">
            <div className="relative overflow-hidden rounded-md shadow-[0_0_0_1px_var(--color-line)]" style={{ aspectRatio: ratio }}>
              <img
                src={photos.trackify.src}
                alt="Close-up: AI insight card saying flight prices to Tokyo dropped 15% this week, $250 below the target price"
                width={photos.trackify.width}
                height={photos.trackify.height}
                loading="lazy"
                decoding="async"
                className="absolute max-w-none"
                style={{
                  width: `${100 / (CROP.width / 100)}%`,
                  left: `${-(CROP.left / CROP.width) * 100}%`,
                  top: `${-(CROP.top / CROP.height) * 100}%`,
                }}
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted">{trackify.detailCaption}</figcaption>
          </figure>
        </div>

      </div>
    </section>
  )
}
