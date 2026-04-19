import { motion } from 'motion/react';
import { SectionHeading } from '../ui/SectionHeading';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'ELIAS VANCE',
    role: 'HEAD OF PERFORMANCE',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'SARAH JANE',
    role: 'NUTRITION SPECIALIST',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'MARCUS THORNE',
    role: 'BODYBUILDING COACH',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop',
  },
];

export const Trainers = () => {
  return (
    <section id="trainers" className="py-32 bg-zinc-950">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="ELITE TRAINERS" 
          subtitle="Learn from the best" 
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative"
            >
              {/* Image Container */}
              <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 relative">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
                
                {/* Social Float */}
                <div className="absolute top-6 right-6 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                  <a href="#" className="w-10 h-10 bg-brand-orange flex items-center justify-center hover:opacity-80 transition-opacity">
                    <Instagram className="w-4 h-4 text-black" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-brand-orange flex items-center justify-center hover:opacity-80 transition-opacity">
                    <Twitter className="w-4 h-4 text-black" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-brand-orange flex items-center justify-center hover:opacity-80 transition-opacity">
                    <Linkedin className="w-4 h-4 text-black" />
                  </a>
                </div>
              </div>

              {/* Info Area */}
              <div className="mt-8 text-center md:text-left">
                <h3 className="text-2xl font-display tracking-tight group-hover:text-brand-orange transition-colors uppercase">
                  {trainer.name}
                </h3>
                <p className="text-brand-orange font-bold text-[10px] uppercase tracking-widest mt-2">
                  {trainer.role}
                </p>
                <div className="w-12 h-0.5 bg-brand-orange mt-4 md:mx-0 mx-auto" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
