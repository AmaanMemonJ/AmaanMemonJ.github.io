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
  graduation: img('graduation', 'Amaan in graduation gown and cap, holding flowers in front of the University of Debrecen main building', 1200, 1600),
  diploma: img('diploma', 'Amaan in a suit holding his diploma by a lake in Debrecen', 1200, 1600),
  portrait: img('portrait', 'Portrait of Amaan Memon outdoors with mountains behind him', 1200, 1600),
  presenting: img('presenting', 'Amaan presenting in front of a slide that says any questions', 1280, 960),
  hackathonDebrecen: img('hackathon-debrecen', 'Hackathon teams working on laptops around a table', 1600, 1067),
  sc900: img('sc900-classroom', 'Classroom set up for the Microsoft SC-900 Security, Compliance and Identity course', 1200, 1600),
  skyvisionStage: img('skyvision-stage', 'The SkyVision team presenting cloud classification results on stage', 800, 533),
  skyvisionGroup: img('skyvision-group', 'Participants of the TU Berlin Machine Learning Hackathon in front of the projection screens', 800, 533),
  debrecenTeam: img('debrecen-team', 'Amaan with three teammates holding a certificate at the University of Debrecen innovation centre', 1152, 1536),
  trackify: img('trackify', 'Trackifly dashboard with tracked prices, upcoming trips and an AI insight about a flight price drop', 800, 376),
}

export const profile = {
  name: 'Amaan Memon',
  role: 'Computer science master’s student at TU Berlin',
  intro:
    'I build machine learning models and web apps. In December 2026 my team won the TU Berlin ML Hackathon with SkyVision, a cloud classifier for sky-camera images.',
  heroCaption: 'Student speech at the Faculty of Informatics graduation, University of Debrecen, 2026',
  location: 'Berlin',
  email: 'amaanmemon01@gmail.com',
  github: 'https://github.com/AmaanMemonJ',
  linkedin: 'https://www.linkedin.com/in/amaan-memon-023239b6/',
  lookingFor: 'I’m looking for working-student, internship and student research roles in Berlin.',
}

export const highlights = [
  { photo: photos.skyvisionStage, title: 'Winner, TU Berlin ML Hackathon', when: 'December 2026', href: '#skyvision' },
  { photo: photos.graduation, title: 'B.Sc. Computer Science, Excellent (GPA 4.76/5.00)', when: 'University of Debrecen, 2026', href: '#experience' },
  { photo: photos.sc900, title: 'Microsoft SC-900 instructor', when: 'Spring 2025 and 2026', href: '#teaching' },
  { photo: photos.diploma, title: 'Stipendium Hungaricum scholar', when: '2022 – 2026', href: '#scholarship' },
]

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
  context: 'B.Sc. thesis, September 2025 – May 2026',
  text: 'A web app that tracks prices across platforms through data pipelines and REST APIs and sends real-time discount alerts. A Gemini-based chatbot gives personalised shopping and travel recommendations.',
  detailCaption: 'The AI insight card: Gemini flags a price drop on a flight the user is watching.',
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
}

export const moreProjects: Project[] = [
  {
    id: 'maze',
    name: 'Reinforcement learning maze solver',
    when: 'April – May 2024',
    text: 'A maze environment in Unity where an agent learns the way out through rewards and penalties. Exploration and exploitation strategies let it find the best path, avoid obstacles and reach the exit for the highest reward.',
    stack: ['C#', 'Unity', 'Reinforcement learning'],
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

export const scholarship = {
  title: 'Stipendium Hungaricum',
  when: '2022 – 2026',
  paragraphs: [
    'In July 2022 I was awarded the Stipendium Hungaricum, a full scholarship from the Government of Hungary, under the education agreement between Hungary and Pakistan. It covered my tuition, housing, health insurance and a monthly stipend at the University of Debrecen until 2026.',
    'It was a privilege to be offered this scholarship. It is how my journey in Europe began: it let me study computer science without financial worry, graduate with an Excellent classification and move on to my master’s at TU Berlin.',
  ],
}

export const teaching = {
  strip: [
    { photo: photos.sc900, caption: 'SC-900 classroom, University of Debrecen' },
    { photo: photos.presenting, caption: 'Presenting at a hackathon' },
    { photo: photos.hackathonDebrecen, caption: 'Hackathon teams at work' },
    { photo: photos.debrecenTeam, caption: 'With my team at the University of Debrecen innovation centre' },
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

export type TimelineItem = { title: string; org: string; when: string; note?: string }

export const education: TimelineItem[] = [
  { title: 'M.Sc. Computer Science', org: 'Technische Universität Berlin', when: 'Oct 2026 – present' },
  {
    title: 'B.Sc. Computer Science',
    org: 'University of Debrecen, Hungary',
    when: 'Sept 2023 – June 2026',
    note: 'GPA 4.76/5.00, Excellent. Student speaker at the Faculty of Informatics graduation.',
  },
  { title: 'B.Sc. studies in Business Administration and Management', org: 'University of Debrecen, Hungary', when: 'Aug 2022 – June 2023' },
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
  { area: 'Machine learning & AI', items: 'TensorFlow, computer vision (CLIP, DINOv2, ConvNeXt), transfer learning, model ensembling, reinforcement learning, LLM integration (Gemini)', usedIn: 'SkyVision, Trackify, maze solver' },
  { area: 'Programming', items: 'Python, Java, JavaScript, SQL, C, C++, C#, Racket, MATLAB', usedIn: 'Coursework and every project here' },
  { area: 'Data', items: 'NumPy, Matplotlib, data analysis, statistical analysis, data visualisation', usedIn: 'SkyVision exploratory analysis' },
  { area: 'Software engineering', items: 'Git and GitHub, REST APIs, data pipelines, Docker, Linux, web development', usedIn: 'Trackify' },
  { area: 'Project tools', items: 'Jira Cloud, Confluence, Jira REST API, reporting and automation', usedIn: 'Jira worklog automation' },
  { area: 'Security', items: 'Microsoft security, compliance and identity. IT Specialist: Network Security certification (Certiport, 2025)', usedIn: 'SC-900 teaching' },
]

export const languages = [
  { name: 'English', level: 'C1 (IELTS 7.5)' },
  { name: 'German', level: 'A2, actively learning' },
  { name: 'Hungarian', level: 'A2' },
]
