'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Briefcase, Layers } from 'lucide-react';
import { experiencesData } from './data/experiencesData';
import { ContactAndSignature } from '../contact';
import BlurFade, { BLUR_FADE_DELAY } from '../../components/ui/blur-fade';
import Breadcrumb from '../../components/ui/Breadcrumb';
import { renderFormattedText } from '../../lib/formatText';

export default function ExperiencePage() {
  const [expandedId, setExpandedId] = useState<string | null>(experiencesData[0]?.id || 'phicsit');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.div
      key="experience-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="pt-3 sm:pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6"
    >
      <BlurFade delay={BLUR_FADE_DELAY * 1}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Experience' }]} />

        <div className="mb-6 sm:mb-8">
          <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 sm:mb-2.5">
            Experience<span className="text-amber-500">.</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400 max-w-2xl leading-relaxed font-sans">
            A detailed timeline of my engineering roles, developer internships, freelance products, and community initiatives.
          </p>
        </div>
      </BlurFade>

      <div className="divide-y divide-white/10 mb-10">
        {experiencesData.map((exp, index) => {
          const isExpanded = expandedId === exp.id;
          const FallbackIcon = exp.id === 'freelance' ? Layers : Briefcase;

          return (
            <BlurFade key={exp.id} delay={BLUR_FADE_DELAY * 2 + index * 0.04}>
              <div
                className="py-4 sm:py-5 px-2 sm:px-3 rounded-xl cursor-pointer group hover:bg-white/[0.02] transition-colors"
                onClick={() => toggleExpand(exp.id)}
              >
                <div className="flex items-center justify-between gap-3 sm:gap-4 select-none">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center shrink-0 overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
                      {exp.logo ? (
                        <img src={exp.logo} alt={exp.company} className="w-full h-full object-cover" />
                      ) : (
                        <FallbackIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="text-sm sm:text-base font-bold text-white tracking-tight truncate group-hover:text-amber-400 transition-colors">
                        {exp.title} <span className="text-gray-400 font-normal">· {exp.company}</span>
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-400 font-sans mt-0.5 truncate">
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0 text-xs sm:text-sm text-gray-400 font-sans">
                    <span className="hidden sm:inline">{exp.dates}</span>
                    <span className="sm:hidden text-xs">{exp.dates.split('-')[0]}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-amber-500 transition-transform duration-200" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 transition-transform duration-200" />
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden pl-0 sm:pl-[60px]"
                    >
                      <div className="pt-2 border-t border-white/5 space-y-3.5">
                        {exp.description && (
                          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                            {renderFormattedText(exp.description, 'experience')}
                          </p>
                        )}

                        {exp.bullets && exp.bullets.length > 0 && (
                          <ul className="space-y-2 text-xs sm:text-sm text-gray-300 font-sans list-disc list-inside leading-relaxed">
                            {exp.bullets.map((bullet, idx) => (
                              <li key={idx} className="marker:text-orange-500">
                                <span className="pl-1.5">{renderFormattedText(bullet, 'experience')}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {exp.outroDescription && (
                          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans pt-1">
                            {renderFormattedText(exp.outroDescription, 'experience')}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </BlurFade>
          );
        })}
      </div>

      <BlurFade delay={BLUR_FADE_DELAY * 3}>
        <ContactAndSignature />
      </BlurFade>
    </motion.div>
  );
}
