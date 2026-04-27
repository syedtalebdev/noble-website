'use client';

import { motion } from 'framer-motion';
import {
  Bot,
  BookOpenCheck,
  Bus,
  Cpu,
  Globe2,
  Microscope,
  Music,
  Palette,
  Trophy,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Cpu,
    title: 'AI & Robotics Lab',
    desc: 'Hands-on STEM from Grade 4 — Arduino, 3D printing, drones.',
    color: 'bg-gradient-to-br from-brand-400 to-brand-700',
  },
  {
    icon: Microscope,
    title: 'Real Science, Real Labs',
    desc: 'Wet labs from Grade 6. Inquiry-led, lab-first, theory-second.',
    color: 'bg-gradient-to-br from-brand-400 to-brand-700',
  },
  {
    icon: Music,
    title: '14 Music & Arts Disciplines',
    desc: 'From Carnatic vocal to drums, ballet to Bharatanatyam.',
    color: 'bg-gradient-to-br from-accent-500 to-brand-700',
  },
  {
    icon: Trophy,
    title: 'Sports for Every Body',
    desc: 'Cricket, football, basketball, swimming, archery, chess, taekwondo.',
    color: 'bg-gradient-to-br from-accent-400 to-accent-700',
  },
  {
    icon: Globe2,
    title: 'Global Exchange',
    desc: 'Partner schools in Singapore, UK & Japan. Annual cultural trips.',
    color: 'bg-gradient-to-br from-brand-700 to-brand-800',
  },
  {
    icon: BookOpenCheck,
    title: 'Reading Club & Library',
    desc: '24,000-book library. Children average 90 books read per year.',
    color: 'bg-gradient-to-br from-accent-500 to-accent-600',
  },
  {
    icon: Bot,
    title: 'AI Tutor for Every Student',
    desc: 'Personalised practice and doubt-clearing — free for every child.',
    color: 'bg-gradient-to-br from-brand-700 to-brand-700',
  },
  {
    icon: Bus,
    title: 'GPS-Tracked Buses',
    desc: 'Live bus tracking, female attendant on every route, panic button.',
    color: 'bg-gradient-to-br from-accent-300 to-accent-600',
  },
  {
    icon: Palette,
    title: 'Annual Arts Festival',
    desc: '1,200+ student artworks exhibited every January at the school gallery.',
    color: 'bg-gradient-to-br from-accent-300 to-brand-700',
  },
];

export default function Features() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 bg-brand-950 text-white overflow-hidden">
      {/* Background flourishes */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-accent-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-brand-400/15 blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-400 mb-3">
            What makes us, us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Beyond the classroom, <span className="gradient-text-bold">far beyond.</span>
          </h2>
          <p className="text-white/70 text-lg">
            The best memories don&apos;t happen at desks. Here&apos;s what your child will discover at Noble.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group glass rounded-3xl p-6 hover:bg-white/[0.12] transition-all"
            >
              <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center mb-5 shadow-xl group-hover:scale-110 transition-transform`}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
