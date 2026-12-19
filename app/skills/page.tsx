import type { Metadata } from 'next';
import PageJsonLd from '../../src/components/JsonLd';
import PageShell, { SectionHeading } from '../../src/components/PageShell';
import { SKILL_GROUPS } from '../../src/lib/data/skills';
import { createPageMetadata } from '../../src/lib/metadata';

const description = 'The languages, frameworks and tools I build with.';

export const metadata: Metadata = createPageMetadata({ title: 'Skills', description, path: '/skills' });

export default function SkillsRoute() {
  return (
    <PageShell crumb="Skills" title="Skills" description={description}>
      <PageJsonLd path="/skills" name="Skills" description={description} />
      <nav aria-label="Skill groups" className="flex flex-wrap gap-2 mb-8">
        {SKILL_GROUPS.map((group) => (
          <a key={group.id} href={`#${group.id}`} className="px-3 py-1 rounded-full border border-white/15 text-xs text-gray-300 hover:border-white/40">
            {group.name} · {group.items.length}
          </a>
        ))}
      </nav>
      <div className="space-y-10">
        {SKILL_GROUPS.map((group) => (
          <section key={group.id}>
            <SectionHeading id={group.id}>{group.name}</SectionHeading>
            <p className="text-sm text-gray-400 mb-4">{group.summary}</p>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="px-3 py-1.5 rounded-xl bg-[#222222] border border-[#333333] text-sm font-medium text-gray-300">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
