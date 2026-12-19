import { useState, type KeyboardEvent } from 'react'
import { trackify } from '../data/portfolio'

/** Project two: the text beside a small screen viewer with one tab per part of the app. */
export function Trackifly() {
  const [active, setActive] = useState(0)
  const screens = trackify.screens

  // Arrow keys move between tabs, as in a standard tab list.
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + screens.length) % screens.length
    setActive(next)
    document.getElementById(`trackifly-tab-${next}`)?.focus()
  }

  return (
    <section id="trackifly" aria-labelledby="trackifly-title" className="px-(--gutter) pt-[clamp(4rem,9vw,9rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(1.5rem,3vw,4rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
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

        <figure className="m-0 min-w-0 lg:order-first">
          <div role="tablist" aria-label="Trackifly screens" onKeyDown={onKey} className="flex flex-wrap gap-1.5">
            {screens.map((s, i) => (
              <button
                key={s.label}
                id={`trackifly-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="trackifly-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`min-h-10 rounded-md px-3.5 text-[0.9375rem] font-[560] transition-colors duration-150 ${
                  i === active ? 'bg-ink text-white' : 'text-muted shadow-[inset_0_0_0_1px_var(--color-line)] hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--color-ink)]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div
            id="trackifly-panel"
            role="tabpanel"
            aria-labelledby={`trackifly-tab-${active}`}
            className="relative mt-3 aspect-[2/1] overflow-hidden rounded-lg bg-[#060a17] shadow-[0_0_0_1px_var(--color-line),0_18px_40px_-22px_rgb(28_25_23/0.45)]"
          >
            {screens.map((s, i) => (
              <img
                key={s.label}
                src={s.photo.src}
                alt={i === active ? s.photo.alt : ''}
                aria-hidden={i !== active}
                width={s.photo.width}
                height={s.photo.height}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${i === active ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
          <figcaption className="mt-2 min-h-[2.6em] text-sm text-muted" aria-live="polite">
            {screens[active].caption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
