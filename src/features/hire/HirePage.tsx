'use client';

import Link from 'next/link';
import { ExternalLink, FileText, Github, Linkedin, Mail } from 'lucide-react';
import ShareActions from './components/ShareActions';
import { experiencesData } from '../experience/data/experiencesData';
import { projectsData } from '../projects/data/projectsData';
import { ContactAndSignature } from '../contact';
import BlurFade, { BLUR_FADE_DELAY } from '../../components/ui/blur-fade';
import Breadcrumb from '../../components/ui/Breadcrumb';
import { ViewAllLink } from '../../components/ui/view-all-link';
import { renderFormattedText } from '../../lib/formatText';
import { CONTACT_EMAIL, RESUME_URL, SOCIAL_LINKS } from '../../lib/constants';

const JOB_IDS = ['realai', 'phicsit', 'sewakunj', 'freelance'];
const PROJECT_IDS = ['droptalk', 'hoopit', 'prepdost', 'codereviewer-ai'];

const jobs = experiencesData.filter((job) => JOB_IDS.includes(job.id));
const projects = projectsData.filter((project) => PROJECT_IDS.includes(project.id));
const currentJob = jobs[0];

const FACTS = [
  { label: 'Current role', value: `${currentJob.title}, ${currentJob.company}` },
  { label: 'Based in', value: 'Kalyani, West Bengal, India (IST, UTC+5:30)' },
  { label: 'Education', value: 'B.Tech in CSE, JIS College of Engineering (2023 - 2027)' },
  { label: 'Work I do', value: 'Backend APIs, web apps and AI tools' },
];

const SKILLS = [
  { group: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Python', 'Flask', 'WebSockets'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase'] },
  { group: 'AI', items: ['Gemini API', 'ML model integration'] },
  { group: 'Tools', items: ['AWS', 'Docker', 'Vercel', 'GitHub Actions', 'Git', 'Postman', 'Figma'] },
];

const WINS = [
  { title: '1st Runner-Up', event: 'App-e-teaser 2026, 12 hour Hyperthon' },
  { title: 'HackFest Finalist', event: 'GeeksforGeeks Hackfest 2k26' },
  { title: 'JISTECH Winner', event: 'RealWorld Problem Solution Hackathon 2025' },
];

const hrefFor = (id: 'linkedin' | 'github') => SOCIAL_LINKS.find((link) => link.id === id)!.href;

const SECONDARY_CTA =
  'inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-[#222222] text-xs sm:text-sm font-semibold text-white hover:border-white/40 active:scale-95 transition-all';

function Section({ title, delay, children }: { title: string; delay: number; children: React.ReactNode }) {
  return (
    <BlurFade delay={BLUR_FADE_DELAY * delay}>
      <section className="py-6">
        <h2 className="font-bricolage text-2xl sm:text-3xl font-bold text-white mb-5 tracking-tight">
          {title} <span className="text-amber-500">.</span>
        </h2>
        {children}
      </section>
    </BlurFade>
  );
}

export default function HirePage() {
  return (
    <div className="pt-3 sm:pt-24 pb-6 max-w-4xl mx-auto px-4 sm:px-6">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Hire me' }]} />

      <BlurFade delay={BLUR_FADE_DELAY}>
        <header className="flex flex-col items-center text-center pt-6 pb-4">
          <div className="w-28 h-28 rounded-full overflow-hidden border border-white/15 shadow-lg mb-4">
            {/* The photo is a full-length shot, so zoom in on the face. */}
            <img
              src="/assets/profile-avatar.webp"
              alt="Sayan Ghosh"
              width={112}
              height={149}
              className="w-full h-full object-cover scale-[2.1] origin-[42%_38%]"
            />
          </div>
          <h1 className="font-bricolage text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Hire Sayan Ghosh<span className="text-amber-500">.</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-400">
            Full-stack developer · Backend and AI tools · Kalyani, India
          </p>
          <p className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-[#222222] text-xs font-medium text-gray-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Open for new projects
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Hiring enquiry')}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 text-xs sm:text-sm font-semibold hover:opacity-90 active:scale-95 transition-all"
            >
              <Mail className="w-4 h-4" />
              Email me
            </a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={SECONDARY_CTA}>
              <FileText className="w-4 h-4" />
              Resume
            </a>
            <a href={hrefFor('linkedin')} target="_blank" rel="noopener noreferrer" className={SECONDARY_CTA}>
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a href={hrefFor('github')} target="_blank" rel="noopener noreferrer" className={SECONDARY_CTA}>
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>
          <p className="mt-3 mb-4 text-xs sm:text-sm text-gray-400 break-all">{CONTACT_EMAIL}</p>
          <ShareActions />
        </header>
      </BlurFade>

      <Section title="Summary" delay={2}>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          I&apos;m a full-stack developer working as an {currentJob.title} at {currentJob.company}, where I build
          AI-enabled applications, backend APIs and data-processing pipelines for agriculture and industrial
          automation. I&apos;ve also interned at PHICSIT InfoTech and Sewakunj Technologies, and I build web apps for
          freelance clients.
        </p>
      </Section>

      <Section title="Quick facts" delay={3}>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FACTS.map((fact) => (
            <div key={fact.label} className="p-4 rounded-2xl bg-[#181818]/90 border border-white/10">
              <dt className="text-xs text-gray-400 mb-1">{fact.label}</dt>
              <dd className="text-sm font-medium text-gray-100">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Experience" delay={4}>
        <div className="space-y-6">
          {jobs.map((job) => (
            <div key={job.id}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {job.title} <span className="text-gray-400 font-normal">· {job.company}</span>
                </h3>
                <span className="text-xs sm:text-sm text-gray-400 whitespace-nowrap">{job.dates}</span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{job.location}</p>
              <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-gray-300 leading-relaxed list-disc pl-4">
                {job.bullets?.slice(0, 3).map((bullet) => (
                  <li key={bullet}>{renderFormattedText(bullet, 'experience')}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ViewAllLink href="/experience" label="View All Experience" />
      </Section>

      <Section title="Selected projects" delay={5}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {projects.map((project) => (
            <div key={project.id} className="flex flex-col p-4 rounded-2xl bg-[#181818]/90 border border-white/10">
              <h3 className="text-base font-bold text-white tracking-tight">
                <Link href={`/projects/${project.id}`} className="hover:underline underline-offset-4">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-gray-400 leading-relaxed">{project.subtitle}</p>
              <p className="mt-2 text-xs text-gray-400">{project.tags.slice(0, 4).join(' · ')}</p>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live site`}
                  className="mt-auto pt-3 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-gray-200 hover:underline underline-offset-4"
                >
                  Live site <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
        <ViewAllLink href="/projects" label="View All Projects" />
      </Section>

      <Section title="Skills" delay={6}>
        <dl className="space-y-4">
          {SKILLS.map((skill) => (
            <div key={skill.group} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
              <dt className="sm:w-24 shrink-0 text-xs sm:text-sm text-gray-400 sm:pt-1.5">{skill.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl bg-[#222222] border border-[#333333] text-xs sm:text-sm font-medium text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Wins" delay={7}>
        <ul className="space-y-4">
          {WINS.map((win) => (
            <li key={win.title}>
              <h3 className="text-base font-bold text-white tracking-tight">{win.title}</h3>
              <p className="text-xs sm:text-sm text-gray-400">{win.event}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Let's talk" delay={8}>
        <p className="text-sm sm:text-base text-gray-300">
          Send me the role or project and a bit about your team.
        </p>
      </Section>

      <div className="-mx-4 sm:-mx-6">
        <ContactAndSignature />
      </div>
    </div>
  );
}
