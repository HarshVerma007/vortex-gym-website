import { motion } from 'motion/react';
import { SectionHeading } from '../ui/SectionHeading';

const galleryImages = [
  'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2071&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop',
];

export const Gallery = () => {
  return (
    <section className="py-32 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="VISUAL CHRONICLES" 
          subtitle="Inside the Arena" 
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-[800px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 0.98 }}
              className={`relative group overflow-hidden ${
                index === 0 ? 'row-span-2 col-span-2 md:col-span-1' : ''
              } ${index === 3 ? 'md:col-span-2' : ''}`}
            >
              <img 
                src={image} 
                alt="Gym Interior" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 border-0 group-hover:border-[12px] border-orange-600/30 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
