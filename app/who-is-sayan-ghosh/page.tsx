import type { Metadata } from 'next';
import Link from 'next/link';
import PageJsonLd from '../../src/components/JsonLd';
import PageShell from '../../src/components/PageShell';
import { CONTACT_EMAIL } from '../../src/lib/constants';
import { createPageMetadata } from '../../src/lib/metadata';

const description = 'A short biography of Sayan Ghosh, full-stack developer from Kalyani, India.';

export const metadata: Metadata = createPageMetadata({ title: 'Who is Sayan Ghosh', description, path: '/who-is-sayan-ghosh', ogType: 'profile' });

const LINK = 'underline underline-offset-4';

export default function WhoRoute() {
  return (
    <PageShell crumb="Who is Sayan" title="Who is Sayan Ghosh" description={description}>
      <PageJsonLd path="/who-is-sayan-ghosh" name="Who is Sayan Ghosh" description={description} />
      <div className="space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed">
        <p>
          Sayan Ghosh is a full-stack developer based in Kalyani, West Bengal. He works as an Associate Software Engineer at
          RealAI Solutions and studies Computer Science at JIS College of Engineering.
        </p>
        <p>
          Before RealAI he interned at PHICSIT InfoTech, working on Open Source Connect, and at Sewakunj Technologies. He also
          takes on freelance web work and helps run events at DevDotCommunity.
        </p>
        <p>
          His projects include <Link href="/projects/brrrdock" className={LINK}>Brrrdock</Link>,{' '}
          <Link href="/projects/multigravity" className={LINK}>MultiGravity</Link>,{' '}
          <Link href="/projects/droptalk" className={LINK}>DropTalk</Link> and{' '}
          <Link href="/projects/prepdost" className={LINK}>PrepDost</Link>. In hackathons he has been a JISTECH winner, a GeeksforGeeks
          HackFest finalist and first runner-up at App-e-teaser.
        </p>
        <p>
          The quickest way to reach him is <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>email</a>. The details are on the{' '}
          <Link href="/about" className={LINK}>about page</Link> and the <Link href="/hire" className={LINK}>hire page</Link>.
        </p>
      </div>
    </PageShell>
  );
}
