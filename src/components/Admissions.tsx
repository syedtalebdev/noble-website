'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck2, ClipboardList, FileSignature, Phone } from 'lucide-react';

const STEPS = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Enquire online',
    desc: 'Fill the enquiry form. Our admissions team will call you within 24 hours.',
  },
  {
    icon: CalendarCheck2,
    step: '02',
    title: 'Schedule a campus tour',
    desc: 'Walk through the campus, meet our principal, and see classes in session.',
  },
  {
    icon: FileSignature,
    step: '03',
    title: 'Submit application',
    desc: 'Online form + birth certificate + previous school reports (Grade 1+).',
  },
  {
    icon: Phone,
    step: '04',
    title: 'Interaction & confirmation',
    desc: 'Friendly age-appropriate interaction. Decision shared within 5 working days.',
  },
];

export default function Admissions() {
  return (
    <section id="admissions" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">
      {/* Vibrant background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-900" />
      <div className="absolute top-0 left-1/2 w-[40rem] h-[40rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-accent-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-white">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-400 mb-3">
              Admissions 2026 – 27
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
              Four simple steps to <span className="gradient-text-bold">join Noble.</span>
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-lg">
              We&apos;ve made admissions transparent, friendly, and quick. No long queues, no
              pressure — just a clear path to becoming part of our family.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="glass rounded-2xl p-5">
                <div className="text-3xl font-display font-bold text-accent-400 mb-1">Free</div>
                <div className="text-sm text-white/80">Application & assessment</div>
              </div>
              <div className="glass rounded-2xl p-5">
                <div className="text-3xl font-display font-bold text-accent-400 mb-1">5 days</div>
                <div className="text-sm text-white/80">Decision turnaround</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-accent-400 to-accent-500 text-brand-950 font-bold px-7 py-4 rounded-xl shadow-2xl shadow-accent-500/30 hover:scale-[1.04] transition-all"
              >
                Start your application
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:+919820011111"
                className="inline-flex items-center justify-center gap-2 glass text-white font-semibold px-6 py-4 rounded-xl hover:bg-white/15 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 98200 11111
              </a>
            </div>
          </div>

          {/* Steps timeline */}
          <div className="relative">
            <div className="absolute left-8 top-12 bottom-12 w-px bg-gradient-to-b from-accent-400/60 via-accent-500/60 to-brand-400/60 hidden sm:block" />
            <div className="space-y-5">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative flex gap-5 items-start glass rounded-2xl p-5 hover:bg-white/[0.12] transition-colors"
                >
                  <div className="flex-shrink-0 relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-500 flex items-center justify-center text-brand-950 shadow-xl">
                      <s.icon className="w-7 h-7" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-brand-950 border-2 border-accent-400 flex items-center justify-center text-[10px] font-bold text-accent-400">
                      {s.step}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold mb-1">{s.title}</h3>
                    <p className="text-sm text-white/75 leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
