'use client';

import { useEffect, useState } from 'react';
import CountUp from '../../../components/CountUp';
import { SectionHeading } from '../../../components/PageShell';
import { contributionStats } from '../../../lib/contributions';
import { GITHUB_USER } from '../../../lib/github';

export default function AboutNumbers() {
  const [stats, setStats] = useState<ReturnType<typeof contributionStats> | null>(null);

  useEffect(() => {
    fetch(`/api/github/contributions?username=${GITHUB_USER}&year=last`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setStats(contributionStats(data.contributions));
      })
      .catch(() => {});
  }, []);

  if (!stats) return null;

  const items = [
    { label: 'Contributions, 12 months', value: stats.total, unit: '' },
    { label: 'Longest streak', value: stats.longest, unit: ' days' },
    { label: 'Current streak', value: stats.current, unit: ' days' },
    { label: stats.best ? `Best day, ${stats.best.date}` : 'Best day', value: stats.best?.count ?? 0, unit: '' },
  ];

  return (
    <section className="pt-6">
      <SectionHeading>Numbers</SectionHeading>
      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map((item) => (
          <div key={item.label} className="tile p-4">
            <dd className="text-2xl font-bold text-ink"><CountUp value={item.value} />{item.unit}</dd>
            <dt className="mt-1 text-xs text-muted">{item.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
