'use client';

import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import { experiencesData } from '../../experience/data/experiencesData';
import Section from '../../../components/ui/section';
import { ViewAllLink } from '../../../components/ui/view-all-link';

export default function HomeExperienceSection() {
  return (
    <Section title="Experience">
      <ul className="space-y-4">
        {experiencesData.slice(0, 3).map((exp) => (
          <li key={exp.id}>
            <Link href="/experience" className="tile group flex items-center gap-4 p-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded bg-black">
                {exp.logo ? <img src={exp.logo} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-110" /> : <Briefcase className="h-6 w-6 text-white" />}
              </span>
              <span className="min-w-0">
                <h3 className="truncate text-lg font-bold text-ink">{exp.title}</h3>
                <span className="block truncate text-sm text-muted">{exp.company} • {exp.location}</span>
                <span className="block text-sm text-muted">{exp.dates}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ViewAllLink href="/experience" label="View All Experience" />
    </Section>
  );
}
