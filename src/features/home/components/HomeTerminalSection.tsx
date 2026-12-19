'use client';

import { Check, Copy } from 'lucide-react';
import { BASE_URL } from '../../../lib/jsonLd';
import { useCopyToClipboard } from '../../../lib/useCopyToClipboard';

const COMMAND = `curl ${BASE_URL}/card`;

export default function HomeTerminalSection() {
  const { copiedKey, copy } = useCopyToClipboard();

  return (
    <section className="py-6 max-w-4xl mx-auto px-4 sm:px-6">
      <h2 className="font-bricolage text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
        This isn&apos;t all <span className="text-amber-500">.</span>
      </h2>
      <button
        type="button"
        onClick={() => copy(COMMAND, true)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-white/10 bg-[#181818] font-mono text-xs sm:text-sm text-gray-300 hover:border-white/30 transition-colors cursor-pointer"
      >
        <span className="truncate">$ {COMMAND}</span>
        {copiedKey ? <Check className="w-4 h-4 text-emerald-500 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
        <span className="sr-only">{copiedKey ? 'Copied' : 'Copy command'}</span>
      </button>
    </section>
  );
}
