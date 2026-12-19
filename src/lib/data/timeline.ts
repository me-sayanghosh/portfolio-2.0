export interface Milestone {
  year: number;
  month?: string;
  title: string;
  detail: string;
  kind: 'role' | 'study' | 'win' | 'project';
}

// Newest first. Every entry comes from a dated record on this site or a public profile.
export const MILESTONES: Milestone[] = [
  { year: 2026, month: 'Dec', title: 'Brrrdock on Product Hunt', detail: 'A free Mac menu bar app that puts snow on your windows and Dock.', kind: 'project' },
  { year: 2026, month: 'Oct', title: 'Associate Software Engineer, RealAI Solutions', detail: 'Software development and R&D for agriculture and industrial automation.', kind: 'role' },
  { year: 2026, month: 'Aug', title: 'SDE Intern, PHICSIT InfoTech', detail: 'Backend automation and internal tooling for Open Source Connect, until November.', kind: 'role' },
  { year: 2026, title: '1st Runner-Up, App-e-teaser', detail: 'A 12 hour hyperthon.', kind: 'win' },
  { year: 2026, title: 'HackFest Finalist', detail: 'GeeksforGeeks Hackfest 2k26.', kind: 'win' },
  { year: 2025, month: 'Oct', title: 'Started freelancing', detail: 'Web applications and REST APIs for clients.', kind: 'role' },
  { year: 2025, month: 'Jul', title: 'Joined Peerlist', detail: 'A public profile for projects.', kind: 'project' },
  { year: 2025, month: 'Feb', title: 'FullStack Developer Intern, Sewakunj Technologies', detail: 'Client web applications, until June 2026.', kind: 'role' },
  { year: 2025, month: 'Jan', title: 'Core Member, DevDotCommunity', detail: 'Organising hackathons and technical workshops.', kind: 'role' },
  { year: 2025, title: 'JISTECH Winner', detail: 'RealWorld Problem Solution Hackathon.', kind: 'win' },
  { year: 2023, title: 'Started B.Tech in CSE', detail: 'JIS College of Engineering, Kalyani.', kind: 'study' },
];
