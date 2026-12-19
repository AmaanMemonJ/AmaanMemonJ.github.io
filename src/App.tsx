import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { profile } from './data/portfolio'

const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="bg-navy py-10 text-sm text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
          <p>
            <span className="font-mono font-semibold text-white">{profile.initials}.dev</span> · © {YEAR} {profile.name}
          </p>
          <p className="font-mono text-xs text-slate-400">React · TypeScript · Tailwind</p>
        </div>
      </footer>
    </>
  )
}
