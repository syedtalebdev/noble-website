'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, FlaskConical, GraduationCap, Palette } from 'lucide-react';

const PROGRAMS = [
  {
    icon: Palette,
    grade: 'Pre-Primary',
    range: 'Nursery — UKG',
    title: 'Wonder Years',
    desc: 'Play-based, Montessori-inspired classrooms where curiosity begins. Storytelling, art, music, motor skills, and early phonics.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&h=600&fit=crop&q=80',
    accent: 'from-accent-400 via-accent-500 to-brand-600',
  },
  {
    icon: BookOpen,
    grade: 'Primary',
    range: 'Grade 1 — 5',
    title: 'Foundation Builders',
    desc: 'Strong literacy and numeracy with project-based learning. Daily reading, math labs, second language from Grade 1, weekly experiments.',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&h=600&fit=crop&q=80',
    accent: 'from-accent-400 via-accent-500 to-accent-600',
  },
  {
    icon: FlaskConical,
    grade: 'Middle School',
    range: 'Grade 6 — 8',
    title: 'Discovery Years',
    desc: 'Specialized labs in science, robotics, coding, and design. Olympiads, inter-school debates, research projects, MUN club.',
    image:
      'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=900&h=600&fit=crop&q=80',
    accent: 'from-brand-400 via-brand-600 to-brand-700',
  },
  {
    icon: GraduationCap,
    grade: 'Senior School',
    range: 'Grade 9 — 12',
    title: 'Pathways to Future',
    desc: 'Science · Commerce · Humanities streams. NEET / JEE / SAT coaching on campus. Career counselling, internships, university prep.',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900&h=600&fit=crop&q=80',
    accent: 'from-brand-700 via-brand-700 to-accent-500',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="relative py-16 sm:py-20 lg:py-28 bg-gradient-to-b from-white via-brand-50/30 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-500 mb-3">
            Our Programs
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 leading-tight mb-4">
            A curriculum that grows <span className="gradient-text">with your child</span>.
          </h2>
          <p className="text-brand-700 text-lg">
            Four distinct stages, one continuous journey. Every program is designed to build on
            the last — academically, socially, and personally.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROGRAMS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-brand-100 shadow-sm hover:shadow-2xl hover:shadow-brand-900/10 transition-shadow"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${p.accent} opacity-25 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className={`flex items-center gap-1.5 bg-gradient-to-r ${p.accent} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg`}>
                    <p.icon className="w-3.5 h-3.5" />
                    {p.grade}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-xs font-medium text-white/80 mb-0.5">{p.range}</div>
                  <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-brand-700 leading-relaxed mb-4">{p.desc}</p>
                <a
                  href="#admissions"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-900 group/link"
                >
                  Explore curriculum
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
