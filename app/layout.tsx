import type { Metadata, Viewport } from 'next';
import '../src/index.css';
import { Inter, Instrument_Serif, Geist_Mono, Caveat, Bricolage_Grotesque, Plus_Jakarta_Sans, Urbanist } from 'next/font/google';
import Navbar from '../src/components/Navbar';
import Interactions from '../src/components/Interactions';
import CommandMenu from '../src/components/CommandMenu';
import Footer from '../src/components/Footer';
import Shell from '../src/components/Shell';
import SmoothScroll from '../src/components/SmoothScroll';
import { ModalProvider } from '../src/context/ModalContext';
import RegisterSW from '../src/components/RegisterSW';
import PWAInstallPrompt from '../src/components/PWAInstallPrompt';
import { ThemeProvider } from '../src/components/ThemeProvider';
import AuthProvider from '../src/components/AuthProvider';
import { BASE_URL, SITE_NAME, rootJsonLd } from '../src/lib/jsonLd';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const instrumentSerif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const heroDisplay = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-hero-display', display: 'swap' });
const heroSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-hero-sans', display: 'swap' });
const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | Full-Stack & AI Engineer`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Personal portfolio of Sayan Ghosh — Full-Stack Developer, AI Engineer, and Open-Source Builder based in Kalyani, West Bengal.',
  keywords: [
    'Sayan Ghosh',
    'Sayan',
    'Full-Stack Developer',
    'AI Engineer',
    'Software Engineer',
    'Next.js Developer',
    'React Developer',
    'TypeScript',
    'Node.js',
    'Python Developer',
    'Kalyani Developer',
    'Kolkata Software Engineer',
    'Open Source Builder',
    'DropTalk',
    'HoopIt',
    'PrepDost',
  ],
  authors: [{ name: 'Sayan Ghosh', url: BASE_URL }],
  creator: 'Sayan Ghosh',
  publisher: 'Sayan Ghosh',
  alternates: {
    canonical: BASE_URL,
    types: {
      'application/rss+xml': [{ url: `${BASE_URL}/feed.xml`, title: 'Sayan Ghosh — RSS Feed' }],
      'text/plain': [{ url: `${BASE_URL}/llms.txt`, title: 'llms.txt' }],
      'application/json': [{ url: `${BASE_URL}/knowledge.json`, title: 'Profile data' }],
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: SITE_NAME,
    title: 'Sayan Ghosh | Full-Stack & AI Engineer',
    description:
      'Full-stack developer and AI engineer building web apps, APIs, and distributed systems in Kalyani, India.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Sayan Ghosh - Full-Stack Developer & AI Engineer',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sayan Ghosh | Full-Stack & AI Engineer',
    description:
      'Full-stack developer and AI engineer building web apps, APIs, and distributed systems in Kalyani, India.',
    creator: '@SayanDev01',
    images: ['/opengraph-image'],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
    other: process.env.BING_VERIFICATION
      ? { 'msvalidate.01': process.env.BING_VERIFICATION }
      : undefined,
  },
  category: 'technology',
  classification: 'Portfolio & Engineering Blog',
  robots: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Sayan Ghosh',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ececea' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${instrumentSerif.variable} ${geistMono.variable} ${caveat.variable} ${heroDisplay.variable} ${heroSans.variable} ${urbanist.variable} min-h-screen font-sans antialiased selection:bg-accent/30`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AuthProvider>
            <RegisterSW />
            <ModalProvider>
              <SmoothScroll>
                <a href="#content" className="skip-link">Skip to content</a>
                <Navbar />
                <Shell>{children}</Shell>
                <Footer />
                <PWAInstallPrompt />
                <Interactions />
                <CommandMenu />
              </SmoothScroll>
            </ModalProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
