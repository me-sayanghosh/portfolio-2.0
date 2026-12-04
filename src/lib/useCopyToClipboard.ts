'use client';

import { useEffect, useRef, useState } from 'react';

export function useCopyToClipboard<T = boolean>(timeoutMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<T | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = (text: string, key: T) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedKey(null), timeoutMs);
  };

  return { copiedKey, copy };
}
