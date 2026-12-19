/** One block of the home page: a serif title closed by the accent square. */
export default function Section({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="reveal mx-auto max-w-3xl px-4 py-7 sm:px-6">
      {title && <h2 className="dot mb-4 scroll-mt-24 font-display text-[2.5rem] leading-none text-ink">{title}</h2>}
      {children}
    </section>
  );
}
