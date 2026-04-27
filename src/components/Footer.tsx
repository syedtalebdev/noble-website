import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

const SOCIAL = [
  {
    label: 'Instagram',
    path: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: 'Facebook',
    path: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: 'YouTube',
    path: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    path: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-brand-950 text-white pt-16 sm:pt-20 pb-8 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          <div className="lg:col-span-2 max-w-md">
            <div className="mb-5">
              <Logo variant="white" size={48} />
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              Noble Group of Schools — an SSC-affiliated institution with three campuses in
              Mumbai, serving over 2,400 students since 1998. Where every child shines.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-gradient-to-br hover:from-accent-400 hover:to-accent-500 hover:text-brand-950 flex items-center justify-center transition-all"
                  aria-label={s.label}
                >
                  <SocialIcon>{s.path}</SocialIcon>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="#about" className="hover:text-accent-400 transition-colors">About Noble</a></li>
              <li><a href="#programs" className="hover:text-accent-400 transition-colors">Programs</a></li>
              <li><a href="#campus" className="hover:text-accent-400 transition-colors">Our Campuses</a></li>
              <li><a href="#gallery" className="hover:text-accent-400 transition-colors">Gallery</a></li>
              <li><a href="#admissions" className="hover:text-accent-400 transition-colors">Admissions</a></li>
              <li><a href="#faq" className="hover:text-accent-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                <span>Hill Road, Bandra West<br />Mumbai 400 050</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent-400 flex-shrink-0" />
                <a href="tel:+919820011111" className="hover:text-accent-400 transition-colors">+91 98200 11111</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent-400 flex-shrink-0" />
                <a href="mailto:admissions@nobleschools.in" className="hover:text-accent-400 transition-colors">
                  admissions@nobleschools.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Noble Group of Schools. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-accent-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-accent-400 transition-colors">Anti-Ragging</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
