import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Dumbbell, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Programs', href: '#programs' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Membership', href: '#membership' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b border-white/10 ${
        isScrolled ? 'glass-effect py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-5 h-5 bg-brand-orange rounded-full shadow-[0_0_15px_rgba(255,95,0,0.8)]" />
          <span className="font-display text-2xl tracking-[-0.05em]">
            VORTEX
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/60 hover:text-brand-orange transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="h-4 w-px bg-white/10 ml-4 hidden lg:block" />
          <div className="text-[10px] tracking-[0.3em] text-white/40 font-bold ml-4 hidden lg:block">
            LONDON / UK
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-zinc-100"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass-effect border-t border-white/10"
        >
          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm uppercase tracking-widest font-bold text-zinc-100"
              >
                {link.name}
              </a>
            ))}
            <Button className="w-full">Join Now</Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};
