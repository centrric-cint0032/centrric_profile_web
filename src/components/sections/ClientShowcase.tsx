import { Section } from '../layout/Section';
import { useEffect, useRef } from 'react';

import cadfourLogo from '../../assets/company logos/cadfour.svg';
import ebkLogo from '../../assets/company logos/ebk.jpeg';
import ithLogo from '../../assets/company logos/ith.png';
import enviroLogo from '../../assets/company logos/new_enviro_ logo.jpg';

export function ClientShowcase() {
  const logos = [cadfourLogo, ebkLogo, ithLogo, enviroLogo];
  // Repeat the logos enough times to fill a wide screen for the continuous scroll
  const clients = [...logos, ...logos, ...logos, ...logos, ...logos, ...logos];
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    
    const updateFocus = () => {
      if (containerRef.current) {
        const container = containerRef.current;
        const containerRect = container.getBoundingClientRect();
        // Calculate the absolute center of the viewport/container
        const containerCenter = containerRect.left + containerRect.width / 2;
        
        const logoElements = container.querySelectorAll('.client-logo-wrapper');
        
        logoElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const elCenter = rect.left + rect.width / 2;
          const distance = Math.abs(containerCenter - elCenter);
          
          // If the logo is within 200px of the center, remove grayscale and opacity
          if (distance < 200) {
            el.classList.remove('grayscale', 'opacity-40');
            el.classList.add('scale-110', 'opacity-100');
          } else {
            el.classList.add('grayscale', 'opacity-40');
            el.classList.remove('scale-110', 'opacity-100');
          }
        });
      }
      animationFrameId = requestAnimationFrame(updateFocus);
    };
    
    animationFrameId = requestAnimationFrame(updateFocus);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <Section id="clients" className="bg-white border-y border-gray-100 py-12 md:py-16" containerClassName="overflow-hidden">
      <div className="mb-8 text-center md:text-left">
        <p className="text-sm font-semibold text-brand-muted uppercase tracking-widest">
          Trusted by industry leaders
        </p>
      </div>
      
      {/* CSS-based infinite scroll marquee */}
      <div className="relative w-full flex overflow-hidden" ref={containerRef}>
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />
        
        <div className="flex animate-marquee gap-12 md:gap-20 items-center whitespace-nowrap min-w-full py-4">
          {clients.concat(clients).map((logo, index) => (
            <div 
              key={index} 
              className="client-logo-wrapper w-32 h-14 md:w-48 md:h-20 flex-shrink-0 flex items-center justify-center transition-all duration-300 ease-out cursor-pointer grayscale opacity-40 px-4"
            >
              <img 
                src={logo} 
                alt={`Client Logo ${index}`} 
                className="max-w-full max-h-full object-contain mix-blend-multiply" 
              />
            </div>
          ))}
        </div>
      </div>
      
      {/* Tailwind config needs to have keyframes for marquee, but we can use simple inline styles for the effect if needed, or assume standard Tailwind extension. We'll add custom CSS in index.css later if needed, or just use flex row. */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          width: 200%;
        }
      `}</style>
    </Section>
  );
}
