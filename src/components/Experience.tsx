import { bsc, education, experience, type TimelineItem } from '../data/portfolio'
import { Img } from './Img'

function Column({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <div>
      <h3 className="text-[clamp(1.25rem,1.6vw,1.5rem)]">{title}</h3>
      <ol className="mt-4 border-t border-line">
        {items.map((it) => (
          <li key={it.title + it.when} className="border-b border-line py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="font-[590]">{it.title}</p>
              <p className="text-[0.9375rem] text-muted tabular-nums">{it.when}</p>
            </div>
            <p className="text-muted">{it.org}</p>
            {it.note && <p className="mt-1 text-[0.9375rem]">{it.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}

/** The degree first, with its grade and picture; the rest as reading columns. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(4rem,9vw,9rem)]">
      <h2 id="experience-title" className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05]">
        Education &amp; Experience
      </h2>

      <article
        id="education"
        aria-labelledby="bsc-title"
        className="mt-8 grid scroll-mt-20 grid-cols-[minmax(0,1fr)] items-center gap-x-[clamp(2rem,5vw,6rem)] gap-y-6 border-t border-line pt-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <figure className="w-full max-w-[28rem]">
          <Img photo={bsc.photo} sizes="(min-width: 768px) 36vw, 100vw" className="aspect-[4/5] w-full rounded-md object-cover object-[50%_20%]" />
          <figcaption className="mt-2 text-sm text-muted">{bsc.caption}</figcaption>
        </figure>

        <div>
          <h3 id="bsc-title" className="text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05]">
            {bsc.title}
          </h3>
          <p className="mt-2 text-[clamp(1.0625rem,1.25vw,1.25rem)] text-muted">
            {bsc.org} · <span className="tabular-nums">{bsc.when}</span>
          </p>

          <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-[clamp(3rem,6vw,5.5rem)] leading-none font-[560] tracking-[-0.03em] tabular-nums">
              {bsc.grade}
              <span className="ml-2 text-[0.4em] font-[470] tracking-normal text-muted">{bsc.scale}</span>
            </span>
            <span className="text-[clamp(1.25rem,1.8vw,1.75rem)] font-[620] text-bronze">{bsc.classification}</span>
          </p>
          <p className="mt-3 max-w-[52ch] text-muted">{bsc.gradeNote}</p>

          <ul className="mt-6 max-w-[56ch] border-t border-line">
            {bsc.points.map((pt) => (
              <li key={pt} className="flex gap-3 border-b border-line py-3">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-bronze" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-[clamp(2rem,5vw,6rem)]">
        <Column title="More Education" items={education} />
        <Column title="Experience" items={experience} />
      </div>
    </section>
  )
}
