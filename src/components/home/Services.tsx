import { motion } from 'motion/react';
import { SectionHeading } from '../ui/SectionHeading';
import { Dumbbell, Zap, Target, Flame, ChevronRight } from 'lucide-react';

const services = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Personal Training',
    description: 'One-on-one sessions with elite performance coaches tailored to your specific goals and physiology.',
    color: 'from-orange-500 to-orange-700',
  },
  {
    icon: <Dumbbell className="w-8 h-8" />,
    title: 'Weight Training',
    description: 'Master the iron with our state-of-the-art heavy lifting zone and hypertrophy-focused protocols.',
    color: 'from-zinc-700 to-zinc-900',
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: 'CrossFit Elite',
    description: 'High-intensity functional movements designed to push your athletic capacity to the absolute edge.',
    color: 'from-orange-600 to-black',
  },
  {
    icon: <Flame className="w-8 h-8" />,
    title: 'Cardio Ignition',
    description: 'Extreme conditioning classes that maximize metabolic rate and cardiovascular endurance.',
    color: 'from-zinc-800 to-orange-900',
  },
];

export const Services = () => {
  return (
    <section id="programs" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="PREMIUM PROGRAMS" 
          subtitle="How we ignite" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative h-[450px] overflow-hidden glass-effect border border-white/10 rounded-3xl"
            >
              {/* Card Background Image/Gradient */}
              <div className="absolute inset-0 z-0">
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-10" />
                 <div className={`absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500 bg-gradient-to-tr ${service.color}`} />
              </div>

              <div className="relative z-20 h-full p-8 flex flex-col justify-end">
                <div className="mb-6 inline-flex p-4 rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-brand-orange group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-black transition-all duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-display mb-4 transition-colors group-hover:text-brand-orange uppercase">
                  {service.title}
                </h3>
                
                <p className="text-white/50 group-hover:text-white/80 text-sm leading-relaxed mb-6 transition-colors font-medium">
                  {service.description}
                </p>

                <a href="#" className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-black text-brand-orange opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  View Intel <ChevronRight className="w-3 h-3" />
                </a>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-orange-600/20 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
