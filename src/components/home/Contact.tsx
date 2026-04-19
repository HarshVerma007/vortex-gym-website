import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '../ui/Button';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-brand-orange font-display text-xs tracking-[0.5em] uppercase mb-4 block">
              GET IN TOUCH
            </span>
            <h2 className="text-5xl md:text-7xl font-display uppercase mb-8 leading-[0.9]">
              VORTEX <span className="text-stroke">PROTOCOL.</span>
            </h2>
            <p className="text-white/60 mb-12 text-lg max-w-md leading-relaxed">
              Ready to break through? Reach out for a free physical assessment or custom membership quotes.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Phone />, label: 'Hotline', value: '+44 (0) 20 7946 0000' },
                { icon: <Mail />, label: 'Email', value: 'systems@vortex.io' },
                { icon: <MapPin />, label: 'Base', value: '782 Industrial Dr, London UK' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-6 group">
                  <div className="w-12 h-12 border border-white/10 rounded-xl flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-black transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold tracking-[.3em] text-white/40">
                      {item.label}
                    </div>
                    <div className="text-white font-bold tracking-tight">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 glass-effect border border-white/10 rounded-3xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-orange/10 blur-[100px]" />
            
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-[.4em] text-white/40 mb-3 ml-1">Identity</label>
                  <input 
                    type="text" 
                    placeholder="Harsh Verma"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-brand-orange transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-[.4em] text-white/40 mb-3 ml-1">Terminal</label>
                  <input 
                    type="email" 
                    placeholder="freelanceharsh007@gmail.com"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-brand-orange transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-[.4em] text-white/40 mb-3 ml-1">Classification</label>
                <select className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-brand-orange transition-colors appearance-none cursor-pointer">
                  <option>Performance Labs</option>
                  <option>Bio-Feedback</option>
                  <option>Elite Access</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-[.4em] text-white/40 mb-3 ml-1">Transmission</label>
                <textarea 
                  rows={4}
                  placeholder="Input your targets..."
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-brand-orange transition-colors"
                ></textarea>
              </div>
              <Button className="w-full flex items-center justify-center gap-3 py-6">
                Dispatch <Send className="w-4 h-4" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
