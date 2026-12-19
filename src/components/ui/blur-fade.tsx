'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const VARIANTS = {
  hidden: { y: 24, opacity: 0, filter: 'blur(6px)' },
  visible: { y: 0, opacity: 1, filter: 'blur(0px)' },
};

export default function BlurFade({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      exit="hidden"
      variants={VARIANTS}
      transition={{ delay: 0.02 + delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="transform-gpu"
    >
      {children}
    </motion.div>
  );
}

export const BLUR_FADE_DELAY = 0.04;
