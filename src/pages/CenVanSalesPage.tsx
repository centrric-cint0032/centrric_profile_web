import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { 
  ShoppingCart, 
  Map, 
  Wallet, 
  Truck,
  LineChart,
  CheckCircle2 
} from 'lucide-react';
import bannerImg from '../assets/product images/cen vansales.png';

export function CenVanSalesPage() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    {
      title: 'Sales Operations',
      icon: <ShoppingCart className="w-8 h-8 text-indigo-400" />,
      features: ['Mobile order taking', 'Instant invoicing', 'Product catalog management', 'Customer-specific pricing'],
      gradient: 'from-indigo-500/10 to-purple-500/10',
      border: 'border-indigo-500/20'
    },
    {
      title: 'Route Management',
      icon: <Map className="w-8 h-8 text-teal-400" />,
      features: ['Customer visit planning', 'Route optimization', 'Territory management'],
      gradient: 'from-teal-500/10 to-emerald-500/10',
      border: 'border-teal-500/20'
    },
    {
      title: 'Payment Collection',
      icon: <Wallet className="w-8 h-8 text-blue-400" />,
      features: ['Cash collection', 'Digital payment recording', 'Outstanding balance tracking'],
      gradient: 'from-blue-500/10 to-cyan-500/10',
      border: 'border-blue-500/20'
    },
    {
      title: 'Delivery Management',
      icon: <Truck className="w-8 h-8 text-fuchsia-400" />,
      features: ['Delivery confirmation', 'Proof of delivery', 'Real-time status updates'],
      gradient: 'from-fuchsia-500/10 to-pink-500/10',
      border: 'border-fuchsia-500/20'
    },
    {
      title: 'Reporting',
      icon: <LineChart className="w-8 h-8 text-amber-400" />,
      features: ['Daily sales reports', 'Collection reports', 'Route performance analysis'],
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
            className="w-full h-[40vh] md:h-[60vh] rounded-[3rem] overflow-hidden relative shadow-2xl shadow-indigo-500/10 ring-1 ring-white/10 bg-slate-900/50 flex items-center justify-center"
          >
            <img 
              src={bannerImg} 
              alt="Cen Van Sales App" 
              className="w-[80%] md:w-[60%] h-auto object-contain z-10 drop-shadow-2xl"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent z-20" />
            
            {/* Banner Text */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 lg:p-20 z-30">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-6">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                  <span className="text-sm font-medium tracking-wider text-indigo-100 uppercase">Field Operations</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
                  Cen <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Van Sales</span>
                </h1>
                <p className="text-xl md:text-2xl text-indigo-100/80 max-w-2xl font-light">
                  A fully featured mobile solution designed specifically for field sales teams and van sales operations.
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
                  Empower your sales team <br/>
                  <span className="italic font-light text-indigo-300">directly on the field.</span>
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
                  The <span className="text-white font-medium">Cen Van Sales App</span> brings the power of your centralized POS and ERP system directly to your field representatives.
                </p>
                <p>
                  It enables your team to seamlessly manage customer visits, create instant invoices, collect payments, and track deliveries without ever needing to return to the office, ensuring your business never misses a beat on the road.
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
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">App Features</h2>
              <p className="text-xl text-slate-400 font-light max-w-3xl mx-auto">Everything a field sales agent needs for a successful day.</p>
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
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 relative z-10">Accelerate your field sales today.</h2>
              <button className="relative z-10 px-8 py-4 rounded-full bg-white text-indigo-950 font-bold text-lg hover:bg-indigo-50 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]">
                Start Free Trial
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
