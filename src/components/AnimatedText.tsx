'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type Props = {
  words: string[];
  intervalMs?: number;
  className?: string;
};

export function RotatingText({ words, intervalMs = 2400, className = '' }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [words.length, intervalMs]);

  return (
    <span className={`relative inline-block align-baseline ${className}`}>
      {words.map((w, i) => (
        <motion.span
          key={w + i}
          aria-hidden={i !== index}
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={
            i === index
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: -24, filter: 'blur(8px)' }
          }
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className={`${i === index ? 'relative' : 'absolute inset-0'} whitespace-nowrap`}
          style={{ left: 0 }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}

type WordRevealProps = {
  text: string;
  className?: string;
  delay?: number;
};

export function WordReveal({ text, className = '', delay = 0 }: WordRevealProps) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: delay + i * 0.07, ease: 'easeOut' }}
          className="inline-block mr-[0.25em]"
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}
