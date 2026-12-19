'use client';

import { Check, Rss } from 'lucide-react';
import { BASE_URL } from '../../../lib/jsonLd';
import { SOCIAL_LINKS } from '../../../lib/constants';
import { useCopyToClipboard } from '../../../lib/useCopyToClipboard';

const FEED = `${BASE_URL}/feed.xml`;
const BUTTON = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-[#222222] text-xs text-gray-300 hover:border-white/40 cursor-pointer';

export default function SubscribeBox() {
  const { copiedKey, copy } = useCopyToClipboard();

  return (
    <section className="my-10 p-5 rounded-2xl border border-white/10 bg-[#181818]">
      <h2 className="text-lg font-bold text-white">Follow along</h2>
      <p className="text-sm text-gray-400 mt-1 mb-3">Subscribe in any RSS reader or follow on X.</p>
      <div className="flex flex-wrap gap-2">
        <a href="/feed.xml" className={BUTTON}><Rss className="w-3.5 h-3.5" />RSS feed</a>
        <button type="button" onClick={() => copy(FEED, true)} className={BUTTON}>
          {copiedKey && <Check className="w-3.5 h-3.5 text-emerald-500" />}
          {copiedKey ? 'Copied' : 'Copy feed URL'}
        </button>
        <a href={SOCIAL_LINKS.find((l) => l.id === 'x')!.href} target="_blank" rel="noopener noreferrer" className={BUTTON}>Follow on X</a>
      </div>
    </section>
  );
}
