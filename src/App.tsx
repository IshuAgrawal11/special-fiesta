import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Hero from './components/Hero';
import BountyGrid from './components/BountyGrid';
import DevilFruitTerminal from './components/DevilFruitTerminal';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';

function App() {
  const [hakiMode, setHakiMode] = useState(false);
  const { scrollYProgress } = useScroll();

  // Watermark appears after scrolling down
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.1, 0.1, 0]);

  useEffect(() => {
    if (hakiMode) {
      document.documentElement.classList.add('haki-mode');
    } else {
      document.documentElement.classList.remove('haki-mode');
    }
  }, [hakiMode]);

  return (
    <div className="min-h-screen bg-[var(--color-void)] text-white font-inter selection:bg-accent selection:text-white relative">
      <CustomCursor />

      {/* Film Grain Background Noise */}
      <div className="fixed inset-0 pointer-events-none z-[80] opacity-[0.03] mix-blend-screen" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* SVG Masking Watermark */}
      <motion.div
        style={{ opacity: watermarkOpacity }}
        className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center p-20 mix-blend-overlay"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="w-[80vw] h-[80vh] max-w-4xl max-h-4xl text-[var(--color-accent)]">
          {/* Jolly Roger Skull */}
          <path d="M12 4a5 5 0 0 0-5 5v2a5 5 0 0 0 10 0V9a5 5 0 0 0-5-5z" />
          <path d="M8 11h8" />
          <path d="M9 14v1a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1" />
          <path d="M12 11v6" />
          {/* Crossbones */}
          <line x1="4" y1="20" x2="20" y2="4" />
          <line x1="4" y1="4" x2="20" y2="20" />
          {/* Straw Hat line */}
          <path d="M5 8h14" />
        </svg>
      </motion.div>

      {/* Background scanlines overlay */}
      <div className="fixed inset-0 scanlines z-50 pointer-events-none opacity-50"></div>

      <main className="relative z-10">
        <section id="home">
          <Hero />
        </section>

        <section id="crew" className="py-20 px-6 max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-16 uppercase tracking-wider neon-text glitch-effect">
            Wanted <span className="text-[var(--color-neon-blue)]">Dead or Alive</span>
          </h2>
          <BountyGrid />
        </section>

        <section id="terminal" className="py-20 px-6 max-w-7xl mx-auto mb-32">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-16 uppercase tracking-wider neon-text glitch-effect">
            Akuma no Mi <span className="text-[var(--color-accent)]">DB</span>
          </h2>
          <DevilFruitTerminal />
        </section>
      </main>

      <Navigation hakiMode={hakiMode} toggleHakiMode={() => setHakiMode(!hakiMode)} />
    </div>
  );
}

export default App;
