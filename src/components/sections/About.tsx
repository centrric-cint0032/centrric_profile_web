import { Section } from '../layout/Section';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import logo from '../../assets/logo.png';
import { SectionBadge } from '../ui/SectionBadge';

export function About() {
  const specializedServices = [
    { title: 'ZATCA Integration', desc: 'Fully compliant Phase 2 e-invoicing for KSA.' },
    { title: 'UAE E-Invoicing', desc: 'Ready for FTA corporate tax & invoicing mandates.' },
    { title: 'Frappe Custom Apps', desc: 'Tailored modules built natively on the Frappe framework.' },
    { title: 'Seamless ERPNext', desc: 'End-to-end implementation with zero disruption.' }
  ];

  return (
    <Section id="about" className="bg-white">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* Left Side: Animation (lg:col-span-6) */}
        <div className="relative order-2 lg:order-1 lg:col-span-6 w-full max-w-lg mx-auto lg:max-w-none">
          <div className="aspect-square bg-brand-blue rounded-full overflow-hidden relative z-10 shadow-xl flex items-center justify-center">

            {/* Connecting lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" preserveAspectRatio="none">
              <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-30" />
              <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-30" />
              <line x1="50%" y1="50%" x2="50%" y2="75%" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-30" />
            </svg>

            {/* Rotating dashed rings - Updated to % for better scaling */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] border-2 border-white/20 rounded-full border-dashed animate-[spin_15s_linear_infinite] z-0"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-2 border-white/10 rounded-full border-dashed animate-[spin_25s_linear_infinite_reverse] z-0"></div>

            {/* Central Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-24 h-24 bg-white rounded-full shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center justify-center border-[3px] border-brand-blue/20 relative">
                <img src={logo} alt="Centrric Logo" className="w-16 h-auto object-contain relative z-10" />
                <div className="absolute inset-0 rounded-full bg-white/30 animate-ping" style={{ animationDuration: '3s' }}></div>
              </div>
            </div>

            {/* Satellite 1: ERPNext (Top) */}
            <div className="absolute top-[10%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/20 hover:scale-110 transition-transform cursor-pointer animate-bounce text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap" style={{ animationDuration: '4s' }}>
                ERPNext
              </div>
            </div>

            {/* Satellite 2: Odoo (Top Right) */}
            <div className="absolute top-[25%] left-[81%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/20 hover:scale-110 transition-transform cursor-pointer animate-bounce text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap" style={{ animationDuration: '5s', animationDelay: '0.5s' }}>
                Odoo
              </div>
            </div>

            {/* Satellite 3: AI Integration (Mid Right) */}
            <div className="absolute top-[59%] left-[89%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/20 hover:scale-110 transition-transform cursor-pointer animate-bounce text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap" style={{ animationDuration: '4.5s', animationDelay: '1s' }}>
                AI Integration
              </div>
            </div>

            {/* Satellite 4: E-Commerce (Bottom Right) */}
            <div className="absolute top-[86%] left-[67.5%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/20 hover:scale-110 transition-transform cursor-pointer animate-bounce text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap" style={{ animationDuration: '5.5s', animationDelay: '0.2s' }}>
                E-Commerce
              </div>
            </div>

            {/* Satellite 5: Web Apps (Bottom Left) */}
            <div className="absolute top-[86%] left-[32.5%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/20 hover:scale-110 transition-transform cursor-pointer animate-bounce text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap" style={{ animationDuration: '4.2s', animationDelay: '0.8s' }}>
                Web Apps
              </div>
            </div>

            {/* Satellite 6: Mobile Apps (Mid Left) */}
            <div className="absolute top-[59%] left-[11%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/20 hover:scale-110 transition-transform cursor-pointer animate-bounce text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap" style={{ animationDuration: '4.8s', animationDelay: '0.4s' }}>
                Mobile Apps
              </div>
            </div>

            {/* Satellite 7: WhatsApp Auto (Top Left) */}
            <div className="absolute top-[25%] left-[19%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-white/20 hover:scale-110 transition-transform cursor-pointer animate-bounce text-white text-[10px] sm:text-xs font-semibold whitespace-nowrap" style={{ animationDuration: '5.2s', animationDelay: '0.7s' }}>
                WhatsApp Auto
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Content (lg:col-span-6) */}
        <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-6">
          <SectionBadge title="About Centrric" />

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-text mb-6 leading-[1.1]">
            Global Expertise, Local Compliance
          </h2>

          <p className="text-base sm:text-lg text-brand-muted mb-10 leading-relaxed max-w-2xl">
            Centrric is a premier ERP consulting and implementation firm. We don't just deploy software; we architect solutions that strictly align with regional compliance mandates while scaling your global operations.
          </p>

          {/* Specialized Services / Compliance */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {specializedServices.map((service, index) => (
              <div key={index} className="flex gap-4 p-4 rounded-xl bg-brand-bg-sec/50 border border-transparent hover:border-gray-200 transition-colors">
                <div className="mt-1">
                  <ShieldCheck className="text-brand-blue" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text text-sm mb-1">{service.title}</h4>
                  <p className="text-xs text-brand-muted leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end w-full mt-2">
            <a href="#about-detailed" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-transparent border border-gray-200 text-brand-text font-semibold hover:border-brand-blue hover:text-brand-blue transition-all group">
              More About Centrric
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </Section>
  );
}
