'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjects } from '../../projects/data/projectsData';
import Section from '../../../components/ui/section';
import { ViewAllLink } from '../../../components/ui/view-all-link';

export default function HomeProjectsSection() {
  return (
    <Section title="Projects">
      <ul className="space-y-4">
        {featuredProjects.map((project) => (
          <li key={project.id}>
            <Link href={`/projects/${project.id}`} className="tile group flex items-center gap-4 p-2.5 pr-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-hover to-accent/25 text-3xl transition duration-300 group-hover:-rotate-3 group-hover:scale-105">
                {project.logoImg ? <img src={project.logoImg} alt="" className="h-full w-full object-contain p-1.5" /> : project.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-ink">{project.title}</h3>
                  <span className="rounded-full border border-line px-2 text-[10px] font-medium text-muted">{project.tag}</span>
                </span>
                <span className="line-clamp-2 text-sm text-muted">{project.subtitle}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 -translate-x-2 text-accent opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
      <ViewAllLink href="/projects" label="View All Projects" />
    </Section>
  );
}
