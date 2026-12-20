/** A short staggered entrance. Pure CSS, so content never waits for JavaScript. */
export default function BlurFade({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="stagger" style={{ animationDelay: `${Math.min(delay, 0.4)}s` }}>
      {children}
    </div>
  );
}

export const BLUR_FADE_DELAY = 0.04;
