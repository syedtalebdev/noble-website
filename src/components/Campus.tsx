'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Building2, MapPin, Phone, ChevronRight } from 'lucide-react';

const CAMPUSES = [
  {
    id: 'bandra',
    name: 'Bandra Campus',
    type: 'Pre-Primary & Primary · Nursery to Grade 5',
    address: 'Hill Road, Bandra West, Mumbai 400 050',
    phone: '+91 98200 11111',
    students: '420 students',
    image:
      'https://images.unsplash.com/photo-1519687079572-8a8e9f1f7c5c?w=1200&h=800&fit=crop&q=80',
    highlights: [
      'Sensory-rich pre-primary classrooms',
      'Outdoor garden + sandpit play areas',
      'Safe pickup with biometric entry',
      'Daily reading + music time',
    ],
  },
  {
    id: 'powai',
    name: 'Powai Campus',
    type: 'Middle School · Grade 6 to Grade 8',
    address: 'Hiranandani Gardens, Powai, Mumbai 400 076',
    phone: '+91 98200 22222',
    students: '780 students',
    image:
      'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=1200&h=800&fit=crop&q=80',
    highlights: [
      'Robotics, AI & coding labs',
      'Olympic-sized swimming pool',
      '24,000-book library',
      'Outdoor amphitheatre',
    ],
  },
  {
    id: 'thane',
    name: 'Thane Campus',
    type: 'Senior School · Grade 9 to Grade 12',
    address: 'Ghodbunder Road, Thane West 400 615',
    phone: '+91 98200 33333',
    students: '1,200 students',
    image:
      'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=800&fit=crop&q=80',
    highlights: [
      'NEET / JEE / SAT coaching on campus',
      'Full-size cricket and football grounds',
      'University counselling centre',
      '500-seat auditorium',
    ],
  },
];

export default function Campus() {
  const [active, setActive] = useState(CAMPUSES[0]);

  return (
    <section id="campus" className="relative py-16 sm:py-20 lg:py-28 bg-brand-50/40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-500 mb-3">
            Three campuses, one family
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 leading-tight mb-4">
            Built for <span className="gradient-text">every stage</span> of growing up.
          </h2>
          <p className="text-brand-700 text-lg">
            Each campus is purpose-designed for the age group it serves — so the youngest
            wonderers and the oldest scholars both feel they truly belong.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Tabs */}
          <div className="flex flex-col gap-4">
            {CAMPUSES.map((c) => {
              const isActive = active.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(c)}
                  className={`group text-left p-5 rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-white border-brand-200 shadow-2xl shadow-brand-900/10 scale-[1.01]'
                      : 'bg-white/60 border-brand-100 hover:bg-white hover:border-brand-200'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                        isActive
                          ? 'bg-gradient-to-br from-accent-400 to-accent-500 text-brand-950'
                          : 'bg-brand-100 text-brand-700'
                      }`}
                    >
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl font-bold text-brand-900 mb-0.5">
                        {c.name}
                      </h3>
                      <p className="text-sm text-brand-600 mb-2">{c.type}</p>
                      <div className="flex items-center gap-4 text-xs text-brand-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {c.address.split(',')[1]?.trim()}
                        </span>
                        <span>{c.students}</span>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 mt-3 flex-shrink-0 transition-transform ${
                        isActive ? 'text-accent-500 translate-x-1' : 'text-brand-400'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active card */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative bg-white rounded-3xl overflow-hidden shadow-2xl shadow-brand-900/10 border border-brand-100"
          >
            <div className="relative aspect-[16/10]">
              <img src={active.image} alt={active.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="font-display text-2xl font-bold mb-1">{active.name}</h3>
                <p className="text-sm text-white/80">{active.type}</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-2.5 mb-5">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-brand-800">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent-400 to-accent-500 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-brand-100">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-accent-500" />
                  <span className="text-brand-700 truncate">{active.address}</span>
                </div>
                <a
                  href={`tel:${active.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm text-brand-900 font-semibold hover:text-accent-500 transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent-500" />
                  {active.phone}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
