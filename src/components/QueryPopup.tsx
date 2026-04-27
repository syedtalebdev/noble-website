'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Sparkles, X } from 'lucide-react';

const STORAGE_KEY = 'noble_query_dismissed_at';
const REOPEN_AFTER_HOURS = 12;

export default function QueryPopup() {
  const [open, setOpen] = useState(false);
  const [tabOpen, setTabOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    grade: '',
    message: '',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const last = window.localStorage.getItem(STORAGE_KEY);
    if (last) {
      const ageMs = Date.now() - Number(last);
      if (ageMs < REOPEN_AFTER_HOURS * 60 * 60 * 1000) {
        // Show the side tab anyway, just collapsed
        setTabOpen(true);
        return;
      }
    }
    const t = window.setTimeout(() => {
      setOpen(true);
      setTabOpen(true);
    }, 2800);
    return () => window.clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Local-only for now — wire to API later.
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      close();
    }, 2200);
  };

  return (
    <>
      {/* Side tab — always visible (after first open) */}
      <AnimatePresence>
        {tabOpen && !open && (
          <motion.button
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            onClick={() => setOpen(true)}
            className="fixed right-0 top-1/2 -translate-y-1/2 z-30 group"
            aria-label="Open enquiry form"
          >
            <span className="flex items-center gap-2 bg-gradient-to-r from-accent-400 via-accent-500 to-accent-500 text-brand-950 font-bold px-4 py-3 rounded-l-2xl shadow-xl shadow-accent-500/30 group-hover:scale-105 transition-transform">
              <MessageCircle className="w-5 h-5" />
              <span className="hidden sm:inline">Enquire Now</span>
            </span>
            <span className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-red-500 animate-ping" />
            <span className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-red-500" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modal panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-3 sm:p-6"
          >
            <button
              type="button"
              onClick={close}
              className="absolute inset-0 bg-brand-950/60 backdrop-blur-sm"
              aria-label="Close enquiry form"
            />

            <motion.div
              initial={{ x: 60, opacity: 0, scale: 0.97 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: 60, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
            >
              {/* Header with gradient */}
              <div className="relative bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-6 text-white overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent-400/20 blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-accent-500/30 blur-2xl" />

                <button
                  type="button"
                  onClick={close}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 bg-accent-400 text-brand-950 text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                    <Sparkles className="w-3 h-3" />
                    Quick Enquiry
                  </span>
                  <h3 className="font-display text-2xl font-bold leading-tight mb-1">
                    Curious about our school?
                  </h3>
                  <p className="text-sm text-white/80">
                    Drop your details — our admissions team will call you within 24 hours.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="p-6">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-9 h-9 text-brand-600" />
                    </div>
                    <h4 className="font-display text-xl font-bold text-brand-900 mb-1">
                      Thank you!
                    </h4>
                    <p className="text-sm text-brand-700">
                      We&apos;ve received your enquiry. Expect a call shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={submit} className="space-y-3.5">
                    <input
                      required
                      type="text"
                      placeholder="Parent / Guardian Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-brand-100 bg-brand-50/40 text-sm text-brand-900 placeholder-brand-400 focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200 transition"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        required
                        type="tel"
                        placeholder="Phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-brand-100 bg-brand-50/40 text-sm text-brand-900 placeholder-brand-400 focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200"
                      />
                      <select
                        required
                        value={form.grade}
                        onChange={(e) => setForm({ ...form, grade: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-brand-100 bg-brand-50/40 text-sm text-brand-900 focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200"
                      >
                        <option value="">Grade</option>
                        <option value="nursery">Nursery</option>
                        <option value="lkg">LKG / UKG</option>
                        <option value="primary">Grade 1 – 5</option>
                        <option value="middle">Grade 6 – 8</option>
                        <option value="high">Grade 9 – 10</option>
                        <option value="sr">Grade 11 – 12</option>
                      </select>
                    </div>
                    <input
                      type="email"
                      placeholder="Email (optional)"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-brand-100 bg-brand-50/40 text-sm text-brand-900 placeholder-brand-400 focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200"
                    />
                    <textarea
                      placeholder="Anything specific you'd like to know?"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-brand-100 bg-brand-50/40 text-sm text-brand-900 placeholder-brand-400 focus:outline-none focus:border-brand-700 focus:ring-2 focus:ring-brand-200 resize-none"
                    />

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-brand-700 via-brand-800 to-brand-950 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-900/30 hover:shadow-brand-900/50 hover:scale-[1.02] transition-all"
                    >
                      Submit Enquiry
                    </button>
                    <p className="text-[11px] text-center text-brand-500">
                      We respect your privacy. Your details are never shared.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
