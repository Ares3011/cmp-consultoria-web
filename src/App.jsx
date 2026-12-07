import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import FeaturesSection from './components/FeaturesSection/FeaturesSection';
import ManifestoSection from './components/ManifestoSection/ManifestoSection';
import IndustryArchive from './components/IndustryArchive/IndustryArchive';
import Footer from './components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const rootRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.manifesto-line', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.22,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top 72%',
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <FeaturesSection />
        <ManifestoSection />
        <IndustryArchive />
      </main>
      <Footer />
    </div>
  );
};

export default App;
