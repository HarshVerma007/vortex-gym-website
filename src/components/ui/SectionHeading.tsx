import { motion } from 'motion/react';
import React from 'react';
import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading = ({ title, subtitle, align = 'center', className }: SectionHeadingProps) => {
  return (
    <div className={cn('mb-16', align === 'center' ? 'text-center' : 'text-left', className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-brand-orange font-display text-xs tracking-[0.5em] uppercase mb-4 block">
          {subtitle}
        </span>
        <h2 className="text-5xl md:text-8xl font-display leading-[0.9] tracking-[-0.05em]">
          {title.split(' ').map((word, i) => (
            <span key={i} className={i % 2 === 1 ? 'text-brand-orange' : 'text-white'}>
              {word}{' '}
            </span>
          ))}
        </h2>
        <div className={cn(
          'h-1 bg-orange-600 mt-6',
          align === 'center' ? 'mx-auto w-24' : 'w-24'
        )} />
      </motion.div>
    </div>
  );
};
