import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Highlights } from './components/Highlights'
import { Opening } from './components/Opening'
import { Projects } from './components/Projects'
import { Scholarship } from './components/Scholarship'
import { Skills } from './components/Skills'
import { SkyVision } from './components/SkyVision'
import { Teaching } from './components/Teaching'
import { Trackifly } from './components/Trackifly'
import { profile } from './data/portfolio'

const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to Content
      </a>
      <Header />
      <main id="main">
        <Opening />
        <Highlights />
        <div id="work">
          <SkyVision />
          <Trackifly />
          <Projects />
        </div>
        <Scholarship />
        <Teaching />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-line px-[clamp(1.25rem,3.8vw,6rem)] py-8 text-[0.9375rem] text-muted">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2">
          <p>
            © {YEAR} {profile.name}
          </p>
          <p>SkyVision photos from the TU Berlin ML Hackathon. Typeface: Instrument Sans (OFL).</p>
        </div>
      </footer>
    </>
  )
}
