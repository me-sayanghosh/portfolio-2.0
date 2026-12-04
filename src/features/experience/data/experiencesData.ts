export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  dates: string;
  location: string;
  description?: string;
  outroDescription?: string;
  bullets?: string[];
  logo?: string;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'realai',
    title: 'Associate Software Engineer',
    company: 'RealAI Solutions Pvt. Ltd.',
    dates: 'Oct 2026 - Present',
    location: 'Remote',
    logo: '/assets/realai-logo.png',
    description: 'At **RealAI Solutions**, I work in the Software Development and R&D team building AI-enabled applications, backend APIs, and data-processing pipelines for agriculture and industrial automation.',
    bullets: [
      'Build and integrate **ML models** with backend services and REST APIs.',
      'Develop **AI-enabled applications** and automated data-processing workflows.',
      'Debug production issues across backend pipelines to keep services reliable.',
      'Work with product and engineering teams to ship stable releases.'
    ],
    outroDescription: 'Day to day, this role focuses on production Python services, model integration, and backend automation.',
  },
  {
    id: 'phicsit',
    title: 'SDE Intern',
    company: 'PHICSIT InfoTech Pvt. Ltd.',
    dates: 'Aug 2026 - Nov 2026',
    location: 'Remote',
    logo: '/assets/phicsit-logo.webp',
    description: 'At **PHICSIT InfoTech**, I worked on [Open Source Connect](https://www.osconnect.org/), focusing on backend automation, product stability, and internal tooling.',
    bullets: [
      'Worked on [Open Source Connect](https://www.osconnect.org/) production systems.',
      'Fixed critical **automation bugs**, improving reliability and reducing failures.',
      'Managed and enhanced the **Platform Admin Panel** for internal operations.',
      'Built **automation workflows** to speed up developer & support workflows.',
      'Collaborated with product and support teams to ship fast, stable fixes.'
    ],
    outroDescription: 'Focused on keeping production workflows steady and building internal admin tools the team used daily.',
  },
  {
    id: 'sewakunj',
    title: 'FullStack Developer Intern',
    company: 'Sewakunj Technologies',
    dates: 'Feb 2025 - Jun 2026',
    location: 'Remote, Gujarat',
    logo: '/assets/sewakunj-logo.webp',
    description: 'At **Sewakunj Technologies**, I worked as a FullStack Developer Intern on client web applications, handling backend refactoring, bug fixes, and performance tuning.',
    bullets: [
      'Worked on production systems for client web applications at **Sewakunj Technologies**.',
      'Engineered backend optimizations and **database query refinements**, improving API response times.',
      'Fixed critical **UI/UX & backend bugs**, ensuring smooth functionality across core platform features.',
      'Managed and enhanced **server-side APIs** for production launch readiness.',
      'Collaborated with cross-functional engineering teams in an Agile workflow to ship fast, stable releases.'
    ],
    outroDescription: 'Gained hands-on experience debugging client applications, tuning queries, and preparing APIs for launch.',
  },
  {
    id: 'freelance',
    title: 'Freelance FullStack Developer',
    company: 'Self-Employed / Client Projects',
    dates: 'Oct 2025 - Present',
    location: 'Remote',
    description: 'Working directly with clients to build and deploy custom web applications, REST APIs, and database-backed products.',
    bullets: [
      'Engineered custom full-stack web applications, focusing on **performance, usability, and scalability**.',
      'Architected RESTful **backend API services**, authentication flows, and third-party integrations.',
      'Built responsive **React & Next.js web applications** with optimized state management and UI components.',
      'Optimized **database schemas and queries** across MongoDB and PostgreSQL for speed and reliability.',
      'Collaborated directly with founders and teams to translate product requirements into **production-ready software**.'
    ],
    outroDescription: 'Handled projects end to end, from schema and API design through deployment and maintenance.',
  },
  {
    id: 'devdotcommunity',
    title: 'Core Member',
    company: 'DevDotCommunity',
    dates: 'Jan 2025 - Present',
    location: 'Remote',
    logo: '/assets/devdotcommunity-logo.webp',
    description: 'At **DevDotCommunity**, I help organize developer hackathons and technical workshops for a community of 2,000+ developers.',
    bullets: [
      'Coordinated over 5+ major **tech events & hackathons** to foster developer engagement and hands-on learning.',
      'Implemented a structured **participant feedback system**, boosting overall event satisfaction scores by 25%.',
      'Mentored emerging developers, conducted **code reviews**, and managed community outreach.'
    ],
    outroDescription: 'Focused on coordinating hackathons, mentoring newer developers, and running peer code reviews.',
  }
];
