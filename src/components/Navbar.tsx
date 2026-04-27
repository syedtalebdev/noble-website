'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import Logo from './Logo';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Campus', href: '#campus' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl shadow-[0_4px_30px_rgba(10,22,86,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex-shrink-0">
              <Logo variant={scrolled ? 'navy' : 'navy'} />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link text-sm font-medium text-brand-900 hover:text-brand-700 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href="#admissions"
                className="text-sm font-semibold text-brand-900 px-4 py-2 rounded-lg hover:bg-brand-50 transition-colors"
              >
                Apply Now
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-700 via-brand-800 to-brand-900 px-5 py-2.5 rounded-lg shadow-lg shadow-brand-900/30 hover:shadow-brand-900/50 hover:scale-105 transition-all"
              >
                Book a Tour
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-brand-50 text-brand-900"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-brand-950/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col animate-slide-in-right">
            <div className="flex items-center justify-between p-5 border-b border-brand-100">
              <Logo size={36} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg hover:bg-brand-50 text-brand-900"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col p-4 gap-1">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-lg text-brand-900 font-medium hover:bg-brand-50"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#admissions"
                onClick={() => setOpen(false)}
                className="mt-2 text-center text-white bg-gradient-to-r from-brand-700 to-brand-900 px-4 py-3 rounded-lg font-semibold"
              >
                Apply Now
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
