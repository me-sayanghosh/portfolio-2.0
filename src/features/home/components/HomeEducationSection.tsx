import Section from '../../../components/ui/section';

export default function HomeEducationSection() {
  return (
    <Section title="Education">
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <h3 className="font-bold text-ink">B.Tech in Computer Science &amp; Engineering</h3>
        <span className="font-mono text-xs text-muted">2023 - 2027</span>
      </div>
      <p className="text-sm text-muted">
        <a href="https://www.google.com/maps/search/?api=1&query=JIS+College+of+Engineering+Kalyani" target="_blank" rel="noopener noreferrer" className="prose-link">JIS College of Engineering</a>, Kalyani, West Bengal
      </p>
    </Section>
  );
}
