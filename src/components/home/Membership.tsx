import { motion } from 'motion/react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Rookie',
    price: '49',
    features: ['Access to all zones', '1 Personal Training session', 'Standard locker access', 'Mobile App access'],
    isPopular: false,
  },
  {
    name: 'Elite',
    price: '99',
    features: ['Unlimited Guest passes', 'Full Spa access', 'Priority Class booking', '5 Personal Training sessions', 'Advanced Bio-feedback'],
    isPopular: true,
  },
  {
    name: 'Legend',
    price: '199',
    features: ['24/7 Priority Access', 'Private Bio-hacker Pod', 'Daily Protein supplements', 'Recovery Tech suite', 'Dedicated Head Coach'],
    isPopular: false,
  },
];

export const Membership = () => {
  return (
    <section id="membership" className="py-32 bg-zinc-950 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="CHOOSE YOUR LEVEL" 
          subtitle="Fuel the flame" 
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl overflow-hidden glass-effect border ${
                plan.isPopular ? 'border-brand-orange shadow-[0_0_40px_rgba(255,95,0,0.1)]' : 'border-white/10'
              } flex flex-col`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-brand-orange text-black text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1 translate-y-[-50%] mr-8">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-display uppercase tracking-wider mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-display text-brand-orange">$</span>
                <span className="text-7xl font-display leading-none">{plan.price}</span>
                <span className="text-white/40 uppercase text-[10px] tracking-widest font-bold">/ Mo</span>
              </div>

              <div className="space-y-4 mb-12 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-4">
                    <div className="text-brand-orange mt-1 shrink-0 font-bold">✓</div>
                    <span className="text-sm text-white/70 tracking-tight leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={plan.isPopular ? 'primary' : 'outline'} 
                className="w-full"
              >
                Select Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
