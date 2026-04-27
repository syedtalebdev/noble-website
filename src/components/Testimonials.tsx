'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'My daughter went from being shy to leading the school MUN delegation in two years. The teachers really see each child. Worth every rupee.',
    name: 'Anita Reddy',
    role: 'Parent · Grade 9',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&q=80',
    accent: 'from-accent-500 to-brand-600',
  },
  {
    quote:
      'Switched from a top international school. Noble matches it on academics — and beats it on warmth. My son finally enjoys school.',
    name: 'Rakesh Iyer',
    role: 'Parent · Grade 6',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80',
    accent: 'from-brand-400 to-brand-600',
  },
  {
    quote:
      'I learned to code in Grade 5 here. Now in Grade 11, I built an app for my mother\'s NGO. The robotics teacher still mentors me on weekends.',
    name: 'Aarav Sharma',
    role: 'Student · Grade 11',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&q=80',
    accent: 'from-accent-400 to-accent-600',
  },
  {
    quote:
      'The communication with parents is amazing. I get attendance, fees, exam marks, and bus location on one app. No WhatsApp chaos.',
    name: 'Priya Menon',
    role: 'Parent · Grade 3',
    avatar:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&q=80',
    accent: 'from-brand-700 to-brand-700',
  },
  {
    quote:
      'My twin daughters joined Nursery in 2019. Today they read 100+ books a year, do gymnastics, and speak fluent French. Noble shaped that.',
    name: 'Sandeep & Nisha Kapoor',
    role: 'Parents · Grade 1',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&q=80',
    accent: 'from-brand-400 to-brand-600',
  },
];

export default function Testimonials() {
  // Duplicate for seamless marquee
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="relative py-16 sm:py-20 lg:py-28 bg-gradient-to-b from-white via-cream-50/40 to-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-500 mb-3">
            Voices of Noble
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 leading-tight mb-4">
            Trusted by <span className="gradient-text">2,400+ families</span>.
          </h2>
          <p className="text-brand-700 text-lg">
            Don&apos;t just take our word for it. Hear from the parents and students who walk our
            corridors every day.
          </p>
        </div>
      </div>

      {/* Marquee row */}
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-6 animate-marquee" style={{ width: 'max-content' }}>
          {items.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="flex-shrink-0 w-[22rem] bg-white rounded-3xl border border-brand-100 p-7 shadow-md hover:shadow-2xl hover:shadow-accent-500/10 transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.accent} flex items-center justify-center text-white shadow-md`}>
                  <Quote className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-accent-400 text-accent-400" />
                  ))}
                </div>
              </div>
              <p className="text-brand-800 leading-relaxed mb-5 text-[15px]">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-brand-100">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-md"
                />
                <div>
                  <div className="font-bold text-brand-900 text-sm">{t.name}</div>
                  <div className="text-xs text-brand-600">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent" />
      </div>
    </section>
  );
}
