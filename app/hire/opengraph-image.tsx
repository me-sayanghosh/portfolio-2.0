import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'Hire Sayan Ghosh, full-stack developer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  const photo = await readFile(join(process.cwd(), 'public/assets/hero-portrait.jpg'));

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#121212',
          padding: '64px 72px',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '660px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '26px', color: '#d4d4d8' }}>
            <div style={{ display: 'flex', width: '14px', height: '14px', borderRadius: '9999px', backgroundColor: '#10b981' }} />
            <span>Open for new projects</span>
          </div>
          <div style={{ display: 'flex', fontSize: '76px', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            Hire Sayan Ghosh
          </div>
          <div style={{ display: 'flex', fontSize: '32px', color: '#a1a1aa', lineHeight: 1.4 }}>
            Full-stack developer building web apps, backend APIs and AI tools.
          </div>
          <div style={{ display: 'flex', fontSize: '26px', color: '#f59e0b' }}>thesayan.vercel.app/hire</div>
        </div>

        <img
          src={`data:image/jpeg;base64,${photo.toString('base64')}`}
          alt=""
          width={340}
          height={453}
          style={{ borderRadius: '32px', border: '1px solid rgba(255, 255, 255, 0.15)' }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
