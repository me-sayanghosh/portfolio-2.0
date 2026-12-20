import Link from 'next/link';
import { SectionHeading } from '../../../components/PageShell';
import { SKILL_GROUPS } from '../../../lib/data/skills';

export default function AboutToolbox() {
  return (
    <section className="pt-6">
      <SectionHeading>Toolbox</SectionHeading>
      <dl className="space-y-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.id} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            <dt className="w-28 shrink-0 pt-1">
              <Link href={`/skills#${group.id}`} className="kicker inline-block py-1 hover:text-ink">{group.name}</Link>
            </dt>
            <dd data-chips className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={String(item)} className="rounded-lg border border-line bg-card px-2.5 py-1 text-xs font-medium text-ink">{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
