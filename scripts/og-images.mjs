// Draws the link preview picture of every section into public/og/.
// Run after changing a title or a picture used here:  node scripts/og-images.mjs
// Needs Google Chrome and macOS `sips`.
import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PUBLIC = resolve(import.meta.dirname, '../public');
const src = (path) => pathToFileURL(join(PUBLIC, path)).href;
const img = (path, style) => `<img src="${src(path)}" style="${style}">`;
const card = 'border-radius:22px;box-shadow:0 18px 50px rgba(0,0,0,.14);object-fit:cover;';

/** Three pictures fanned out on the right. */
const fan = (paths) =>
  paths.map((p, i) => img(p, `${card}position:absolute;width:460px;height:259px;left:${[20, 70, 120][i]}px;top:${[30, 186, 342][i]}px;transform:rotate(${[-4, 2, -2][i]}deg)`)).join('');
const portrait = (extra = '') => img('assets/hero-portrait.webp', `${card}position:absolute;width:470px;height:470px;left:80px;top:80px;${extra}`);
const rows = (items, accent) =>
  `<div style="position:absolute;left:40px;top:96px;width:510px;display:flex;flex-direction:column;gap:18px">${items
    .map(([a, b, logo]) => `<div style="display:flex;align-items:center;gap:20px;background:#fff;border-radius:22px;padding:22px 26px;box-shadow:0 10px 30px rgba(0,0,0,.08)">${logo ? img(logo, 'width:64px;height:64px;border-radius:16px;object-fit:contain;background:#fff') : `<span style="width:14px;height:14px;border-radius:99px;background:${accent}"></span>`}<span><b style="display:block;font-size:27px">${a}</b><span style="font-size:21px;color:#6b6b70">${b}</span></span></div>`)
    .join('')}</div>`;
const chips = (items, accent) =>
  `<div style="position:absolute;left:30px;top:110px;width:520px;display:flex;flex-wrap:wrap;gap:16px">${items
    .map((t, i) => `<span style="font-size:${i % 3 ? 28 : 36}px;font-weight:600;padding:16px 28px;border-radius:99px;background:${i % 4 === 0 ? accent : '#fff'};color:${i % 4 === 0 ? '#fff' : '#0b0b0c'};box-shadow:0 8px 24px rgba(0,0,0,.08)">${t}</span>`)
    .join('')}</div>`;
const bigText = (lines, accent) =>
  `<div style="position:absolute;right:70px;top:${lines.length > 1 ? 80 : 240}px;text-align:right;font-weight:800;letter-spacing:-.05em;line-height:1">${lines
    .map((l, i) => `<div style="font-size:150px;color:${i ? '#cfcfca' : accent}">${l}</div>`)
    .join('')}</div>`;

const PAGES = [
  { file: 'home', path: '', accent: '#5e740a', title: 'Sayan Ghosh', line: 'Full-stack developer building web apps, backend APIs and AI tools.', art: portrait() },
  { file: 'about', path: 'about', accent: '#d9480f', title: 'About me', line: 'How I got into code, what I build and what I do outside it.',
    art: ['mountain_polaroid', 'guitar_polaroid', 'food_polaroid', 'sayan_portrait'].map((n, i) => img(`assets/collage-elements/${n}.webp`, `position:absolute;width:${i === 3 ? 270 : 240}px;left:${[20, 320, 300, 150][i]}px;top:${[60, 80, 360, 190][i]}px;transform:rotate(${[-8, 7, -4, 2][i]}deg);filter:drop-shadow(0 16px 24px rgba(0,0,0,.18))`)).join('') },
  { file: 'projects', path: 'projects', accent: '#1668e3', title: 'Projects', line: 'Web apps, AI tools and open-source software I have built.', art: fan(['assets/brrrdock-thumb.jpg', 'assets/droptalk-banner.webp', 'assets/hoopit-banner.webp']) },
  { file: 'blogs', path: 'blogs', accent: '#5b4cf5', title: 'Blog', line: 'Posts about Python, AI workflows and web systems.', art: fan(['assets/blogs/developer-ai-trust-paradox.png', 'assets/blogs/cloud-waste-ai-finops.png', 'assets/blogs/physical-ai-edge-chips.png']) },
  { file: 'experience', path: 'experience', accent: '#0f8a5f', title: 'Experience', line: 'Jobs, internships, freelance work and community roles.',
    art: rows([['RealAI Solutions', 'Associate Software Engineer', 'assets/realai-logo.png'], ['PHICSIT InfoTech', 'SDE Intern', 'assets/phicsit-logo.webp'], ['Sewakunj Technologies', 'FullStack Developer Intern', 'assets/sewakunj-logo.webp'], ['DevDotCommunity', 'Core Member', 'assets/devdotcommunity-logo.webp']], '#0f8a5f') },
  { file: 'skills', path: 'skills', accent: '#0e7490', title: 'Skills', line: 'Frontend, backend, data, AI and the tools around them.', art: chips(['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'Gemini API'], '#0e7490') },
  { file: 'hire', path: 'hire', accent: '#0f8a5f', title: 'Hire me', line: 'Experience, projects, resume and how to reach me.',
    art: portrait() + `<span style="position:absolute;left:150px;top:520px;background:#fff;border-radius:99px;padding:16px 30px;font-size:26px;font-weight:600;box-shadow:0 12px 30px rgba(0,0,0,.14)"><span style="color:#10b981">●</span>&nbsp; Open for new projects</span>` },
  { file: 'guestbook', path: 'guestbook', accent: '#b45309', title: 'Guestbook', line: 'Leave a note so I know you were here.', art: img('assets/guestbook-og.jpg', `${card}position:absolute;width:520px;height:auto;left:30px;top:170px;transform:rotate(3deg)`) },
  { file: 'gallery', path: 'gallery', accent: '#c2255c', title: 'Gallery', line: 'Photos from hackathons, meetups and late-night builds.',
    art: [1, 2, 3, 4].map((n, i) => img(`gallery/gallery-${n}.webp`, `${card}position:absolute;width:250px;height:250px;left:${40 + (i % 2) * 270}px;top:${55 + Math.floor(i / 2) * 270}px`)).join('') },
  { file: 'publications', path: 'publications', accent: '#7048e8', title: 'Publications', line: 'Writing and open-source work, in one list.', art: rows([['Articles', 'Posts on this site'], ['DropTalk', 'on GitHub'], ['Hoopit', 'on GitHub'], ['CodeReviewer AI', 'on GitHub']], '#7048e8') },
  { file: 'speaking', path: 'speaking', accent: '#e03131', title: 'Speaking', line: 'Community work, events and invitations to speak.', art: `<div style="position:absolute;left:170px;top:30px;font:700 520px/1 Georgia,serif;color:#e03131;opacity:.9">“</div>` },
  { file: 'media', path: 'media', accent: '#495057', title: 'Media kit', line: 'Bio, profile photo and share images, ready to use.', art: portrait('transform:rotate(-3deg)') },
  { file: 'who-is-sayan-ghosh', path: 'who-is-sayan-ghosh', accent: '#1668e3', title: 'Who is<br>Sayan Ghosh?', line: 'A short answer, with the links to check it.', art: portrait('border-radius:999px') },
  { file: 'yearly-recap', path: 'yearly-recap', accent: '#e8590c', title: 'Yearly recap', line: 'What happened each year, in dated entries.', art: bigText(['2026', '2025', '2023'], '#e8590c') },
  ...['2026', '2025', '2023'].map((year) => ({ file: `yearly-recap-${year}`, path: `yearly-recap/${year}`, accent: '#e8590c', title: `${year}<br>recap`, line: `My ${year}, in dated entries.`, art: bigText([year], '#e8590c') })),
  { file: 'retrospective', path: 'retrospective', accent: '#2b8a3e', title: 'Retrospective', line: 'Looking back at what worked and what did not.',
    art: `<div style="position:absolute;left:270px;top:80px;width:8px;height:470px;border-radius:8px;background:#d8d8d3"></div>${[0, 1, 2, 3].map((i) => `<span style="position:absolute;left:250px;top:${90 + i * 140}px;width:48px;height:48px;border-radius:99px;background:${i === 3 ? '#2b8a3e' : '#fff'};border:8px solid #2b8a3e;box-sizing:border-box"></span>`).join('')}` },
];

const html = ({ accent, title, line, art, path }) => `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:linear-gradient(115deg,#fbfbf9 52%,${accent}26);color:#0b0b0c;font-family:-apple-system,"SF Pro Display",Helvetica,Arial,sans-serif}
</style>
<div style="position:absolute;left:0;top:0;bottom:0;width:14px;background:${accent}"></div>
<div style="position:absolute;left:76px;top:64px;font-size:25px;color:#6b6b70">thesayan.vercel.app${path ? `<b style="color:${accent}">/${path}</b>` : ''}</div>
<div style="position:absolute;left:76px;top:150px;bottom:140px;width:520px;display:flex;flex-direction:column;justify-content:center">
<div style="font-size:${title.length > 11 ? 72 : 96}px;font-weight:800;letter-spacing:-.035em;line-height:1.03">${title}${title.endsWith('?') ? '' : `<span style="color:${accent}">.</span>`}</div>
<div style="margin-top:26px;font-size:30px;line-height:1.4;color:#52525b">${line}</div></div>
<div style="position:absolute;left:76px;bottom:56px;display:flex;align-items:center;gap:16px;font-size:26px;font-weight:600">${img('assets/profile-avatar.webp', 'width:58px;height:58px;border-radius:99px')}Sayan Ghosh</div>
<div style="position:absolute;right:0;top:0;width:590px;height:630px">${art}</div>`;

const work = await mkdtemp(join(tmpdir(), 'og-'));
await Promise.all(
  PAGES.map(async (page) => {
    const [source, shot] = [join(work, `${page.file}.html`), join(work, `${page.file}.png`)];
    await writeFile(source, html(page));
    await run(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', '--window-size=1200,630', `--user-data-dir=${join(work, page.file)}`, `--screenshot=${shot}`, pathToFileURL(source).href], { timeout: 60_000 });
    // JPEG keeps each file small enough for chat apps to show it
    await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', shot, '--out', join(PUBLIC, 'og', `${page.file}.jpg`)]);
  }),
);
await rm(work, { recursive: true, force: true });
console.log(`${PAGES.length} preview images written to public/og`);
