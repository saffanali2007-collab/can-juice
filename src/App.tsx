import React, { useEffect } from 'react';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import PlaygroundFruits from './components/PlaygroundFruits';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductShowcase from './components/ProductShowcase';
import IngredientsShowcase from './components/IngredientsShowcase';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen selection:bg-primary selection:text-white bg-[var(--color-brand-bg)]">
        <CustomCursor />
        <PlaygroundFruits />
        <Navbar />
        
        <main className="relative z-20">
          <Hero />
          <div className="reveal-on-scroll py-20">
            <About />
          </div>
          <div className="reveal-on-scroll py-20">
            <ProductShowcase />
          </div>
          <div className="reveal-on-scroll py-20">
            <Gallery />
          </div>
          <div className="reveal-on-scroll py-20">
            <Testimonials />
          </div>
          <div className="reveal-on-scroll py-20">
            <Contact />
          </div>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
};

export default App;
