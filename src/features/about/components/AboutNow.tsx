import { SectionHeading } from '../../../components/PageShell';
import { PROFILE } from '../../../lib/profile';

const ROWS = [
  ['Working', `${PROFILE.role} at ${PROFILE.company}`],
  ['Studying', 'B.Tech in Computer Science, JIS College of Engineering, 2023 - 2027'],
  ['Shipping', 'Brrrdock, a Mac menu bar app'],
  ['Based in', `${PROFILE.location} (${PROFILE.timezone})`],
];

export default function AboutNow() {
  return (
    <section className="pt-6">
      <SectionHeading>Now</SectionHeading>
      <dl className="border-y divide-y divide-hair border-hair ">
        {ROWS.map(([term, detail]) => (
          <div key={term} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
            <dt className="kicker w-28 shrink-0 pt-0.5">{term}</dt>
            <dd className="text-sm text-ink">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
