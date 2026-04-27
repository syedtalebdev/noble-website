'use client';

const ITEMS = [
  'National Sports Champions 2025',
  '100% SSC pass rate · 5 years running',
  'STEM Innovation Lab · Tinker. Build. Launch.',
  'Annual Arts Festival · 1,200+ student artworks',
  'Reading Club · 90 books read per child / year',
  'Global exchange with Singapore & UK partners',
  'Robotics & AI from Grade 4',
  'Music & dance under maestros · 14 disciplines',
];

export default function Marquee() {
  const items = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-brand-950 text-white py-3 sm:py-4 overflow-hidden border-y border-accent-400/20">
      <div className="flex gap-8 sm:gap-12 animate-marquee whitespace-nowrap">
        {items.map((it, i) => (
          <span
            key={i}
            className="text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-3"
          >
            <span>{it}</span>
            <span className="text-accent-400 font-bold">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
