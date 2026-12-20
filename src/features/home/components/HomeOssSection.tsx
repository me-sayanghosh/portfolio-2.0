'use client';

import { useEffect, useState } from 'react';
import { GitFork, Star } from 'lucide-react';
import { GITHUB_USER, OSS_REPOS, type Repo } from '../../../lib/github';
import Section from '../../../components/ui/section';

// Names and links render at once; star and fork counts appear when GitHub answers.
const PLACEHOLDERS = OSS_REPOS.map((name) => ({ name, url: `https://github.com/${GITHUB_USER}/${name}` }));

export default function HomeOssSection() {
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    fetch('/api/github/repos')
      .then((res) => res.json())
      .then((data) => setRepos(data.repos ?? []))
      .catch(() => {});
  }, []);

  return (
    <Section title="Open Source">
      <ul>
        {PLACEHOLDERS.map((item) => {
          const counts = repos.find((r) => r.name === item.name);
          return (
            <li key={item.name}>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 py-1 text-[15px]">
                <span className="font-medium text-ink group-hover:underline group-hover:underline-offset-4">{item.name}</span>
                <span aria-hidden="true" className="border-t border-hair border-dashed transition-colors group-hover:border-accent flex-1" />
                <span className="flex w-24 justify-end gap-4 text-sm tabular-nums text-muted group-hover:text-ink">
                  {counts && (
                    <>
                      <span className="flex items-center gap-1.5"><Star className="h-3.5 w-3.5 transition group-hover:rotate-[72deg] group-hover:text-accent" aria-label="Stars" />{counts.stars}</span>
                      <span className="flex items-center gap-1.5"><GitFork className="h-3.5 w-3.5" aria-label="Forks" />{counts.forks}</span>
                    </>
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex justify-center">
        <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" className="btn">Visit GitHub</a>
      </div>
    </Section>
  );
}
