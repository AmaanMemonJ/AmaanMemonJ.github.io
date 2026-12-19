import { ArrowRight, MapPin } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile, projects, skills } from '../data/portfolio'

export function Hero() {
  return (
    <section id="about" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* soft background grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> {profile.status}
            </span>
          </div>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-navy md:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-xl font-semibold text-accent">{profile.role}</p>
          <p className="mt-5 max-w-xl text-lg text-slate-600">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 font-semibold text-white transition hover:bg-accent">
              View projects <ArrowRight size={18} />
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-navy transition hover:border-navy">
              <Github size={18} /> GitHub
            </a>
            {profile.links.linkedin && (
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-navy transition hover:border-navy">
                <Linkedin size={18} /> LinkedIn
              </a>
            )}
          </div>
        </div>

        {/* terminal-style card */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0f172a] font-mono text-sm shadow-2xl shadow-navy/20">
          <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-amber-400" />
            <span className="size-3 rounded-full bg-emerald-400" />
            <span className="ml-2 text-xs text-slate-500">~/amaan</span>
          </div>
          <div className="space-y-2 p-5 text-slate-300">
            <p><span className="text-emerald-400">$</span> whoami</p>
            <p className="text-white">{profile.name} — {profile.role}</p>
            <p className="pt-2"><span className="text-emerald-400">$</span> cat about.txt</p>
            {profile.about.map((p) => (
              <p key={p} className="leading-relaxed text-slate-400">{p}</p>
            ))}
            <p className="pt-2"><span className="text-emerald-400">$</span> stats</p>
            <p className="text-sky-300">
              {skills.length} skills · {projects.length} projects
            </p>
            <p><span className="text-emerald-400">$</span> <span className="animate-pulse">▋</span></p>
          </div>
        </div>
      </div>
    </section>
  )
}
