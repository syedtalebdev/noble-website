'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    q: 'When does the admission cycle for 2026 – 27 start?',
    a: 'Applications open on 1 December 2025 and close on 28 February 2026 for most grades. For Nursery and LKG, we recommend applying as early as possible — those classes fill quickly.',
  },
  {
    q: 'Which board are you affiliated with?',
    a: 'Noble Group of Schools is affiliated with the Maharashtra State Board (SSC) for Grades 1 – 10. Pre-primary follows our integrated framework that builds school readiness. Senior secondary (Grade 11 – 12) is HSC under the same board, with Science, Commerce, and Arts streams.',
  },
  {
    q: 'What is the school timing and the fee structure?',
    a: 'School hours are 8:30 AM to 3:15 PM (Monday – Friday) with optional after-school clubs till 5:00 PM. Annual fees range from ₹1.4 L (Nursery) to ₹2.6 L (Grade 12). Detailed fee structure is shared after the campus tour.',
  },
  {
    q: 'Do you provide transport, and how safe is it?',
    a: 'Yes. We operate 38 GPS-tracked buses covering most of Mumbai and Thane. Every bus has a female attendant, panic button, CCTV, and a real-time tracking app for parents. Routes are reviewed every term.',
  },
  {
    q: 'What is the student-teacher ratio?',
    a: 'Pre-primary: 1:8 with a teacher and an assistant in every class. Primary: 1:14. Middle and Senior school: 1:16. Every child gets attention by name, every single day.',
  },
  {
    q: 'How are extracurriculars and sports integrated?',
    a: 'Sports and arts are part of the timetable, not an afterthought. Every student gets at least 5 hours of structured non-academic activity each week — sports, music, theatre, art, debate, robotics, or community service.',
  },
  {
    q: 'Do you have facilities for children with learning differences?',
    a: 'Yes. We have an in-house learning support team — special educators, a counsellor, and an occupational therapist who works with families. Inclusion is one of our core commitments, not a side programme.',
  },
  {
    q: 'How do parents stay updated about their child?',
    a: 'Through the Noble Parent App. You get daily attendance, weekly homework, term reports, fee status, bus location, and direct chat with class teachers. Plus, three formal parent-teacher meetings per year.',
  },
  {
    q: 'Do you prepare students for competitive exams like JEE, NEET, SAT?',
    a: 'Yes — on campus, after school hours. From Grade 9 onwards, students can opt into our integrated coaching for JEE, NEET, CLAT, or SAT. No need for external coaching centres.',
  },
  {
    q: 'What if my child wants to switch schools after Grade 10?',
    a: 'No issue. Our Grade 10 board results consistently average above 88%, and our students are routinely admitted to top junior colleges. We provide guidance and references either way.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-16 sm:py-20 lg:py-28 bg-white overflow-hidden">
      <div
        className="absolute inset-0 bg-dots opacity-50 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-500 mb-3">
            Got Questions?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 leading-tight mb-4">
            Frequently asked, <span className="gradient-text">honestly answered</span>.
          </h2>
          <p className="text-brand-700 text-lg">
            Can&apos;t find what you&apos;re looking for? Use the &ldquo;Enquire Now&rdquo; tab on the right —
            we usually respond within 2 hours.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`relative rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-brand-300 bg-gradient-to-r from-brand-50 to-cream-50/40 shadow-lg shadow-brand-900/5'
                    : 'border-brand-100 bg-white hover:border-brand-200 hover:bg-brand-50/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-brand-900 text-lg">{f.q}</span>
                  <span
                    className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                      isOpen
                        ? 'bg-gradient-to-br from-accent-400 to-accent-500 text-brand-950 rotate-45'
                        : 'bg-brand-100 text-brand-700'
                    }`}
                  >
                    <Plus className="w-5 h-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-brand-700 leading-relaxed">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-brand-700 mb-4">Still have questions? We&apos;re happy to help.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+919820011111"
              className="inline-flex items-center justify-center gap-2 bg-brand-900 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-brand-800 transition-colors"
            >
              Call us · +91 98200 11111
            </a>
            <a
              href="mailto:admissions@nobleschools.in"
              className="inline-flex items-center justify-center gap-2 bg-accent-400 text-brand-950 font-bold px-6 py-3.5 rounded-xl hover:bg-accent-500 transition-colors"
            >
              admissions@nobleschools.in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
