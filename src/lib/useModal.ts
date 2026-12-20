import { useEffect, useRef } from 'react';

/** While a popup is open: Escape closes it and the page behind stays still. */
export function useModal(open: boolean, close: () => void) {
  const latest = useRef(close);
  latest.current = close;

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && latest.current();
    root.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('modal', { detail: true }));
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      window.dispatchEvent(new CustomEvent('modal', { detail: false }));
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
}
