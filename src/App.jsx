import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import AntiGravityResume from './components/AntiGravityResume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      <CustomCursor />
      <ParticleBackground />

      {!loading && (
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Navbar />
          <main>
            <Hero />
            <Projects />
            <Skills />
            <AntiGravityResume />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
