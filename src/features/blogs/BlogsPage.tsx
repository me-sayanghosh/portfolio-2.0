'use client';

import { useState } from 'react';
import { blogsData } from './data/blogsData';
import BlurFade, { BLUR_FADE_DELAY } from '../../components/ui/blur-fade';
import PageShell from '../../components/PageShell';
import BlogFeedList from './components/BlogFeedList';

const countOf = (tag: string) => blogsData.filter((b) => b.tags.includes(tag)).length;
const TAGS = [...new Set(blogsData.flatMap((b) => b.tags))].sort((a, b) => countOf(b) - countOf(a));
const TOP = 7;

export default function BlogsPage() {
  const [tag, setTag] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const shown = tag ? blogsData.filter((b) => b.tags.includes(tag)) : blogsData;

  const chips = all ? TAGS : TAGS.slice(0, TOP);
  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1 text-xs font-medium transition active:scale-95 ${on ? 'border-accent bg-accent/10 text-ink' : 'border-line text-muted hover:border-muted/60 hover:text-ink'}`;

  return (
    <PageShell crumb="Blog" title="Blog" description="Posts about Python, AI workflows and web systems.">
      <div role="group" aria-label="Filter posts by tag" className="mb-5 flex flex-wrap gap-2">
        {[null, ...chips].map((t) => (
          <button key={t ?? 'all'} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={chip(tag === t)}>
            {t ?? 'All'} <span className="opacity-60">{t ? countOf(t) : blogsData.length}</span>
          </button>
        ))}
        <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)} className="px-2 py-1 text-xs font-semibold text-ink underline decoration-dashed underline-offset-4">
          {all ? 'Fewer tags' : `${TAGS.length - TOP} more`}
        </button>
      </div>

      <BlogFeedList key={tag ?? 'all'} items={shown} headingLevel="h2" delayStepIndex={2} />
    </PageShell>
  );
}
