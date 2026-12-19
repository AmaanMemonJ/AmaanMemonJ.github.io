import type { ReactNode } from 'react'

type Props = {
  id: string
  eyebrow: string
  title: string
  intro?: string
  tinted?: boolean
  children: ReactNode
}

/** Shared wrapper so every section has the same spacing and heading style. */
export function Section({ id, eyebrow, title, intro, tinted, children }: Props) {
  return (
    <section id={id} className={`border-t border-slate-200 py-20 ${tinted ? 'bg-slate-50' : 'bg-white'}`}>
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy md:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-slate-600">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
