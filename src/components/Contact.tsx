import { Mail } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Github, Linkedin } from './BrandIcons'

/** The enquiry: what I'm looking for, then the ways to reach me. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-(--gutter) pt-[clamp(5rem,11vw,12rem)] pb-[clamp(4rem,8vw,8rem)]">
      <div className="max-w-[48rem]">
        <div>
          <h2 id="contact-title" className="text-[clamp(2.25rem,5vw,5rem)] leading-none">
            Let’s Talk
          </h2>
          <p className="mt-5 max-w-[44ch] text-[clamp(1.0625rem,1.3vw,1.25rem)]">
            {profile.lookingFor} Email is the fastest way to reach me, and I’m happy to share my CV.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="ts-button" href={`mailto:${profile.email}`}>
              <Mail size={18} /> Email Me
            </a>
            <a className="ts-button quiet" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a className="ts-button quiet" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
          </div>
          <p className="mt-4 text-[0.9375rem] text-muted">
            <span translate="no">{profile.email}</span> · Based in {profile.location}
          </p>
        </div>
      </div>
    </section>
  )
}
