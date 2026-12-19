import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled || open ? 'border-b border-slate-200 bg-white/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#about" className="font-mono text-lg font-semibold text-navy">
          {profile.initials}.dev<span className="animate-pulse text-accent">_</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-slate-600 transition hover:text-navy">
              {n.label}
            </a>
          ))}
          {profile.links.cv && (
            <a href={profile.links.cv} target="_blank" rel="noreferrer" className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent">
              View CV
            </a>
          )}
        </nav>

        <button className="text-navy md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-slate-200 px-6 py-4 md:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2 font-medium text-slate-700">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
