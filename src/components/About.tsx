'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Heart, Lightbulb, Target } from 'lucide-react';

const PILLARS = [
  {
    icon: Heart,
    title: 'Compassion First',
    text: 'Empathy and kindness are taught alongside math and science — because character matters.',
    color: 'from-accent-500 to-brand-600',
  },
  {
    icon: Lightbulb,
    title: 'Curiosity Always',
    text: 'Inquiry-led classrooms where students ask, explore, build, and present every single day.',
    color: 'from-accent-400 to-accent-600',
  },
  {
    icon: Target,
    title: 'Excellence Earned',
    text: 'High expectations, individual attention, and a 1:14 student-teacher ratio.',
    color: 'from-brand-400 to-brand-600',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square"
          >
            <div className="absolute top-0 left-0 w-3/5 aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=750&fit=crop&q=80"
                alt="Students in classroom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-3/5 aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=600&fit=crop&q=80"
                alt="Students learning together"
                className="w-full h-full object-cover"
              />
            </div>

            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-4 -right-4 w-28 h-28 rounded-full bg-gradient-to-br from-accent-400 to-accent-500 flex items-center justify-center text-brand-950 font-display font-bold text-center text-sm shadow-xl"
            >
              <span className="leading-tight">EST.<br />1998</span>
            </motion.div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-2xl border border-brand-50 max-w-[14rem]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-brand-600" />
                </div>
                <div className="font-display font-bold text-brand-900 text-lg">SSC Board</div>
              </div>
              <p className="text-xs text-brand-600">Maharashtra State Board affiliated with rigorous co-curricular integration.</p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-500 mb-4">
              Our Story
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 leading-tight mb-6">
              Twenty-seven years of <span className="gradient-text">building futures</span>.
            </h2>
            <p className="text-brand-700 text-lg leading-relaxed mb-5">
              Noble Group of Schools was founded in 1998 with a simple belief — that a child&apos;s
              education should ignite their imagination, not extinguish it. Today, across our
              three campuses, we serve over 2,400 families who share that conviction.
            </p>
            <p className="text-brand-600 leading-relaxed mb-8">
              Our graduates are doctors and dancers, engineers and entrepreneurs, scientists and
              storytellers. What unites them is the foundation we built together: a love for
              learning, a habit of kindness, and the courage to lead.
            </p>

            <div className="space-y-3">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-2xl border border-brand-100 hover:border-brand-200 hover:bg-brand-50/40 transition-colors"
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white shadow-md`}
                  >
                    <p.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-brand-900 mb-0.5">{p.title}</h3>
                    <p className="text-sm text-brand-600">{p.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
