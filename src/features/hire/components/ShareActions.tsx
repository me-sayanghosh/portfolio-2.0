'use client';

import { useEffect, useState } from 'react';
import { Check, Link as LinkIcon, Share2 } from 'lucide-react';
import { BASE_URL } from '../../../lib/jsonLd';
import { useCopyToClipboard } from '../../../lib/useCopyToClipboard';

const HIRE_URL = `${BASE_URL}/hire`;

const BUTTON_CLASS =
  'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-[#222222] text-xs sm:text-sm font-medium text-gray-300 hover:text-white hover:border-white/30 active:scale-95 transition-all cursor-pointer';

export default function ShareActions() {
  const { copiedKey, copy } = useCopyToClipboard();
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const share = () => {
    // Rejects when the visitor closes the share sheet.
    navigator.share({ title: 'Hire Sayan Ghosh', url: HIRE_URL }).catch(() => {});
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button type="button" onClick={() => copy(HIRE_URL, true)} className={BUTTON_CLASS}>
        {copiedKey ? <Check className="w-4 h-4 text-emerald-500" /> : <LinkIcon className="w-4 h-4" />}
        <span aria-live="polite">{copiedKey ? 'Link copied' : 'Copy link'}</span>
      </button>
      {canShare && (
        <button type="button" onClick={share} className={BUTTON_CLASS}>
          <Share2 className="w-4 h-4" />
          Share
        </button>
      )}
    </div>
  );
}
