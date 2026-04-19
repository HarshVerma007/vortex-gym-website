import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { Services } from './components/home/Services';
import { Gallery } from './components/home/Gallery';
import { Trainers } from './components/home/Trainers';
import { Membership } from './components/home/Membership';
import { Testimonials } from './components/home/Testimonials';
import { Contact } from './components/home/Contact';
import { Cursor } from './components/shared/Cursor';
import { Dumbbell } from 'lucide-react';

const LoadingScreen = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
    className="fixed inset-0 z-[1000] bg-zinc-950 flex flex-col items-center justify-center"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <div className="w-16 h-16 bg-brand-orange shadow-[0_0_30px_rgba(255,95,0,0.8)] rounded-full" />
    </motion.div>
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: "200px" }}
      transition={{ duration: 2, ease: "easeInOut" }}
      className="h-1 bg-brand-orange mt-12 rounded-full shadow-[0_0_15px_rgba(255,107,0,0.5)]" 
    />
    <motion.span 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-4 text-[10px] font-display uppercase tracking-[0.5em] text-white/40 animate-pulse"
    >
      VORTEX SYSTEMS INITIALIZING
    </motion.span>
  </motion.div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 selection:bg-orange-600 selection:text-white">
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Cursor />
          <Navbar />
          <main>
            <Hero />
            <Services />
            <Gallery />
            <Trainers />
            <Membership />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </div>
  );
}
