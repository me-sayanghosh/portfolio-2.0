'use client';

import { useEffect, useState } from 'react';
import { GitFork, Star } from 'lucide-react';
import { GITHUB_USER, OSS_REPOS, type Repo } from '../../../lib/github';
import BlurFade, { BLUR_FADE_DELAY } from '../../../components/ui/blur-fade';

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
    <section className="py-6 max-w-4xl mx-auto px-4 sm:px-6">
      <BlurFade delay={BLUR_FADE_DELAY * 8}>
        <h2 className="font-bricolage text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">
          Open Source <span className="text-amber-500">.</span>
        </h2>
        <ul className="space-y-3">
          {PLACEHOLDERS.map((item) => {
            const counts = repos.find((r) => r.name === item.name);
            return (
              <li key={item.name} className="flex items-center gap-3 text-sm">
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:underline underline-offset-4">
                  {item.name}
                </a>
                <span aria-hidden="true" className="flex-1 border-t border-dashed border-white/15" />
                {counts && (
                  <span className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5" aria-label="Stars" />{counts.stars}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5" aria-label="Forks" />{counts.forks}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex justify-center">
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full border border-white/20 bg-[#181818] text-white text-xs sm:text-sm font-medium hover:border-white/40 transition-colors">
            Visit GitHub
          </a>
        </div>
      </BlurFade>
    </section>
  );
}
