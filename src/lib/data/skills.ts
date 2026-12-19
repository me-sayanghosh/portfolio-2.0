export interface SkillGroup {
  id: string;
  name: string;
  summary: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { id: 'frontend', name: 'Frontend', summary: 'Responsive interfaces in React and Next.js.', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'GSAP'] },
  { id: 'backend', name: 'Backend', summary: 'REST APIs, real-time messaging and data-processing services.', items: ['Node.js', 'Express', 'Python', 'FastAPI', 'Flask', 'WebSockets'] },
  { id: 'data', name: 'Data', summary: 'Schema design, queries and caching.', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase', 'Firebase', 'Prisma'] },
  { id: 'ai', name: 'AI', summary: 'Connecting models to products and backends.', items: ['Gemini API', 'ML model integration'] },
  { id: 'tools', name: 'Infra and tools', summary: 'Deploying, automating and testing.', items: ['AWS', 'Docker', 'Vercel', 'Linux', 'GitHub Actions', 'Git', 'Postman', 'Figma'] },
];
