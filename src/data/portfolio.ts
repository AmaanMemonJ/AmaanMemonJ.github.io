// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO CONTENT LIVES HERE.
//  Edit this file to update the site — no need to touch components.
//  Anything marked TODO is placeholder text waiting for real content.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Amaan Memon',
  initials: 'AM',
  role: 'Software Developer', // TODO: your headline
  tagline: 'TODO: one sentence about what you build and what drives you.',
  location: 'TODO: City, Country',
  status: 'Open to opportunities', // small badge in the hero
  about: [
    'TODO: A short paragraph introducing yourself — background, studies, and what you focus on.',
    'TODO: A second paragraph about what you are currently learning or building.',
  ],
  email: 'amaanmemon01@gmail.com',
  links: {
    github: 'https://github.com/AmaanMemonJ',
    linkedin: '', // TODO: add your LinkedIn URL (leave empty to hide)
    cv: '', // TODO: put your CV in /public (e.g. /cv.pdf) and set '/cv.pdf'
  },
}

export type SkillCategory = 'Languages' | 'Frontend' | 'Backend' | 'Data & AI' | 'Tools'

export type Skill = { name: string; category: SkillCategory; core?: boolean }

// TODO: replace with your real skills. `core: true` highlights a skill.
export const skills: Skill[] = [
  { name: 'Python', category: 'Languages', core: true },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'TypeScript', category: 'Languages' },
  { name: 'React', category: 'Frontend', core: true },
  { name: 'HTML & CSS', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'SQL', category: 'Backend' },
  { name: 'Machine Learning', category: 'Data & AI' },
  { name: 'Git & GitHub', category: 'Tools', core: true },
]

export type Project = {
  title: string
  description: string
  tags: string[]
  github?: string
  demo?: string
  featured?: boolean
}

// TODO: replace with your real projects. `featured: true` shows it first, larger.
export const projects: Project[] = [
  {
    title: 'Personal Portfolio',
    description: 'This website — built with React, TypeScript and Tailwind CSS, deployed on GitHub Pages at amaanmemon.me.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    github: 'https://github.com/AmaanMemonJ/AmaanMemonJ.github.io',
    demo: 'https://amaanmemon.me',
    featured: true,
  },
  {
    title: 'TODO: ML Project',
    description: 'TODO: what the project does, what problem it solves, and the result.',
    tags: ['Python', 'Machine Learning'],
  },
  {
    title: 'TODO: Learning Track',
    description: 'TODO: describe this project.',
    tags: ['TODO'],
  },
]

export type TimelineItem = {
  kind: 'education' | 'work'
  title: string
  org: string
  period: string
  points: string[]
}

// TODO: replace with your real education and experience (newest first).
export const timeline: TimelineItem[] = [
  {
    kind: 'education',
    title: 'TODO: Degree name',
    org: 'TODO: University',
    period: 'TODO: 2023 – Present',
    points: ['TODO: focus areas, notable courses, or achievements.'],
  },
]
