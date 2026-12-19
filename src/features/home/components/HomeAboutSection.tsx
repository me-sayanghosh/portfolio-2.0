'use client';

import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROFILE } from '../../../lib/profile';
import { CONTACT_EMAIL } from '../../../lib/constants';
import Section from '../../../components/ui/section';
import { ViewAllLink } from '../../../components/ui/view-all-link';
import SocialIcon from '../../../components/SocialIcon';
import { SOCIAL_LINKS } from '../../../lib/constants';

interface TextLinkPreviewProps {
  href: string;
  text: string;
  imgSrc: string;
  alt: string;
}

function TextLinkPreview({ href, text, imgSrc, alt }: TextLinkPreviewProps) {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 20 });
  const rotateX = useTransform(springX, [-30, 30], [-3, 3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const offset = e.clientX - center;
    mouseX.set(offset * 0.6);
  };

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(0);
      }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="prose-link"
      >
        {text}
      </a>

      <AnimatePresence>
        {isHovered && (
          <span className="block absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 z-50 pointer-events-none w-72 sm:w-80">
            <motion.span
              style={{ x: springX, rotate: rotateX }}
              initial={{ opacity: 0, y: 14, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.92 }}
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 24,
                mass: 0.6,
              }}
              className="block"
            >
              <span className="block w-full aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl shadow-black/90 bg-black border border-white/15">
                <img
                  src={imgSrc}
                  alt={alt}
                  className="w-full h-full object-cover block"
                />
              </span>
            </motion.span>
          </span>
        )}
      </AnimatePresence>
    </span>
  );
}

const TECH_STACK = [
  { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'React', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'Tailwind', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Node.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Flask', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
  { name: 'WebSocket', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg' },
  { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Redis', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
  { name: 'Supabase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg' },
  { name: 'Firebase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'AWS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' },
  { name: 'Docker', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Vercel', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
  { name: 'GitHub Actions', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'Postman', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
  { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Figma', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
];

export default function HomeAboutSection() {
  const x = SOCIAL_LINKS.find((link) => link.id === 'x')!;
  return (
    <Section title="About">
      <div className="space-y-3 text-[15px] leading-relaxed text-muted">
        <p>
          <span aria-hidden="true">👋 </span>Final-year CS student and {PROFILE.role} at {PROFILE.company} I built{' '}
          <TextLinkPreview href="https://osci.osconnect.org/" text="OSConnect" imgSrc="/assets/osconnect-preview.webp" alt="Open Source Connect India" />, used by 1500+ users, and I&apos;m currently building{' '}
          <TextLinkPreview href="https://drop-talk.vercel.app/" text="DropTalk" imgSrc="/assets/droptalk-banner.webp" alt="DropTalk Workspace" />, learning things you don&apos;t get from tutorials.
        </p>
        <p>
          Let&apos;s connect! Reach out via{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="prose-link">email</a> <Mail aria-hidden="true" className="inline h-4 w-4" /> or{' '}
          <a href={x.href} target="_blank" rel="noopener noreferrer" className="prose-link">X</a> <span aria-hidden="true" className="inline-block align-[-2px]"><SocialIcon id="x" className="h-3.5 w-3.5" /></span>{' '}
          to talk tech or collaborate.
        </p>
      </div>

      <ul className="my-5 space-y-1 text-sm text-muted">
        {[PROFILE.name, PROFILE.location].map((item) => (
          <li key={item} className="flex gap-2.5"><ArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4" />{item}</li>
        ))}
        <li className="flex gap-2.5">
          <ArrowRight aria-hidden="true" className="mt-0.5 h-4 w-4" />
          <a href={`mailto:${CONTACT_EMAIL}`} className="prose-link break-all">{CONTACT_EMAIL}</a>
        </li>
      </ul>

      <ul className="flex flex-wrap gap-2">
        {TECH_STACK.map((tech) => (
          <li key={tech.name} className="group flex items-center gap-2 rounded-md border border-line px-2.5 py-1 text-[13px] font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:border-muted/60 hover:bg-hover">
            <img src={tech.iconUrl} alt="" width={16} height={16} loading="lazy" className={`h-4 w-4 transition group-hover:scale-125 ${['Next.js', 'Flask', 'WebSocket', 'Vercel', 'GitHub Actions'].includes(tech.name) ? 'dark:invert' : ''}`} />
            {tech.name}
          </li>
        ))}
      </ul>
      <ViewAllLink href="/about" label="More About Me" />
    </Section>
  );
}
