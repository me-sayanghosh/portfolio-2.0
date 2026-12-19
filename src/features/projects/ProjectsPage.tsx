'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectsData, type Project } from './data/projectsData';
import BlurFade, { BLUR_FADE_DELAY } from '../../components/ui/blur-fade';
import PageShell from '../../components/PageShell';

function Banner({ project }: { project: Project }) {
  return (
    <span className="relative block aspect-video overflow-hidden rounded-xl bg-hover">
      <img src={project.bannerImg} alt={`${project.title} preview`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="keep-dark absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">{project.tag}</span>
    </span>
  );
}

function Name({ project, large }: { project: Project; large?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      {project.logoImg ? <img src={project.logoImg} alt="" className="h-6 w-6 rounded-md object-contain" /> : <span aria-hidden="true">{project.icon}</span>}
      <h2 className={`font-bold text-ink ${large ? 'text-2xl' : 'text-base'}`}>{project.title}</h2>
    </span>
  );
}

export default function ProjectsPage() {
  const [latest, ...rest] = projectsData;

  return (
    <PageShell crumb="Projects" title="Projects" description="Web apps, AI tools, and open-source software built by Sayan Ghosh.">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <Link href={`/projects/${latest.id}`} className="tile group mb-3 grid gap-4 !rounded-2xl p-2 sm:grid-cols-5 sm:items-center">
          <span className="sm:col-span-3"><Banner project={latest} /></span>
          <span className="flex flex-col gap-2 px-2 pb-2 sm:col-span-2 sm:p-2">
            <span className="kicker">Latest build</span>
            <Name project={latest} large />
            <span className="text-sm leading-relaxed text-muted">{latest.subtitle}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-ink">
              View project <ArrowUpRight className="h-4 w-4 text-accent transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>
      </BlurFade>

      <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {rest.map((project, index) => (
          <li key={project.id}>
            <BlurFade delay={BLUR_FADE_DELAY * 2 + index * 0.04}>
              <Link href={`/projects/${project.id}`} className="tile group flex flex-col gap-3 !rounded-2xl p-2">
                <Banner project={project} />
                <span className="px-1.5 pb-1.5">
                  <Name project={project} />
                  <span className="mt-1 line-clamp-3 min-h-[3.75rem] text-[13px] leading-5 text-muted">{project.subtitle}</span>
                </span>
              </Link>
            </BlurFade>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
