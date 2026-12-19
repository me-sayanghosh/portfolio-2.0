export interface SkillGroup {
  id: string;
  name: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { id: 'frontend', name: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'GSAP'] },
  { id: 'backend', name: 'Backend', items: ['Node.js', 'Express', 'Python', 'FastAPI', 'Flask', 'WebSockets'] },
  { id: 'data', name: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase', 'Firebase', 'Prisma'] },
  { id: 'ai', name: 'AI', items: ['Gemini API', 'ML model integration'] },
  { id: 'tools', name: 'Infra and tools', items: ['AWS', 'Docker', 'Vercel', 'Linux', 'GitHub Actions', 'Git', 'Postman', 'Figma'] },
];
