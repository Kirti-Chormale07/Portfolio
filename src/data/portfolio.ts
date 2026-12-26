export interface Link {
  label: string
  url?: string
}

export interface Project {
  title: string
  problem: string
  features: string[]
  stack: string[]
  artwork: 'observability' | 'pipeline'
  image?: { src: string; alt: string }
  links: Link[]
}

export interface Experience {
  role: string
  organization: string
  period: string
  description: string
}

export interface Portfolio {
  metadata: { title: string; description: string }
  identity: {
    name: string
    wordmark: string
    role: string
    intro: string
    availability: string
    eyebrow?: string
    focus: string
    email?: string
    resume?: string
    socials: Link[]
  }
  navigation: Link[]
  sections: Record<'about' | 'projects' | 'experience' | 'skills' | 'achievements' | 'contact', string>
  about: { description: string; education: { program: string; school: string; period: string }[] }
  projects: Project[]
  experience: Experience[]
  skills: { category: string; items: string[] }[]
  skillsNote?: string
  achievements: { title: string; issuer: string; url?: string }[]
  contact: { description: string; emailNote?: string }
  footer: string
}

export const portfolio: Portfolio = {
  metadata: {
    title: 'Kirti Chormale — Developer Portfolio',
    description: 'Kirti Chormale is a computer engineering student focused on FastAPI, MySQL, React.js and full-stack development.',
  },
  identity: {
    name: 'Kirti Chormale',
    wordmark: 'kirti.chormale',
    role: 'Developer',
    intro: 'Computer engineering student and Technical Team Member at AWS Student Builder Group, GSMCOE. Exploring full-stack development with FastAPI, MySQL and React.js.',
    availability: 'Computer Engineering Student',
    eyebrow: '// DEVELOPER PORTFOLIO',
    focus: 'Full-stack development',
    email: 'kirtichormale5@gmail.com',
    socials: [
      { label: 'GitHub', url: 'https://github.com/Kirti-Chormale07' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kirti-chormale-152a0b242/' },
    ],
  },
  navigation: [
    { label: 'About', url: '#about' },
    { label: 'Projects', url: '#projects' },
    { label: 'Experience', url: '#experience' },
    { label: 'Skills', url: '#skills' },
    { label: 'Contact', url: '#contact' },
  ],
  sections: {
    about: 'About me',
    projects: 'GitHub projects',
    experience: 'Experience',
    skills: 'Technical skills',
    achievements: 'Certifications',
    contact: 'Get in touch',
  },
  about: {
    description: 'I am pursuing a Bachelor of Engineering in Computer Engineering at Savitribai Phule Pune University. I am a Technical Team Member at AWS Student Builder Group, GSMCOE, and an Assistive Core Team Member at Kotlin User Group Pune. I enjoy exploring Python and full-stack development to solve practical problems.',
    education: [
      { program: 'BE, Computer Engineering', school: 'Genba Sopanrao Moze College of Engineering · Savitribai Phule Pune University', period: '2025 — 2029' },
      { program: 'Junior College', school: 'Laxmanrao Apte Junior College', period: '2023 — 2025' },
      { program: 'Schooling', school: 'Kashi Vishweshwar English Medium School', period: '2012 — 2023' },
    ],
  },
  projects: [],
  experience: [
    { role: 'Technical Team Member', organization: 'AWS Student Builder Group — GSMCOE, Pune', period: 'Dec 2026 — Present', description: 'Technical team member of the student builder community at GSMCOE.' },
    { role: 'Assistive Core Team Member', organization: 'Kotlin User Group Pune', period: 'Dec 2026 — Present', description: 'Supporting the core team at Kotlin User Group Pune.' },
    { role: 'Campus Ambassador', organization: 'CampusCrew', period: 'Dec 2026 — Present', description: 'Campus Ambassador based in Pune District, Maharashtra.' },
  ],
  skills: [
    { category: 'Backend', items: ['FastAPI'] },
    { category: 'Database', items: ['MySQL'] },
    { category: 'Frontend', items: ['React.js'] },
    { category: 'Learning & focus', items: ['Python', 'Full-stack development'] },
  ],
  achievements: [
    { title: 'Introduction to Programming Using Python', issuer: 'Certificate of Completion' },
    { title: 'GitHub Workflow Mastery', issuer: 'Certificate of Completion' },
    { title: 'AI Fluency Framework & Foundations', issuer: 'Certificate of Completion' },
    { title: 'Full Stack Development', issuer: 'Certificate of Participation' },
    { title: 'Day 1 — GIVA of Unstop Week-of-Wins', issuer: 'Certificate of Participation' },
  ],
  contact: {
    description: 'Connect with me about development, student tech communities, and collaboration opportunities.',
  },
  footer: 'Kirti Chormale · Developer Portfolio',
}
