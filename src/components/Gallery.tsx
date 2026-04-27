'use client';

import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

// Mix of Unsplash + Pexels stock photos showing students, classrooms, and school life.
// Multiple sources used to keep visual variety.
const PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&h=900&fit=crop&q=80',
    span: 'col-span-2 row-span-2',
    caption: 'Annual Sports Day',
  },
  {
    src: 'https://images.pexels.com/photos/8617809/pexels-photo-8617809.jpeg?w=600&h=600&fit=crop',
    span: 'col-span-1 row-span-1',
    caption: 'Robotics Lab',
  },
  {
    src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=600&fit=crop&q=80',
    span: 'col-span-1 row-span-1',
    caption: 'Library',
  },
  {
    src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&h=600&fit=crop&q=80',
    span: 'col-span-2 row-span-1',
    caption: 'Classroom',
  },
  {
    src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=600&fit=crop&q=80',
    span: 'col-span-1 row-span-1',
    caption: 'Group Discussion',
  },
  {
    src: 'https://images.pexels.com/photos/8423034/pexels-photo-8423034.jpeg?w=600&h=900&fit=crop',
    span: 'col-span-1 row-span-2',
    caption: 'In Uniform',
  },
  {
    src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&h=600&fit=crop&q=80',
    span: 'col-span-1 row-span-1',
    caption: 'Reading Hour',
  },
  {
    src: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=600&fit=crop&q=80',
    span: 'col-span-1 row-span-1',
    caption: 'Friends',
  },
  {
    src: 'https://images.pexels.com/photos/8326726/pexels-photo-8326726.jpeg?w=900&h=600&fit=crop',
    span: 'col-span-2 row-span-1',
    caption: 'Science Lab',
  },
  {
    src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=600&fit=crop&q=80',
    span: 'col-span-1 row-span-1',
    caption: 'Art Class',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-16 sm:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-500 mb-3">
              Life at Noble
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-900 leading-tight mb-4">
              A day in our <span className="gradient-text">school</span>.
            </h2>
            <p className="text-brand-700 text-lg">
              Real students. Real classrooms. Real moments. This is the Noble experience —
              joyful, rigorous, and unmistakably ours.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-900 bg-accent-400 hover:bg-accent-500 px-5 py-3 rounded-xl transition-colors shadow-lg shadow-accent-500/30"
          >
            <Camera className="w-4 h-4" />
            View full gallery
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-3 md:gap-4">
          {PHOTOS.map((p, i) => (
            <motion.div
              key={p.src}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 5) * 0.07 }}
              className={`group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-brand-900/20 transition-shadow ${p.span}`}
            >
              <img
                src={p.src}
                alt={p.caption}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                <div className="text-xs uppercase tracking-wider text-accent-300 font-bold">
                  Noble · Campus Life
                </div>
                <div className="font-display text-lg font-bold">{p.caption}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
