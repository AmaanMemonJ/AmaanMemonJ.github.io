import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#scholarship', label: 'Journey' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 bg-white/90 backdrop-blur-md transition-[box-shadow] duration-200 ${scrolled || open ? 'shadow-[0_1px_0_var(--color-line)]' : ''}`}
    >
      <nav aria-label="Main" className="mx-auto flex min-h-16 flex-wrap items-center gap-x-4 px-[clamp(1.25rem,3.8vw,6rem)]">
        <a href="#top" rel="home" className="mr-auto whitespace-nowrap text-[1.25rem] font-[680] tracking-[-0.02em] text-ink md:text-[1.375rem]">
          {profile.name}
        </a>

        <div className="hidden items-center gap-7 md:mr-1 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[1.0625rem] font-[470] text-muted underline-offset-[.21em] transition-colors hover:text-ink hover:underline">
              {l.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="ts-button hidden !min-h-0 !py-2 text-base md:inline-flex">
          Contact
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex min-h-11 items-center px-2 font-[590] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line px-[clamp(1.25rem,3.8vw,6rem)] pb-4 md:hidden">
          {[...LINKS, { href: '#contact', label: 'Contact' }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-lg font-[470]">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
