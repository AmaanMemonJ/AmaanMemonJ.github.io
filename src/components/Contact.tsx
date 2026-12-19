import { photos, profile } from '../data/portfolio'
import { Github, Linkedin } from './BrandIcons'
import { Img } from './Img'

/** The enquiry: what I'm looking for sits right beside the action. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-[clamp(1.25rem,3.8vw,6rem)] pt-[clamp(5rem,11vw,12rem)] pb-[clamp(4rem,8vw,8rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-[clamp(1.5rem,4vw,5rem)] md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)]">
        <Img photo={photos.portrait} sizes="(min-width: 768px) 30vw, 70vw" className="aspect-[4/5] w-full max-w-[22rem] rounded-md object-cover object-[50%_30%]" />

        <div>
          <h2 id="contact-title" className="text-[clamp(2.25rem,5vw,5rem)] leading-none">
            Let’s Talk
          </h2>
          <p className="mt-5 max-w-[44ch] text-[clamp(1.0625rem,1.3vw,1.25rem)]">
            {profile.lookingFor} Email is the fastest way to reach me, and I’m happy to share my CV.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="ts-button" href={`mailto:${profile.email}`}>
              Email Me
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
