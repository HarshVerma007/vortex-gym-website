import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 py-32 overflow-hidden relative">
      {/* Background Big Text */}
      <div className="absolute bottom-0 left-0 w-full select-none pointer-events-none opacity-[0.05] transform translate-y-1/2">
        <span className="text-[25vw] font-display uppercase leading-none text-white whitespace-nowrap tracking-[-0.05em]">
          VORTEX PERFORMANCE
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-10">
              <div className="w-5 h-5 bg-brand-orange rounded-full shadow-[0_0_15px_rgba(255,95,0,0.8)]" />
              <span className="font-display text-2xl tracking-[-0.05em]">
                VORTEX
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-xs">
              Elite athletic facility blending biometric intelligence with visceral physical training.
            </p>
            <div className="flex gap-6">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-white/40 hover:text-brand-orange transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-[10px] tracking-[.4em] uppercase mb-10 text-white/20">Operational</h4>
            <ul className="space-y-4">
              {['Facility Tour', 'Bio-Metric Labs', 'Programs', 'Elite Trainers', 'Success Vault'].map(item => (
                <li key={item}>
                  <a href="#" className="text-[11px] uppercase tracking-widest font-bold text-white/50 hover:text-brand-orange transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Links */}
          <div>
            <h4 className="font-display text-[10px] tracking-[.4em] uppercase mb-10 text-white/20">Intel</h4>
            <ul className="space-y-4">
              {['Blog/News', 'Privacy Protocol', 'Service Terms', 'Careers', 'Sponsorship'].map(item => (
                <li key={item}>
                  <a href="#" className="text-[11px] uppercase tracking-widest font-bold text-white/50 hover:text-brand-orange transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-[10px] tracking-[.4em] uppercase mb-10 text-white/20">Transmission</h4>
            <p className="text-white/40 text-[10px] ml-1 uppercase tracking-[.2em] leading-relaxed mb-8 font-bold">Receive tactical updates.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-[11px] uppercase font-bold tracking-[.3em] focus:outline-none focus:border-brand-orange transition-colors"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-orange font-bold text-[10px] uppercase tracking-[.4em]">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-10">
          <div className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/20">
            © 2026 VORTEX PERFORMANCE SYSTEMS.
          </div>
          <div className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/20 flex gap-10">
            <a href="#" className="hover:text-brand-orange">Security</a>
            <a href="#" className="hover:text-brand-orange">Privacy</a>
            <a href="#" className="hover:text-brand-orange">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
