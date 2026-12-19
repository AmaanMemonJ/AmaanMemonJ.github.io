// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO CONTENT LIVES HERE.
//  Edit this file to update the site; the components only handle layout.
//  Sources: CV_Master_Everything.tex, Stipendium Hungaricum letter of award,
//  GitHub (AmaanMemonJ) and LinkedIn. Keep claims matched to those sources.
// ─────────────────────────────────────────────────────────────

export type Photo = { src: string; alt: string; width: number; height: number }

const img = (name: string, alt: string, width: number, height: number): Photo => ({
  src: `/images/${name}.webp`,
  alt,
  width,
  height,
})

export const photos = {
  speech: img('speech', 'Amaan Memon at the lectern giving the student speech at the graduation ceremony', 1600, 1064),
  presenting: img('presenting', 'Amaan presenting in front of a slide that says any questions', 1280, 960),
  sc900: img('sc900-classroom', 'Classroom set up for the Microsoft SC-900 Security, Compliance and Identity course', 1200, 1600),
  skyvisionStage: img('skyvision-stage', 'The SkyVision team presenting cloud classification results on stage', 800, 533),
  skyvisionGroup: img('skyvision-group', 'Participants of the TU Berlin Machine Learning Hackathon in front of the projection screens', 800, 533),
  portraitCircle: img('portrait-circle', 'Portrait of Amaan Memon outdoors with snowy mountains behind him', 640, 640),
  pitch: img('pitch-night-rides', 'Amaan on stage pitching Éjjeli Méh, a community-powered night ride idea, to an audience at the University of Debrecen', 1612, 1260),
  diploma: img('diploma', 'Amaan in a suit holding his diploma by a lake in Debrecen', 1200, 1600),
  graduationStage: img('graduation-stage', 'Amaan in academic gown and cap holding his diploma folder at the University of Debrecen graduation, with guests watching from the balcony', 1452, 1556),
  mazePoster: img('maze-poster', 'Unity editor showing many maze copies where the agent trains in parallel', 1280, 720),
  trackiflyDashboard: img('trackifly-dashboard', 'Trackifly dashboard: savings, price drops, planned trips and an AI insight about a cheaper flight to Tokyo', 1600, 729),
  trackiflyTracker: img('trackifly-tracker', 'Trackifly price tracker: a Nintendo Switch 2 with its price history and an AI analysis of the price', 1580, 750),
  trackiflyTrips: img('trackifly-trips', 'Trackifly trip planner with two planned trips, Kyoto and the Iceland Ring Road, with budgets and travellers', 1171, 687),
  trackiflyCoupons: img('trackifly-coupons', 'Trackifly smart coupon finder showing four promo codes found for a store', 1504, 770),
}

export const profile = {
  name: 'Amaan Memon',
  role: 'MSc Computer Science student at TU Berlin',
  about: [
    'I’m a computer science graduate and now an MSc Computer Science student at TU Berlin, with a strong interest in machine learning and artificial intelligence.',
    'My BSc gave me a solid base in programming, algorithms and data structures, databases and mathematics, and I taught at the university along the way. At TU Berlin I want to understand how machine learning and AI work under the hood: the theory behind the models, how they’re implemented and how they’re applied to real-world problems.',
  ],
  now: [
    { icon: 'study', text: 'Studying ML and AI in my MSc at TU Berlin' },
    { icon: 'language', text: 'Learning German, currently A2' },
    { icon: 'trophy', text: 'Won the TU Berlin ML Hackathon with SkyVision' },
    { icon: 'search', text: 'Looking for jobs and projects in ML and AI' },
  ],
  openTo: [
    { icon: 'ai', text: 'Machine learning and AI roles' },
    { icon: 'research', text: 'Research and applied AI projects' },
    { icon: 'work', text: 'Working-student and internship roles' },
    { icon: 'team', text: 'Academic and tech collaborations' },
  ],
  techStack: ['Python', 'Java', 'JavaScript', 'C++', 'C', 'C#', 'SQL'],
  heroCaption:
    'I had the privilege of speaking on behalf of the international graduates at the Faculty of Informatics graduation, University of Debrecen, June 2026.',
  location: 'Berlin',
  email: 'a.amaan@campus.tu-berlin.de',
  github: 'https://github.com/AmaanMemonJ',
  linkedin: 'https://www.linkedin.com/in/amaan-memon-023239b6/',
  lookingFor: 'I’m open to working-student and internship roles, research and applied AI projects, and collaborations in machine learning and AI.',
}

export const skyvision = {
  title: 'SkyVision',
  subtitle: 'Classifying clouds from all-sky camera images',
  summary:
    'At the TU Berlin ML Hackathon our team of four built a model that sorts 180° all-sky camera images into cloud types. We were named overall winner after the final pitch to the judges.',
  steps: [
    { name: 'Data', who: 'My part', text: '1,733 images in 7 cloud classes. I prepared the data and ran the exploratory analysis.' },
    { name: 'Features', who: 'My part', text: 'Frozen DINOv2 features gave a fast, strong baseline.' },
    { name: 'Fine-tuning', who: 'My part', text: 'CLIP ViT-L/14, CLIP ViT-B/16 and ConvNeXt-T, fine-tuned with pseudo-labels: up to 0.929 Macro-F1 in grouped 5-fold cross-validation.' },
    { name: 'Ensemble', who: 'Team', text: 'Rotation and flip augmentation, test-time averaging and an ensemble of CNN and vision transformer models.' },
    { name: 'Result', who: 'Team', text: '92.09% Macro-F1 on the private test set (3rd on the leaderboard) and 95.80% on the public validation set.' },
  ],
  credits: 'Team: Salah Uddin Hassani, Sarah Sabouni, Armen Melkumyan and Amaan Memon.',
  code: 'https://github.com/SalahHassani/SkyVision',
}

export const trackify = {
  title: 'Trackifly',
  subtitle: 'AI-powered price monitoring, shopping and trip planner',
  context: 'BSc thesis, September 2025 – May 2026',
  text: 'A web app that tracks prices across platforms through data pipelines and REST APIs and sends real-time discount alerts. A Gemini-based chatbot gives personalised shopping and travel recommendations.',
  screens: [
    { label: 'Dashboard', photo: photos.trackiflyDashboard, caption: 'The dashboard. Gemini flags a price drop on a flight the user is watching.' },
    { label: 'Price tracker', photo: photos.trackiflyTracker, caption: 'Each tracked item gets a price history and an AI analysis of whether now is a good time to buy.' },
    { label: 'Trip planner', photo: photos.trackiflyTrips, caption: 'The trip planner keeps budgets, dates and travellers for each trip in one place.' },
    { label: 'Coupons', photo: photos.trackiflyCoupons, caption: 'Paste a store link and the AI searches the web for active discount codes.' },
  ],
  stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Recharts', 'Gemini API'],
  live: 'https://trackifly.netlify.app/',
  code: 'https://github.com/AmaanMemonJ/Trackify',
}

export type Project = {
  id: string
  name: string
  when: string
  text: string
  stack: string[]
  code?: string
  photo?: Photo
  video?: { src: string; poster: Photo; caption: string }
  facts?: string[]
  credits?: string
}

export const moreProjects: Project[] = [
  {
    id: 'maze',
    name: 'Reinforcement learning maze solver',
    when: 'Late 2023',
    text: 'An agent in Unity that learns its way out of a maze by trial and error. Each step costs a little, hitting a wall ends the episode with a penalty and reaching the exit earns a big reward, so the agent learns to take the shortest path. We trained it with PPO in Unity ML-Agents across many maze copies at once.',
    facts: [
      'Mean reward rose from about −450 to over +30',
      'Average episode fell from 300+ steps to about 20',
      '246,000 training steps, 2 × 256 policy network',
    ],
    video: {
      src: '/video/maze-agent.mp4',
      poster: photos.mazePoster,
      caption: 'Training run: mazes in Unity, the trainer log and the TensorBoard curves.',
    },
    stack: ['C#', 'Unity ML-Agents', 'PPO', 'Python', 'TensorBoard'],
    credits: 'Built with Azish Ahmad Khan.',
    code: 'https://github.com/AmaanMemonJ/IntrotoRLMAZE',
  },
  {
    id: 'jira',
    name: 'Jira worklog automation',
    when: 'October 2025',
    text: 'A workforce-management and time-tracking simulation in Jira Cloud and Confluence. I created more than 30 IT issues, automated worklog imports through the Jira REST API and tested Jira reporting and automation.',
    stack: ['Jira Cloud', 'Confluence', 'Jira REST API', 'JSON'],
    code: 'https://github.com/AmaanMemonJ/JiraProject',
  },
  {
    id: 'idays',
    name: 'I-days for Life hackathon',
    when: 'Healthcare innovation',
    text: 'At a healthcare hackathon our team proposed and prototyped an app concept for early disease detection and quick hospital contact, to make preventive care easier to reach.',
    stack: ['Product design', 'Prototyping', 'Teamwork'],
  },
]

export const alsoOnGitHub = [{ name: 'LearningTrack', text: 'C++ practice exercises', href: 'https://github.com/AmaanMemonJ/LearningTrack' }]

export const scholarship = {
  title: 'Stipendium Hungaricum',
  when: '2022 – 2026',
  lead: 'In 2022 the Government of Hungary awarded me the Stipendium Hungaricum, a full scholarship for my bachelor’s studies at the University of Debrecen. It covered tuition, housing, health insurance and a monthly stipend until 2026. Being chosen for it was a privilege, and it is where my journey in Europe began.',
  journey: [
    { when: '2022', title: 'Leaving Pakistan', text: 'For the first time I left my country and learned to live on my own abroad. Volunteering with AIESEC brought my first international friends and connections.' },
    { when: '2022 – 2023', title: 'From business to code', text: 'I began in Business Administration and Management and learned how finance and economics work. My curiosity about how software is built made me switch to Computer Science.' },
    { when: '2023 – 2025', title: 'A voice for students', text: 'As Vice President of Education at the International Student Union I was the bridge between students, the faculty and the university administration. I passed on student concerns and helped organise events.' },
    { when: '2025 – 2026', title: 'Teaching at the university', text: 'I taught the university’s Microsoft SC-900 course twice, in 2025 and 2026, and helped develop its materials and lab exercises.' },
    { when: '2026', title: 'Next stop, Berlin', text: 'I graduated with an Excellent classification, speaking A2 Hungarian, and moved to TU Berlin for my master’s.' },
  ],
  closing: 'Four years in Hungary showed me first-hand how life and work in Europe run. They opened up the world for me, and today my horizons are wide open.',
}

export const teaching = {
  strip: [
    { photo: photos.sc900, caption: 'SC-900 classroom, University of Debrecen' },
    { photo: photos.presenting, caption: 'Presenting at a hackathon' },
    { photo: photos.pitch, focus: '85% 30%', caption: 'Pitching Éjjeli Méh (“Night Bee”), a community night-ride idea, at the University of Debrecen' },
  ],
  roles: [
    {
      title: 'Microsoft SC-900 training instructor',
      org: 'University of Debrecen',
      when: 'Jan – Mar 2025 and 2026',
      text: 'Taught Microsoft security, compliance and identity to several cohorts. I designed the materials and lab exercises and guided students through hands-on troubleshooting.',
    },
    {
      title: 'Vice President of Education',
      org: 'International Student Union, University of Debrecen',
      when: 'Sept 2023 – Sept 2025',
      text: 'Coordinated student support programmes and academic initiatives, and was the link between students and the university administration.',
    },
  ],
}

export const bsc = {
  title: 'BSc Computer Science',
  org: 'University of Debrecen, Hungary',
  when: 'Sept 2023 – June 2026',
  grade: '4.76',
  scale: '/ 5.00',
  classification: 'Excellent',
  gradeNote: 'Final weighted average on the Hungarian five-point scale, where 5 is the top grade. Graduated with an Excellent classification on 11 June 2026.',
  points: [
    'Foundations in programming, algorithms and data structures, databases and mathematics',
    'Thesis: Trackifly, an AI-powered price monitoring, shopping and trip planner',
    'Spoke on behalf of the international graduates at the Faculty of Informatics ceremony',
    'Fully funded by the Stipendium Hungaricum scholarship',
  ],
  photo: photos.graduationStage,
  caption: 'At the Faculty of Informatics diploma ceremony, June 2026.',
}

export type TimelineItem = { title: string; org: string; when: string; note?: string }

export const education: TimelineItem[] = [
  { title: 'MSc Computer Science', org: 'Technische Universität Berlin', when: 'Oct 2026 – present', note: 'Focus on machine learning and artificial intelligence.' },
  { title: 'BSc studies in Business Administration and Management', org: 'University of Debrecen, Hungary', when: 'Aug 2022 – June 2023' },
]

export const experience: TimelineItem[] = [
  { title: 'Microsoft SC-900 training instructor', org: 'University of Debrecen', when: 'Jan – Mar 2025 and 2026' },
  { title: 'Vice President of Education', org: 'International Student Union, University of Debrecen', when: 'Sept 2023 – Sept 2025' },
  {
    title: 'Customer service representative',
    org: 'Transcosmos Information Systems, Debrecen',
    when: 'Apr 2023 – Dec 2023',
    note: 'Reservations, inquiries and complaints by call and chat, using Salesforce, Zendesk and SAP GUI.',
  },
  {
    title: 'Exchange participant volunteer',
    org: 'AIESEC in Hungary',
    when: 'Feb 2023 – Aug 2023',
    note: 'Introduced internship and volunteering programmes across Europe to students.',
  },
]

export const skills = [
  {
    icon: 'ai',
    area: 'Machine learning & AI',
    items: ['TensorFlow', 'Computer vision', 'CLIP', 'DINOv2', 'ConvNeXt', 'Transfer learning', 'Model ensembling', 'Reinforcement learning', 'LLM integration (Gemini)'],
    usedIn: 'SkyVision, Trackifly, maze solver',
  },
  { icon: 'code', area: 'Programming', items: ['Python', 'Java', 'JavaScript', 'SQL', 'C', 'C++', 'C#', 'Racket', 'MATLAB'], usedIn: 'Coursework and every project here' },
  { icon: 'data', area: 'Data', items: ['NumPy', 'Matplotlib', 'Data analysis', 'Statistics', 'Data visualisation'], usedIn: 'SkyVision exploratory analysis' },
  { icon: 'eng', area: 'Software engineering', items: ['Git & GitHub', 'REST APIs', 'Data pipelines', 'Docker', 'Linux', 'Web development'], usedIn: 'Trackifly (BSc thesis)' },
  { icon: 'tools', area: 'Project tools', items: ['Jira Cloud', 'Confluence', 'Jira REST API', 'Reporting & automation'], usedIn: 'Jira worklog automation' },
  {
    icon: 'security',
    area: 'Security',
    items: ['Microsoft security, compliance & identity', 'IT Specialist: Network Security (Certiport, 2025)'],
    usedIn: 'SC-900 teaching',
  },
]

/** level: CEFR step from 1 (A1) to 6 (C2). */
export const languages = [
  { name: 'English', level: 'C1', note: 'IELTS 7.5', step: 5 },
  { name: 'German', level: 'A2', note: 'actively learning', step: 2 },
  { name: 'Hungarian', level: 'A2', note: '', step: 2 },
]
