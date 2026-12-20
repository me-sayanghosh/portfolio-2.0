'use client';

import Link from 'next/link';
import { ExternalLink, FileText, Github, Linkedin, Mail } from 'lucide-react';
import ShareActions from './components/ShareActions';
import { experiencesData } from '../experience/data/experiencesData';
import { featuredProjects, projectsData } from '../projects/data/projectsData';
import { blogsData } from '../blogs/data/blogsData';
import BlogFeedList from '../blogs/components/BlogFeedList';
import { ContactAndSignature } from '../contact';
import { SKILL_GROUPS } from '../../lib/data/skills';
import { ACHIEVEMENTS } from '../../lib/data/achievements';
import BlurFade, { BLUR_FADE_DELAY } from '../../components/ui/blur-fade';
import Breadcrumb from '../../components/ui/Breadcrumb';
import { ViewAllLink } from '../../components/ui/view-all-link';
import { renderFormattedText } from '../../lib/formatText';
import { CONTACT_EMAIL, RESUME_URL, SOCIAL_LINKS } from '../../lib/constants';

const MORE_PROJECT_IDS = ['hoopit', 'prepdost', 'codereviewer-ai'];

const jobs = experiencesData.filter((job) => job.category !== 'community');
const community = experiencesData.filter((job) => job.category === 'community');
const projects = [...featuredProjects, ...MORE_PROJECT_IDS.map((id) => projectsData.find((p) => p.id === id)!)];
const posts = blogsData.slice(0, 3);
const currentJob = jobs[0];

const FACTS = [
  { label: 'Current role', value: `${currentJob.title}, ${currentJob.company}` },
  { label: 'Based in', value: 'Kalyani, West Bengal, India (IST, UTC+5:30)' },
  { label: 'Education', value: 'B.Tech in CSE, JIS College of Engineering (2023 - 2027)' },
  { label: 'Work I do', value: 'Backend APIs, web apps and AI tools' },
];

const hrefFor = (id: 'linkedin' | 'github') => SOCIAL_LINKS.find((link) => link.id === id)!.href;

const SECONDARY_CTA =
  'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#222222] text-xs sm:text-sm font-semibold text-white active:scale-95 transition-all';

function Section({ title, delay, children }: { title: string; delay: number; children: React.ReactNode }) {
  return (
    <BlurFade delay={BLUR_FADE_DELAY * delay}>
      <section className="py-6">
        <h2 className="dot font-display text-2xl sm:text-3xl text-white mb-5 tracking-tight">
          {title}
        </h2>
        {children}
      </section>
    </BlurFade>
  );
}

export default function HirePage() {
  return (
    <div className="pt-3 md:pt-10 pb-6 max-w-3xl mx-auto px-4 sm:px-6">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Hire me' }]} />

      <BlurFade delay={BLUR_FADE_DELAY}>
        <header className="flex flex-col items-center text-center pt-6 pb-4">
          <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg mb-4">
            <img src="/assets/hero-portrait.webp" alt="Sayan Ghosh" width={112} height={112} className="w-full h-full object-cover" />
          </div>
          <h1 className="dot font-display text-3xl sm:text-5xl text-white tracking-tight">
            Hire Sayan Ghosh
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-400">
            Full-stack developer · Backend and AI tools · Kalyani, India
          </p>
          <p className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222222] text-xs font-medium text-gray-200">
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
          freelance clients. My own projects include {featuredProjects.map((p) => p.title).join(', ')}.
        </p>
      </Section>

      <Section title="Quick facts" delay={3}>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FACTS.map((fact) => (
            <div key={fact.label} className="border border-hair p-4 rounded-2xl bg-[#181818]/90">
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
            <div key={project.id} className="border border-hair flex flex-col p-2 rounded-2xl bg-[#181818]/90">
              <Link href={`/projects/${project.id}`} tabIndex={-1} aria-hidden="true" className="block aspect-video overflow-hidden rounded-lg bg-hover">
                <img src={project.bannerImg} alt="" loading="lazy" className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col px-2 pt-3 pb-1">
                <h3 className="text-base font-bold text-white tracking-tight">
                  <Link href={`/projects/${project.id}`} className="hover:underline underline-offset-4">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-400 leading-relaxed">{project.subtitle}</p>
                <p className="mt-2 text-xs text-gray-400">{project.tags.slice(0, 4).join(' · ')}</p>
                <div className="mt-auto flex gap-4 pt-3 text-xs font-semibold text-gray-200">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`} className="touch inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                      Live site <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`} className="touch inline-flex items-center gap-1.5 hover:underline underline-offset-4">
                      GitHub <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <ViewAllLink href="/projects" label="View All Projects" />
      </Section>

      <Section title="Writing" delay={6}>
        <BlogFeedList items={posts} headingLevel="h3" delayStepIndex={6} className="" />
        <ViewAllLink href="/blogs" label="View All Posts" />
      </Section>

      <Section title="Skills" delay={7}>
        <dl className="space-y-4">
          {SKILL_GROUPS.map((skill) => (
            <div key={skill.id} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
              <dt className="sm:w-24 shrink-0 text-xs sm:text-sm text-gray-400 sm:pt-1.5">{skill.name}</dt>
              <dd className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl bg-[#222222] text-xs sm:text-sm font-medium text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Wins and community" delay={8}>
        <ul className="space-y-4">
          {ACHIEVEMENTS.map((win) => (
            <li key={win.id}>
              <h3 className="text-base font-bold text-white tracking-tight">{win.title}</h3>
              <p className="text-xs sm:text-sm text-gray-400">{win.event}</p>
            </li>
          ))}
          {community.map((role) => (
            <li key={role.id}>
              <h3 className="text-base font-bold text-white tracking-tight">{role.title}</h3>
              <p className="text-xs sm:text-sm text-gray-400">{role.company} · {role.dates}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Let's talk" delay={9}>
        <p className="text-sm sm:text-base text-gray-300">
          Send me the role or project and a bit about your team.
        </p>
      </Section>

      <p className="text-sm text-gray-400">
        More: <Link href="/skills" className="underline underline-offset-4">skills</Link>,{' '}
        <Link href="/publications" className="underline underline-offset-4">publications</Link> and the{' '}
        <Link href="/media" className="underline underline-offset-4">media kit</Link>.
      </p>

      <div className="-mx-4 sm:-mx-6">
        <ContactAndSignature />
      </div>
    </div>
  );
}
