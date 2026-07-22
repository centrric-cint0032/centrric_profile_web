import { useNavigate } from 'react-router-dom';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { BookDemoButton } from '../ui/BookDemoButton';

export function CTA() {
  const navigate = useNavigate();

  return (
    <Section id="contact" className="relative overflow-hidden py-32" style={{ padding: 0 }}>
      <style>{`
        @keyframes meteor {
          0% {
            transform: rotate(45deg) translateX(-300px);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 0;
          }
          100% {
            transform: rotate(45deg) translateX(1500px);
            opacity: 0;
          }
        }
        
        .shooting-star {
          position: absolute;
          width: 150px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
          animation: meteor 4s linear infinite;
        }
        
        .shooting-star::before {
          content: '';
          position: absolute;
          top: 50%;
          right: 30px;
          transform: translateY(-50%);
          width: 3px;
          height: 3px;
          background: #fff;
          border-radius: 50%;
          box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.8);
        }
      `}</style>

      {/* Dark premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-brand-blue" />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0" 
           style={{ 
             backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 1px, transparent 1px)',
             backgroundSize: '32px 32px'
           }} 
      />

      {/* Shooting Stars Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="shooting-star" style={{ top: '10%', left: '20%', animationDelay: '0s', animationDuration: '3s' }} />
        <div className="shooting-star" style={{ top: '30%', left: '50%', animationDelay: '1.5s', animationDuration: '4s' }} />
        <div className="shooting-star" style={{ top: '5%', left: '70%', animationDelay: '0.8s', animationDuration: '3.5s' }} />
        <div className="shooting-star" style={{ top: '40%', left: '10%', animationDelay: '2.5s', animationDuration: '4.5s' }} />
        <div className="shooting-star" style={{ top: '60%', left: '80%', animationDelay: '3s', animationDuration: '3s' }} />
        <div className="shooting-star" style={{ top: '15%', left: '40%', animationDelay: '4s', animationDuration: '5s' }} />
      </div>

      {/* Ambient glowing orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] mix-blend-screen opacity-60 animate-pulse-slow" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-blue/30 rounded-full blur-[100px] mix-blend-screen opacity-60" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
          Ready to Transform Your <br className="hidden md:block" /> Business with ERP?
        </h2>
        <p className="text-xl text-indigo-100/80 mb-12 max-w-2xl leading-relaxed">
          Schedule a free consultation with our enterprise experts to discover how Centrric can streamline your operations and accelerate growth.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center w-full sm:w-auto">
          <BookDemoButton size="lg" className="bg-white !text-brand-blue hover:bg-gray-50 border-none w-full sm:w-auto px-8 py-4 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1" />
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => navigate('/contact')}
            className="border-indigo-300/30 text-white hover:bg-white/10 w-full sm:w-auto px-8 py-4 backdrop-blur-sm transition-all"
          >
            Contact Sales Team
          </Button>
        </div>
      </div>
    </Section>
  );
}
