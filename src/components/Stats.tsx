'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Award, GraduationCap, Trophy, Users } from 'lucide-react';

const STATS = [
  { icon: Users, label: 'Students enrolled', value: 2400, suffix: '+', color: 'from-accent-400 to-accent-500' },
  { icon: GraduationCap, label: 'Expert teachers', value: 180, suffix: '+', color: 'from-brand-400 to-brand-600' },
  { icon: Trophy, label: 'National awards', value: 47, suffix: '', color: 'from-accent-500 to-brand-700' },
  { icon: Award, label: 'Years of legacy', value: 27, suffix: '', color: 'from-brand-400 to-brand-600' },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(mv, to, { duration: 2.2, ease: [0.16, 1, 0.3, 1] });
    return () => ctrl.stop();
  }, [inView, to, mv]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-brand-50/40 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-500 mb-3">
            By the numbers
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 mb-4">
            A legacy of <span className="gradient-text">excellence</span>, in numbers
          </h2>
          <p className="text-brand-700 text-lg">
            Three decades of nurturing curious minds, courageous hearts, and confident voices.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative bg-white border border-brand-100 rounded-3xl p-6 text-center shadow-sm hover:shadow-xl hover:shadow-brand-900/10 transition-shadow overflow-hidden"
            >
              <div
                className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${s.color} opacity-15 blur-2xl group-hover:opacity-30 transition-opacity`}
              />
              <div
                className={`relative w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-lg`}
              >
                <s.icon className="w-7 h-7" />
              </div>
              <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 mb-1.5">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-sm font-medium text-brand-600">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
