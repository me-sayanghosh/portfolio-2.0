'use client';

import { motion } from 'framer-motion';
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
    <motion.div
      key="home-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      <HeroSection />
      <HomeAboutSection />
      <HomeExperienceSection />
      <HomeProjectsSection />
      <HomeBlogSection />
      <HomeEducationSection />
      <HomeAchievementsSection />
      <ContactAndSignature />
    </motion.div>
  );
}
