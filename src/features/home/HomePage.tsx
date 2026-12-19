'use client';

import HeroSection from './components/HeroSection';
import HomeAboutSection from './components/HomeAboutSection';
import HomeEducationSection from './components/HomeEducationSection';
import HomeProjectsSection from './components/HomeProjectsSection';
import HomeBlogSection from './components/HomeBlogSection';
import HomeExperienceSection from './components/HomeExperienceSection';
import HomeOssSection from './components/HomeOssSection';
import { ConnectSection } from '../contact';
import HomeTerminalSection from './components/HomeTerminalSection';
import HomeAchievementsSection from './components/HomeAchievementsSection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <HomeAboutSection />
      <HomeProjectsSection />
      <HomeOssSection />
      <HomeExperienceSection />
      <HomeEducationSection />
      <HomeAchievementsSection />
      <HomeBlogSection />
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <ConnectSection />
      </div>
      <HomeTerminalSection />
    </div>
  );
}
