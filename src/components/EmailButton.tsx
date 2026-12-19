import { Check, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

/**
 * "Email Me": opens the visitor's mail app and also copies the address,
 * so something useful happens even on computers with no mail app set up.
 */
export function EmailButton() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 4000)
    return () => window.clearTimeout(t)
  }, [copied])

  const onClick = () => {
    navigator.clipboard?.writeText(profile.email).then(
      () => setCopied(true),
      () => {},
    )
  }

  return (
    <span className="relative inline-flex">
      <a className="ts-button" href={`mailto:${profile.email}`} onClick={onClick}>
        {copied ? <Check size={18} /> : <Mail size={18} />} {copied ? 'Email Copied' : 'Email Me'}
      </a>
      <span
        role="status"
        className={`pointer-events-none absolute top-full left-0 z-10 mt-2 w-max max-w-[80vw] rounded-md bg-ink px-3 py-1.5 text-[0.8125rem] text-white shadow-lg transition-[opacity,translate] duration-200 ${
          copied ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
        }`}
      >
        {copied && (
          <>
            Copied <span translate="no">{profile.email}</span>
          </>
        )}
      </span>
    </span>
  )
}
