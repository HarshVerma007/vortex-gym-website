import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { ChevronRight, Play } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-zinc-950">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] -left-[5%] w-[600px] h-[600px] bg-brand-orange/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-[20%] right-0 w-[400px] h-[400px] bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-brand-orange font-display text-sm tracking-[0.5em] uppercase mb-6">
              Engineering Greatness
            </span>
            <h1 className="text-[12vw] md:text-[140px] font-display leading-[0.85] mb-12 uppercase tracking-[-0.05em]">
              LIMITLESS <br />
              <span className="text-stroke block">PERFORMANCE</span>
              <span className="text-white">HUMAN+</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-xl mb-12 leading-relaxed">
              We don't just build muscle; we architect elite physical machines. Join the future of high-intensity training with biometric integration and world-class coaching.
            </p>

            <div className="flex flex-col sm:flex-row gap-8">
              {/* <Button size="lg" className="flex items-center gap-2">
                Start Your Journey
              </Button> */}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Image/Element */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute -right-20 bottom-0 top-0 w-3/5 hidden xl:block pointer-events-none"
      >
        <div className="relative h-full flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-l from-zinc-950 via-transparent to-transparent z-20" />
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Athlete" 
            referrerPolicy="no-referrer"
            className="h-[80%] w-full object-cover grayscale brightness-50 contrast-125 rounded-bl-[100px] border-l border-b border-orange-600/20"
          />
          {/* Glowing Accents */}
          <div className="absolute left-10 top-1/4 w-32 h-32 bg-orange-600 blur-[80px] z-10" />
        </div>
      </motion.div>

      {/* Stats Bottom Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-zinc-900/40 backdrop-blur-md border-t border-white/5 py-8 hidden md:block">
        <div className="container mx-auto px-6 flex justify-between">
          {[
            { label: 'Elite Trainers', value: '25+' },
            { label: 'Modern Equipment', value: '150+' },
            { label: 'Active Members', value: '2,500+' },
            { label: 'Success Stories', value: '98%' },
          ].map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="text-3xl font-black italic text-zinc-100 group-hover:text-orange-500 transition-colors">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
