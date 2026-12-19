import { education, experience, type TimelineItem } from '../data/portfolio'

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

/** Names kept close to facts, in a reading column. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(4rem,9vw,9rem)]">
      <h2 id="experience-title" className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05]">
        Education &amp; Experience
      </h2>
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-[clamp(2rem,5vw,6rem)]">
        <Column title="Education" items={education} />
        <Column title="Experience" items={experience} />
      </div>
    </section>
  )
}
