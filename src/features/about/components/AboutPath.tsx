import { SectionHeading } from '../../../components/PageShell';
import { MILESTONES } from '../../../lib/data/timeline';

export default function AboutPath() {
  return (
    <section className="pt-6">
      <SectionHeading>Wins and path</SectionHeading>
      <ol className="divide-y divide-white/10">
        {MILESTONES.map((m) => (
          <li key={`${m.year}-${m.title}`} className="flex gap-4 py-3">
            <span className="w-12 shrink-0 text-xs text-gray-400 pt-0.5">{m.year}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">{m.title}</p>
              <p className="text-xs text-gray-400">{m.detail}</p>
            </div>
            <span className="text-xs text-gray-400">{m.kind}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
