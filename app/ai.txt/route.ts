import { profileData } from '../../src/lib/profileExport';
import { textResponse } from '../../src/lib/textResponse';

export const dynamic = 'force-static';

export function GET() {
  const p = profileData();
  return textResponse(
    [`Name: ${p.name}`, `Role: ${p.role}, ${p.company}`, `Location: ${p.location}`, `Website: ${p.website}`, `Email: ${p.email}`, '', p.summary, '', `Machine-readable profile: ${p.website}/knowledge.json`, ''].join('\n')
  );
}
