import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Programs from '@/components/Programs';
import Features from '@/components/Features';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Campus from '@/components/Campus';
import Admissions from '@/components/Admissions';
import FAQ from '@/components/FAQ';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <About />
      <Programs />
      <Features />
      <Gallery />
      <Testimonials />
      <Campus />
      <Admissions />
      <FAQ />
    </>
  );
}
