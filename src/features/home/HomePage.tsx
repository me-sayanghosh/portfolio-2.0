'use client';

import HeroSection from './components/HeroSection';
import HomeAboutSection from './components/HomeAboutSection';
import HomeEducationSection from './components/HomeEducationSection';
import HomeProjectsSection from './components/HomeProjectsSection';
import HomeBlogSection from './components/HomeBlogSection';
import HomeExperienceSection from './components/HomeExperienceSection';
import HomeAchievementsSection from './components/HomeAchievementsSection';
import { ContactAndSignature } from '../contact';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <HomeAboutSection />
      <HomeExperienceSection />
      <HomeProjectsSection />
      <HomeBlogSection />
      <HomeEducationSection />
      <HomeAchievementsSection />
      <ContactAndSignature />
    </div>
  );
}
