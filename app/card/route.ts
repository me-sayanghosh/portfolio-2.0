import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../src/lib/constants';
import { BASE_URL } from '../../src/lib/jsonLd';
import { PROFILE } from '../../src/lib/profile';

export const dynamic = 'force-static';

// A plain text business card: curl <site>/card
export function GET() {
  const links = SOCIAL_LINKS.filter((l) => l.id !== 'email').map((l) => `  ${l.shortLabel.padEnd(13)}${l.href}`);
  const card = [
    '',
    `  ${PROFILE.name}`,
    `  ${PROFILE.role}, ${PROFILE.company}`,
    `  ${PROFILE.location}`,
    '',
    `  ${PROFILE.headline}`,
    '',
    `  ${'Site'.padEnd(13)}${BASE_URL}`,
    `  ${'Email'.padEnd(13)}${CONTACT_EMAIL}`,
    ...links,
    '',
  ].join('\n');

  return new Response(card, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
