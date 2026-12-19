'use client';

import AboutMeBanner from './AboutMeBanner';
import AboutCollageSection from './AboutCollageSection';
import DirectionAwareAboutHero from '../../../components/ui/direction-aware-selection';
import AboutBentoAndCommitsSection from './AboutBentoAndCommitsSection';
import AboutNow from './AboutNow';
import AboutNumbers from './AboutNumbers';
import AboutToolbox from './AboutToolbox';
import AboutPath from './AboutPath';
import AboutOffScreen from './AboutOffScreen';
import AboutKeepReading from './AboutKeepReading';
import { Plus } from 'lucide-react';
import BlurFade, { BLUR_FADE_DELAY } from '../../../components/ui/blur-fade';
import Breadcrumb from '../../../components/ui/Breadcrumb';

const STORIES = [
  {
    title: 'How It Started: A Dangerous Curiosity',
    body: 'I didn\'t start coding because of a profound calling to change the world. I started because I discovered "Inspect Element" and realized I could temporarily change my grades on a webpage. That tiny taste of digital power quickly spiralled. Soon, I was spending late nights wondering why my JavaScript was broken, only to realize I missed a single semicolon. The frustration was real, but the dopamine hit when it finally worked? I was hooked.',
  },
  {
    title: 'Falling for the Chaos (and the Backend)',
    body: 'While making a UI look pretty is cool, I found my true love in the backend. There is something deeply satisfying about designing a clean REST API, structuring a MongoDB database, and making sure the logic is reliable. Add a 48-hour hackathon, a few energy drinks, and a team relying on my server to stay up during a live demo? That’s my happy place.',
  },
  {
    title: 'Building >> Learning',
    body: "I figured out early on that watching hours of tutorials doesn't make you a developer, building does. From engineering an AI code reviewer to a full-stack mock interview platform, I focus on creating tools that solve actual problems. If an idea requires integrating a new AI API, managing complex routing, and figuring things out on the fly, I am already on it.",
  },
  {
    title: 'My goal is simple',
    body: 'I want to join a fast-moving engineering team as a backend or full-stack intern/developer. I’ve proven I can build applications from scratch in my own workspace in Kalyani. Now, I want to graduate to writing production code, scaling systems for real users, and learning from senior engineers.',
  },
  {
    title: 'So, Why Hire Me?',
    body: "I might not come with years of corporate legacy code experience, but that also means I come with zero bad habits. I learn fast, I thrive in collaborative team environments (shoutout to the DevDotCom community), and I take ownership of the APIs I ship. If you need someone hungry to learn, ready to build, and easy to work with, let's build something together.",
  },
];

export default function AboutSection() {
  return (
    <div className="pt-3 md:pt-10 pb-16 max-w-3xl mx-auto px-4 sm:px-6">
      <h1 className="sr-only">About Sayan Ghosh — Full-Stack Developer & AI Engineer</h1>

      <BlurFade delay={BLUR_FADE_DELAY * 1}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      </BlurFade>

      <div className="space-y-6">
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <AboutMeBanner />
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <AboutCollageSection />
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="space-y-6 pt-2">
            <DirectionAwareAboutHero />

            <div className="space-y-3 text-sm sm:text-base font-normal text-neutral-600 dark:text-gray-300 leading-relaxed tracking-normal">
              <p>
                Beyond coding, <span className="text-ink font-semibold">I love communities and open source</span>. I was part of DevDotCom, a tech community of 2K+ members, and contribute to open-source projects whenever I can.
              </p>
              <p>
                I&apos;m also a hackathon enthusiast and Finalist of <span className="text-ink font-semibold">HackFest 2K26</span>. Always down to talk tech, debate an API structure, System Design, or team up on the next build.
              </p>
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <AboutBentoAndCommitsSection />
        </BlurFade>

        <div className="border-b border-line pt-4">
          {STORIES.map((story, index) => (
            <details key={story.title} open={index === 0} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3.5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-sm font-semibold text-ink sm:text-base">{story.title}</h3>
                <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-4 text-sm leading-relaxed text-muted">{story.body}</p>
            </details>
          ))}
        </div>

        <AboutNow />

        <AboutNumbers />

        <AboutToolbox />

        <AboutPath />

        <AboutOffScreen />

        <AboutKeepReading />

      </div>
    </div>
  );
}
