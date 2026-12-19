import { profileData } from '../../src/lib/profileExport';
import { textResponse } from '../../src/lib/textResponse';

export const dynamic = 'force-static';

const PAGES = ['about', 'projects', 'experience', 'skills', 'blogs', 'hire', 'publications', 'speaking', 'media', 'who-is-sayan-ghosh', 'gallery', 'guestbook', 'yearly-recap', 'retrospective'];

export function GET() {
  const p = profileData();
  return textResponse(
    [
      `# ${p.name}`, '', `> ${p.summary}`, '',
      '## Pages', ...PAGES.map((page) => `- ${p.website}/${page}`), '',
      '## Projects', ...p.projects.map((x) => `- [${x.title}](${x.url}): ${x.summary}`), '',
      '## Experience', ...p.experience.map((x) => `- ${x.title}, ${x.company} (${x.dates})`), '',
      '## Skills', ...p.skills.map((x) => `- ${x.group}: ${x.items.join(', ')}`), '',
      '## Profiles', ...p.social.map((x) => `- ${x.name}: ${x.url}`), `- Full blog text: ${p.website}/llms-full.txt`, '',
    ].join('\n')
  );
}
