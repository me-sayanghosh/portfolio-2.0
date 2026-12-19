import { experiencesData } from '../features/experience/data/experiencesData';
import { projectsData } from '../features/projects/data/projectsData';
import { CONTACT_EMAIL, RESUME_URL, SOCIAL_LINKS } from './constants';
import { ACHIEVEMENTS } from './data/achievements';
import { BIOS } from './data/bios';
import { SKILL_GROUPS } from './data/skills';
import { BASE_URL } from './jsonLd';
import { PROFILE } from './profile';

export function profileData() {
  return {
    name: PROFILE.name,
    role: PROFILE.role,
    company: PROFILE.company,
    location: PROFILE.location,
    website: BASE_URL,
    email: CONTACT_EMAIL,
    resume: RESUME_URL,
    summary: BIOS.medium,
    social: SOCIAL_LINKS.filter((l) => l.id !== 'email').map((l) => ({ name: l.label, url: l.href })),
    skills: SKILL_GROUPS.map((g) => ({ group: g.name, items: g.items })),
    experience: experiencesData.map((e) => ({ title: e.title, company: e.company, dates: e.dates })),
    projects: projectsData.map((p) => ({ title: p.title, summary: p.subtitle, url: `${BASE_URL}/projects/${p.id}` })),
    achievements: ACHIEVEMENTS.map((a) => ({ year: a.year, title: a.title, event: a.event })),
  };
}
