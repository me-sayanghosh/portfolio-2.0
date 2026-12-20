export interface ArchitectureItem {
  name: string;
  tech: string;
}

export interface ApiEndpointItem {
  method: string;
  path: string;
  desc: string;
}

export interface Project {
  id: string;
  title: string;
  tag: 'Web' | 'Developer Tools' | 'Analytics' | 'Desktop';
  subtitle: string;
  bannerImg: string;
  logoImg?: string;
  icon: string;
  tags: string[];
  overview: string;
  features: string[];
  architecture?: ArchitectureItem[];
  apiEndpoints?: ApiEndpointItem[];
  setupGuide?: string[];
  live?: string;
  github?: string;
}

export const projectsData: Project[] = [
  {
    id: 'brrrdock',
    title: 'Brrrdock',
    tag: 'Desktop',
    subtitle: "Snow that lands on your Mac's windows and Dock.",
    bannerImg: '/assets/brrrdock-thumb.jpg',
    logoImg: '/assets/brrrdock-logo.png',
    icon: '❄️',
    tags: ['macOS', 'Swift', 'Menu bar app'],
    overview: 'Brrrdock is a free menu bar app for macOS 13 or later that draws winter over whatever you are doing. Snow settles on your windows and Dock, elves clear the drifts, Santa flies your messages and lights hang along the top. Clicks pass straight through.',
    features: [
      'Snow settles on windows and the Dock, and tumbles off when a window moves.',
      'Santa drives along the Dock or flies past towing your message.',
      'Light strings, penguins on your windows and a snowman that builds himself.',
      'A snow timer for focus sessions and an Advent calendar.',
      'A brrrdock:// link that scripts can open, for example to announce a passed build.',
      'Hides during calls and full-screen video. No account.',
    ],
    setupGuide: ['curl -fsSL https://brrrdock.pages.dev/install.sh | sh'],
    github: 'https://github.com/me-sayanghosh/brrrdock-releases',
    live: 'https://brrrdock.pages.dev/',
  },
  {
    id: 'multigravity',
    title: 'MultiGravity',
    tag: 'Developer Tools',
    subtitle: 'Run Antigravity agents on several accounts side by side, from one desktop app.',
    bannerImg: '/assets/multigravity-preview.png',
    logoImg: '/assets/multigravity-logo.svg',
    icon: '🪐',
    tags: ['Desktop app', 'macOS', 'Windows', 'Linux', 'React', 'TypeScript'],
    overview: 'MultiGravity is a desktop app for running Antigravity CLI agents in parallel, with failover between your own accounts. It needs the Antigravity CLI (agy).',
    features: [
      'Agents running on several accounts side by side.',
      'Failover between your own accounts.',
      'Builds for macOS (Apple silicon), Windows and Linux, each release with SHA-256 checksums.',
      'Update checks from inside the app.',
    ],
    github: 'https://github.com/me-sayanghosh/multigravity-releases',
    live: 'https://multigravity.space',
  },
  {
    id: 'droptalk',
    title: 'DropTalk',
    tag: 'Web',
    subtitle: 'Real-time encrypted chat workspace with E2EE, AI summaries, threaded replies, and presence mapping.',
    bannerImg: '/assets/droptalk-banner.webp',
    logoImg: '/assets/droptalk-logo.webp',
    icon: '💬',
    tags: ['React', 'Vite', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'Redis', 'Gemini AI', 'JWT', 'WebCrypto API'],
    overview: 'DropTalk is a real-time chat app built with React (Vite), Node.js (Express), Socket.IO, MongoDB and Redis. It has end-to-end RSA/AES encryption, Gemini summaries and reply suggestions, threaded replies, presence, role-based moderation and offline message queueing.',
    features: [
      'E2EE RSA-OAEP Encryption: Client-side key generation with server-side public key distribution so no plaintext crosses the wire.',
      'Real-Time Socket Sync: Instant WebSocket broadcasts via Socket.IO with Redis adapter for multi-instance scaling.',
      'Gemini AI Copilot: AI-powered conversation summaries and smart reply suggestions powered by Google Gemini.',
      'Threaded Replies & Read Receipts: Full thread support with delivery and read receipt tracking.',
      'Real-Time Presence Map: Live user presence heartbeat tracking with Redis-backed online/offline states.',
      'Role-Based Moderation: Kick, ban, mute, and role elevation controls for room administrators.',
      'Offline Message Queueing: Messages queued for offline users and synced on reconnect via backfill.'
    ],
    architecture: [
      { name: 'Backend Pipeline', tech: 'Node.js, Express, Socket.IO, MongoDB + Mongoose, Redis, JWT, bcryptjs' },
      { name: 'Frontend Suite', tech: 'React, Vite, Socket.IO-client, WebCrypto API, custom glassmorphism UI' },
      { name: 'AI & Encryption', tech: 'Google Gemini AI (summaries & suggestions), RSA-OAEP + AES-GCM E2EE' }
    ],
    apiEndpoints: [
      { method: 'POST', path: '/api/auth/register', desc: 'Register user & generate E2EE key pair' },
      { method: 'POST', path: '/api/auth/login', desc: 'Authenticate user & issue JWT session' },
      { method: 'GET', path: '/api/keys/:userId', desc: 'Fetch public key for E2EE handshake' },
      { method: 'POST', path: '/api/rooms', desc: 'Create a new chat room' },
      { method: 'GET', path: '/api/messages/:roomId', desc: 'Backfill message history for a room' },
      { method: 'POST', path: '/api/ai/summarize', desc: 'Generate Gemini AI conversation summary' }
    ],
    setupGuide: [
      'git clone https://github.com/me-sayanghosh/DropTalk',
      'cd DropTalk/server && npm install && npm run dev',
      'cd ../client && npm install && npm run dev'
    ],
    github: 'https://github.com/me-sayanghosh/DropTalk',
    live: 'https://drop-talk.vercel.app/',
  },
  {
    id: 'hoopit',
    title: 'Hoopit',
    tag: 'Web',
    subtitle: 'A full-stack URL shortener with real-time analytics, folder organization, and geolocation tracking.',
    bannerImg: '/assets/hoopit-banner.webp',
    logoImg: '/assets/hoopit-logo.webp',
    icon: '🔗',
    tags: ['Node.js', 'Express', 'React 19', 'Vite', 'MongoDB', 'Mongoose', 'JWT', 'geoip-lite', 'Leaflet', 'Tailwind CSS'],
    overview: 'Hoopit is a URL shortener built with Node.js, Express, React and Vite. Its dashboard tracks clicks, devices, browsers, referrers and location in real time.',
    features: [
      'Shorten & Custom Aliases: Turn long URLs into clean links with optional custom alias support.',
      'Folder Organization: Group links into structured folders for easy management.',
      'Analytics: Track clicks by device, browser, country, city, referrer, and timestamp.',
      'Interactive Map Visualization: Pinpoint visitor click origins on an interactive map powered by Leaflet.',
      'Secure Authentication: Cookie-based session handling with JWT-protected dashboard routes.',
      'Location Tracking: IP-based geolocation via edge headers or geoip-lite.'
    ],
    architecture: [
      { name: 'Backend Pipeline', tech: 'Node.js + Express, MongoDB + Mongoose, JWT + cookie-parser' },
      { name: 'Frontend Suite', tech: 'React 19 + Vite, React Router, Axios, Tailwind CSS' },
      { name: 'Analytics & Geolocation', tech: 'geoip-lite, UAParser, Leaflet / react-leaflet' }
    ],
    apiEndpoints: [
      { method: 'POST', path: '/api/auth/register', desc: 'Register a new user account' },
      { method: 'POST', path: '/api/auth/login', desc: 'Authenticate user & issue JWT' },
      { method: 'POST', path: '/api/create', desc: 'Create a new short URL with optional alias' },
      { method: 'GET', path: '/r/:shortCode', desc: 'Redirect to original URL & log click metadata' },
      { method: 'GET', path: '/api/user/analytics/:shortUrl', desc: 'Fetch click analytics for a specific URL' },
      { method: 'POST', path: '/api/folder', desc: 'Create a new link organization folder' }
    ],
    setupGuide: [
      'git clone https://github.com/me-sayanghosh/Hoopit',
      'cd Hoopit/Backend && npm install && npm run dev',
      'cd ../Frontend && npm install && npm run dev'
    ],
    github: 'https://github.com/me-sayanghosh/Hoopit',
    live: 'https://hoopit.vercel.app/',
  },
  {
    id: 'prepdost',
    title: 'PrepDost',
    tag: 'Web',
    subtitle: 'AI-powered interview preparation platform built with MERN + Gemini AI.',
    bannerImg: '/assets/prepdost-banner.webp',
    logoImg: '/assets/prepdost-logo.webp',
    icon: '🎓',
    tags: ['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'Gemini AI', 'JWT', 'Multer', 'pdf-parse', 'Vite', 'Sass', 'Nodemailer'],
    overview: 'PrepDost helps job seekers prepare for technical and behavioral interviews by generating structured AI interview reports from PDF resume uploads, self-declarations, and job descriptions using Google Gemini AI.',
    features: [
      'Authentication: Register, login, logout, protected routes, and JWT-based session flow.',
      'Password Recovery: Forgot password, verify reset code, and reset password via SMTP Nodemailer.',
      'AI Interview Analysis: Upload PDF resume + context to generate AI-powered interview reports via Google Gemini SDK.',
      'Report History: Fetch all reports and open detailed report by interview ID in private dashboard.',
      'Full Stack MERN Architecture: React 19 frontend, Express 5 backend, and MongoDB Atlas persistence.'
    ],
    architecture: [
      { name: 'Backend Pipeline', tech: 'Node.js, Express 5, MongoDB + Mongoose, Google Gemini SDK, Multer + pdf-parse' },
      { name: 'Frontend Suite', tech: 'React 19, React Router, Axios, Sass, Vite' },
      { name: 'Auth & Email', tech: 'JWT + bcryptjs, Nodemailer SMTP' }
    ],
    apiEndpoints: [
      { method: 'POST', path: '/api/auth/register', desc: 'Register a new user account' },
      { method: 'POST', path: '/api/auth/login', desc: 'Authenticate user & issue JWT' },
      { method: 'POST', path: '/api/auth/forgot-password', desc: 'Send password reset verification code via email' },
      { method: 'POST', path: '/api/interview/generate-report', desc: 'Upload PDF resume & generate AI interview report' },
      { method: 'GET', path: '/api/interview', desc: 'Fetch user interview report history' },
      { method: 'GET', path: '/api/interview/report/:interviewId', desc: 'Fetch single interview report details' }
    ],
    setupGuide: [
      'git clone https://github.com/me-sayanghosh/PrepDost.git',
      'cd PrepDost/Backend && npm install && npm run dev',
      'cd ../Frontend && npm install && npm run dev'
    ],
    github: 'https://github.com/me-sayanghosh/PrepDost',
    live: 'https://prep-dost.vercel.app'
  },
  {
    id: 'codereviewer-ai',
    title: 'CodeReviewer AI',
    tag: 'Developer Tools',
    subtitle: 'Full-stack AI code review web app that analyzes submitted code and returns structured feedback with verdicts, scores, and refactored code.',
    bannerImg: '/assets/codereviewer-banner.webp',
    logoImg: '/assets/codereviewer-logo.webp',
    icon: '🤖',
    tags: ['React 19', 'Vite', 'Node.js', 'Express', '@google/genai', 'Gemini 2.5 Flash', 'GSAP', 'Axios', 'React Router'],
    overview: 'CodeReviewer is an AI code review app built with React 19 and Express. It reports on bugs, security, performance and style, returns refactored code, and gives a 0-100 risk score with a PASS, WARN or FAIL verdict.',
    features: [
      'Structured Feedback Sections: Detailed analysis breakdown across Bugs, Security, Performance, Code Style, and Refactored Code.',
      'Verdict & Scoring Engine: Automated PASS, WARN, and FAIL verdicts paired with granular scores out of 100.',
      'Smart Language Directive Parsing: Auto-detects programming languages via payload tags or first-line comment directives (/python, /c++, lang=java).',
      'Interactive Review Workspace: Real-time code paste workspace with parsed section views and readable syntax output.',
      'API Error Handling: Backend validation, quota handling (429) and service fallback.'
    ],
    architecture: [
      { name: 'Backend Pipeline', tech: 'Node.js, Express, @google/genai SDK, Gemini 2.5 Flash, dotenv, cors' },
      { name: 'Frontend Suite', tech: 'React 19, Vite, React Router, Axios, GSAP' },
      { name: 'AI Engine', tech: 'Google Gemini AI REST API, Language Directive Lexer' }
    ],
    apiEndpoints: [
      { method: 'POST', path: '/ai/ai-review', desc: 'Submit code payload for real-time AI code review analysis & verdict' }
    ],
    setupGuide: [
      'git clone https://github.com/me-sayanghosh/CodeReviewer.git',
      'cd CodeReviewer/Backend && npm install && npm start',
      'cd ../Frontend && npm install && npm run dev'
    ],
    github: 'https://github.com/me-sayanghosh/CodeReviewer',
    live: 'https://code-reviewer-chi-cyan.vercel.app/',
  },
  {
    id: 'veritas-weather',
    title: 'Veritas AI Weather Engine',
    tag: 'Analytics',
    subtitle: 'Interactive weather forecast dashboard with 7-day charts and atmospheric metrics.',
    bannerImg: '/assets/b91090124f830732de45724a6f591436543ed934.webp',
    icon: '🌧️',
    tags: ['React', 'Chart.js', 'Framer Motion', 'TailwindCSS'],
    overview: 'Veritas AI is a weather dashboard with interactive charts, a 7-day forecast and atmospheric pressure readings.',
    features: [
      'Interactive meteorological data visualization using Chart.js & Framer Motion.',
      'Geolocation-based 7-day weather forecasting.',
      'Fast client-side caching & responsive UI.'
    ],
    github: 'https://github.com/me-sayanghosh/veritas-ai',
    live: 'https://veritas-ai-tau.vercel.app',
  }
];

export const FEATURED_PROJECT_IDS = ['brrrdock', 'multigravity', 'droptalk'];

export const featuredProjects = FEATURED_PROJECT_IDS.map((id) => projectsData.find((p) => p.id === id)!);
