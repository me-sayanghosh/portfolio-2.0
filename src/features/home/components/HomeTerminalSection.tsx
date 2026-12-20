'use client';

import { Check, Copy } from 'lucide-react';
import { BASE_URL } from '../../../lib/jsonLd';
import { useCopyToClipboard } from '../../../lib/useCopyToClipboard';
import Section from '../../../components/ui/section';

const COMMAND = `curl ${BASE_URL}/card`;

export default function HomeTerminalSection() {
  const { copiedKey, copy } = useCopyToClipboard();

  return (
    <Section title="This Isn't All">
      <div className="flex flex-col items-center pb-8">
        <svg aria-hidden="true" viewBox="0 0 120 80" className="doodle h-20 w-28 -translate-x-20 text-muted" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path className="trail" d="M14 4C16 24 34 42 56 36C76 30 74 8 60 12C44 18 44 58 100 68" />
          <path d="M90 60L103 68L90 75" />
        </svg>
        <p className="mb-3 text-sm text-muted">Run this in your terminal:</p>
        <button type="button" onClick={() => copy(COMMAND, true)} className="group flex max-w-full items-center gap-3 rounded-md border border-line bg-card px-3 py-3 font-mono text-xs sm:px-5 font-semibold text-ink transition hover:border-accent sm:text-base">
          <span className="min-w-0 break-words text-left">
            curl <span className="inline-block max-w-full break-all">{BASE_URL}/card</span>
          </span>
          {copiedKey ? <Check className="h-4 w-4 shrink-0 text-accent" /> : <Copy className="h-4 w-4 shrink-0 text-muted group-hover:text-ink" />}
        </button>
        <span role="status" className="mt-2 h-4 text-xs text-accent">{copiedKey ? 'Copied to clipboard' : ''}</span>
      </div>
    </Section>
  );
}
