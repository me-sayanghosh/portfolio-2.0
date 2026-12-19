import Link from 'next/link';
import { SectionHeading } from '../../../components/PageShell';
import { SKILL_GROUPS } from '../../../lib/data/skills';

export default function AboutToolbox() {
  return (
    <section className="pt-6">
      <SectionHeading>Toolbox</SectionHeading>
      <div className="flex flex-wrap gap-2">
        {SKILL_GROUPS.map((group) => (
          <Link key={group.id} href={`/skills#${group.id}`} className="px-4 py-2 rounded-xl bg-[#222222] border border-[#333333] text-sm text-gray-300 hover:border-white/30">
            {group.name} · {group.items.length}
          </Link>
        ))}
      </div>
    </section>
  );
}
