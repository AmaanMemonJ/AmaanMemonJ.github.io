import { Mail } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data/portfolio'
import { Section } from './Section'

export function Contact() {
  const cards = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Github, label: 'GitHub', value: '@AmaanMemonJ', href: profile.links.github },
    ...(profile.links.linkedin ? [{ icon: Linkedin, label: 'LinkedIn', value: 'Connect with me', href: profile.links.linkedin }] : []),
  ]

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's Connect"
      intro="Interested in working together or have a question? Reach out — I usually reply within a day or two."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ icon: Icon, label, value, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-navy hover:shadow-md"
          >
            <span className="flex size-11 items-center justify-center rounded-lg bg-slate-100 text-navy transition group-hover:bg-navy group-hover:text-white">
              <Icon size={20} />
            </span>
            <span>
              <span className="block text-sm text-slate-500">{label}</span>
              <span className="block font-semibold break-all text-navy">{value}</span>
            </span>
          </a>
        ))}
      </div>
    </Section>
  )
}
