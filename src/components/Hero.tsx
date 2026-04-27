'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Star, Trophy } from 'lucide-react';
import LiveBackground from './LiveBackground';
import { RotatingText, WordReveal } from './AnimatedText';

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center text-white overflow-hidden">
      <LiveBackground />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-24 sm:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 items-center">
          {/* Left content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass rounded-full pl-2 pr-3 sm:pr-4 py-1.5 text-xs sm:text-sm font-medium text-white/90 mb-5 sm:mb-6"
            >
              <span className="flex items-center gap-1 bg-gradient-to-r from-accent-300 to-accent-500 text-brand-950 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold">
                <Sparkles className="w-3 h-3" /> NEW
              </span>
              <span className="truncate">Admissions open · 2026 – 27</span>
            </motion.div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-5 sm:mb-6">
              <WordReveal text="Where every child" />
              <br />
              <span className="block mt-2">
                <RotatingText
                  words={['shines.', 'leads.', 'discovers.', 'belongs.', 'thrives.']}
                  className="gradient-text-bold"
                />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-base sm:text-lg lg:text-xl text-white/80 max-w-xl leading-relaxed mb-7 sm:mb-8"
            >
              At <span className="font-semibold text-white">Noble Group of Schools</span>, we
              nurture curious minds, courageous hearts, and confident voices. SSC-board
              affiliated, world-class faculty, holistic learning since 1998.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <a
                href="#admissions"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent-300 via-accent-400 to-accent-500 text-brand-950 font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl shadow-2xl shadow-accent-500/40 hover:shadow-accent-500/60 hover:scale-[1.04] transition-all animate-glow"
              >
                Apply for Admission
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#campus"
                className="group inline-flex items-center justify-center gap-2 glass text-white font-semibold text-sm sm:text-base px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl hover:bg-white/15 transition-colors"
              >
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30">
                  <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
                </span>
                Watch Campus Tour
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=80&h=80&fit=crop',
                  'https://images.unsplash.com/photo-1544717305-2782549b5136?w=80&h=80&fit=crop',
                  'https://images.unsplash.com/photo-1517022812141-23620dba5c23?w=80&h=80&fit=crop',
                  'https://images.unsplash.com/photo-1607582544133-3d2cc5e7e9c0?w=80&h=80&fit=crop',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Parent"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-brand-900 object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-accent-400 text-accent-400" />
                  ))}
                  <span className="ml-1 text-xs sm:text-sm font-semibold">4.9 / 5</span>
                </div>
                <p className="text-[11px] sm:text-xs text-white/70">Trusted by 2,400+ parents across 3 campuses</p>
              </div>
            </motion.div>
          </div>

          {/* Right showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <img
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=900&h=1100&fit=crop&q=80"
                alt="Noble Group of Schools students"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4 flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-300 to-accent-500 flex items-center justify-center text-brand-950 text-2xl font-bold">
                  A+
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">100% SSC pass rate</div>
                  <div className="text-xs text-white/70">5 years running · 38% scored above 90%</div>
                </div>
              </motion.div>
            </div>

            {/* Floating accent cards */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-6 glass rounded-2xl p-4 w-44 hidden xl:block"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-300 to-accent-500 flex items-center justify-center text-brand-950 mb-2">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="text-sm font-bold text-white">National Sports Champions</div>
              <div className="text-xs text-white/70">Under-14 Football, 2025</div>
            </motion.div>

            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -right-6 glass rounded-2xl p-4 w-52 hidden xl:block"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                <span className="text-xs font-semibold text-accent-300 uppercase tracking-wider">Live</span>
              </div>
              <div className="text-sm font-bold text-white">Robotics Lab Workshop</div>
              <div className="text-xs text-white/70">Grade 8 · happening now</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full relative">
            <span className="absolute top-2 left-1/2 w-1 h-2 bg-white rounded-full animate-scroll-wheel" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
