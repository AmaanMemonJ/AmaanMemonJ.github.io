import { languages, skills } from '../data/portfolio'

/** Each skill area paired with a place it was used. */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(4rem,9vw,9rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-[clamp(1.5rem,4vw,5rem)] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div>
          <h2 id="skills-title" className="text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.05]">
            Skills
          </h2>
          <p className="mt-4 max-w-[36ch] text-muted">Each area comes with a place I used it, so you can check the work behind it.</p>

          <h3 className="mt-10 text-[clamp(1.125rem,1.4vw,1.375rem)]">Languages</h3>
          <ul className="mt-3 space-y-1">
            {languages.map((l) => (
              <li key={l.name}>
                <span className="font-[590]">{l.name}</span> <span className="text-muted">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>

        <dl className="border-t border-line">
          {skills.map((s) => (
            <div key={s.area} className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)]">
              <dt className="font-[590]">{s.area}</dt>
              <dd className="m-0">
                <p>{s.items}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">Used in: {s.usedIn}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
