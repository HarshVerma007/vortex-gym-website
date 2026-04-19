import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Rivera',
    text: "The tech-integrated training here is unlike anything I've seen. My performance metrics have spiked by 40% in just 3 months.",
    role: 'Triathlete',
  },
  {
    name: 'Sarah Chen',
    text: "IgniteFit isn't just a gym; it's a high-performance lab. The atmosphere literally forces you to work harder.",
    role: 'Fitness Influencer',
  },
  {
    name: 'Jason Black',
    text: "Elite equipment, elite environment, elite results. The recovery suite alone is worth the membership.",
    role: 'Powerlifter',
  },
];

export const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-zinc-950/50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 select-none pointer-events-none flex items-center justify-center">
         <Quote className="w-[500px] h-[500px] text-white" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="CLIENT INTEL" 
          subtitle="Success transmissions" 
        />

        <div className="max-w-4xl mx-auto text-center h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              <Quote className="w-12 h-12 text-orange-600 mb-8" />
              <p className="text-2xl md:text-4xl font-display font-medium italic text-zinc-100 leading-tight mb-8">
                "{testimonials[index].text}"
              </p>
              <div>
                <span className="block text-xl font-black italic uppercase tracking-tighter text-white">
                  {testimonials[index].name}
                </span>
                <span className="text-[10px] uppercase font-black tracking-[0.3em] text-orange-600">
                  {testimonials[index].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-4 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 transition-all duration-300 ${
                i === index ? 'w-12 bg-orange-600' : 'w-4 bg-zinc-800'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
