import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  ShoppingCart,
  Package,
  Calculator,
  Network,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  X
} from 'lucide-react';
import bannerImg from '../assets/cen_pos_banner.png';
import screen1 from '../assets/cen pos screenshots/screenshot1.png';
import screen2 from '../assets/cen pos screenshots/screenshot2.png';
import screen3 from '../assets/cen pos screenshots/screenshot3.png';
import screen4 from '../assets/cen pos screenshots/screenshot4.png';
import screen5 from '../assets/cen pos screenshots/screenshot5.png';

export function CenPosPage() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const carouselRef = useRef<HTMLDivElement>(null);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth * 0.75;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const capabilities = [
    {
      title: 'Sales Management',
      icon: <ShoppingCart className="w-8 h-8 text-indigo-400" />,
      features: ['Fast billing and invoicing', 'Barcode scanning support', 'Multi-payment method handling', 'Customer management'],
      gradient: 'from-indigo-500/10 to-purple-500/10',
      border: 'border-indigo-500/20'
    },
    {
      title: 'Inventory Control',
      icon: <Package className="w-8 h-8 text-teal-400" />,
      features: ['Real-time stock updates', 'Multi-warehouse support', 'Product catalog management', 'Stock transfer monitoring'],
      gradient: 'from-teal-500/10 to-emerald-500/10',
      border: 'border-teal-500/20'
    },
    {
      title: 'Accounting Integration',
      icon: <Calculator className="w-8 h-8 text-blue-400" />,
      features: ['ERPNext-based accounting', 'General ledger integration', 'Financial reporting', 'Tax management'],
      gradient: 'from-blue-500/10 to-cyan-500/10',
      border: 'border-blue-500/20'
    },
    {
      title: 'Multi-Branch Operations',
      icon: <Network className="w-8 h-8 text-fuchsia-400" />,
      features: ['Centralized management', 'Branch-wise reporting', 'Unified inventory visibility'],
      gradient: 'from-fuchsia-500/10 to-pink-500/10',
      border: 'border-fuchsia-500/20'
    },
    {
      title: 'Security & Performance',
      icon: <ShieldCheck className="w-8 h-8 text-amber-400" />,
      features: ['Role-based access control', 'Secure data synchronization', 'Offline and online operational support'],
      gradient: 'from-amber-500/10 to-orange-500/10',
      border: 'border-amber-500/20'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-200 selection:bg-indigo-500/30 overflow-hidden font-sans pt-20">

      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/10 blur-[150px]" />
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full bg-teal-900/10 blur-[100px]" />
      </div>

      <div className="relative z-10">
        {/* Banner Section */}
        <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full h-[40vh] md:h-[60vh] rounded-[3rem] overflow-hidden relative shadow-2xl shadow-indigo-500/10 ring-1 ring-white/10"
          >
            <img
              src={bannerImg}
              alt="Cen POS Ecosystem Banner"
              className="w-full h-full object-cover scale-105"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent" />

            {/* Banner Text */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 lg:p-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-6">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                  <span className="text-sm font-medium tracking-wider text-indigo-100 uppercase">Retail Ecosystem</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
                  Cen <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">POS</span>
                </h1>
                <p className="text-xl md:text-2xl text-indigo-100/80 max-w-2xl font-light">
                  The intelligent nervous system for modern retail and multi-branch enterprises.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Overview Section */}
        <section className="py-16 md:py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2"
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                  A unified vision of your <br />
                  <span className="italic font-light text-indigo-300">entire business ecosystem.</span>
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full lg:w-1/2 space-y-6 text-lg text-slate-300/90 leading-relaxed font-light"
              >
                <p>
                  Cen POS transcends traditional checkout software. It is a comprehensive Point of Sale ecosystem, meticulously crafted using <span className="text-white font-medium">Electron.js</span> for a robust desktop experience, and anchored by the formidable <span className="text-white font-medium">ERPNext/Frappe</span> backend platform.
                </p>
                <p>
                  Designed with scalability in mind, it provides retail stores, wholesalers, distributors, supermarkets, and complex multi-branch businesses with a singular, centralized hub. Here, sales, accounting, inventory management, and deep business analytics converge seamlessly.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Capabilities - Organic Grid */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Core Capabilities</h2>
              <p className="text-xl text-slate-400 font-light max-w-3xl mx-auto">Fluidly integrated features designed to empower every facet of your operation.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
              {capabilities.map((cap, idx) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`
                    group relative p-8 rounded-[2.5rem] 
                    bg-gradient-to-br ${cap.gradient} 
                    border ${cap.border}
                    backdrop-blur-sm overflow-hidden
                    hover:scale-[1.02] transition-all duration-500
                    ${idx === 3 ? 'md:col-span-2 lg:col-span-2 lg:col-start-1' : ''}
                    ${idx === 4 ? 'md:col-span-2 lg:col-span-1 lg:col-start-3' : ''}
                  `}
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 backdrop-blur-md group-hover:rotate-12 transition-transform duration-500">
                      {cap.icon}
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-6">{cap.title}</h3>

                    <ul className="space-y-4 mt-auto">
                      {cap.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5 opacity-70" />
                          <span className="text-slate-300 font-light text-sm md:text-base leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row justify-between items-end gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
                <span className="text-sm font-medium tracking-wider text-indigo-300 uppercase">Application Showcase</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Experience the Interface</h2>
              <p className="text-xl text-slate-400 font-light">
                A sleek, intuitive design ensuring your team can operate at peak efficiency with minimal training.
              </p>
            </motion.div>
            
            <div className="hidden md:flex gap-4 pb-2">
              <button onClick={() => scroll('left')} className="p-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-white cursor-pointer active:scale-95">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button onClick={() => scroll('right')} className="p-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-white cursor-pointer active:scale-95">
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="w-full">
            <div 
              ref={carouselRef} 
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 lg:px-8 pb-12 pt-4 [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {[screen5, screen1, screen2, screen3, screen4].map((img, idx) => (
                <motion.div 
                  key={idx}
                  onClick={() => setSelectedImg(img)}
                  className="w-[80vw] sm:w-[60vw] md:w-[450px] lg:w-[500px] snap-center rounded-2xl overflow-hidden shadow-2xl border border-white/10 shrink-0 relative bg-black/20 cursor-pointer group"
                >
                  <img src={img} alt={`Cen POS Screenshot ${idx + 1}`} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                     <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">View fullscreen</span>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Mobile Arrows */}
            <div className="flex md:hidden justify-center gap-6 mt-2">
              <button onClick={() => scroll('left')} className="p-4 rounded-full bg-white/5 active:bg-white/10 border border-white/10 transition-colors text-white cursor-pointer active:scale-95">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button onClick={() => scroll('right')} className="p-4 rounded-full bg-white/5 active:bg-white/10 border border-white/10 transition-colors text-white cursor-pointer active:scale-95">
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </section>

        {/* Bottom CTA / Closure */}
        <section className="py-24 relative">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="p-12 md:p-20 rounded-[3rem] bg-gradient-to-b from-indigo-900/40 to-transparent border border-indigo-500/20 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 relative z-10">Ready to transform your retail experience?</h2>
              <button className="relative z-10 px-8 py-4 rounded-full bg-white text-indigo-950 font-bold text-lg hover:bg-indigo-50 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]">
                Schedule a Demo
              </button>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0f]/90 backdrop-blur-lg p-4 sm:p-8" 
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-[95vw] max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/50"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImg(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-colors z-10 border border-white/10"
              >
                <X className="w-6 h-6" />
              </button>
              <img src={selectedImg} alt="Focused Screenshot" className="w-auto h-auto max-w-[95vw] max-h-[90vh] object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
