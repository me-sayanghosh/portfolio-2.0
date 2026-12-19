import { SectionHeading } from '../../../components/PageShell';
import { PROFILE } from '../../../lib/profile';

export default function AboutNow() {
  return (
    <section className="pt-6">
      <SectionHeading>Now</SectionHeading>
      <ul className="space-y-2 text-sm text-gray-300">
        <li>Working as {PROFILE.role} at {PROFILE.company}.</li>
        <li>B.Tech in Computer Science, JIS College of Engineering, 2023 - 2027.</li>
        <li>Shipping Brrrdock, a Mac menu bar app.</li>
        <li>Based in {PROFILE.location} ({PROFILE.timezone}).</li>
      </ul>
    </section>
  );
}
