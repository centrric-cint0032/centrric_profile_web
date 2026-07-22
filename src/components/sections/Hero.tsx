import { ArrowRight, Settings, LayoutGrid, Calculator, Package, Factory, Users, ShoppingCart, Briefcase, Target, Truck, BarChart3, Hexagon } from 'lucide-react';
import { Button } from '../ui/Button';
import { useModal } from '../../hooks/useModal';

export function Hero() {
  const { openModal } = useModal();

  return (
    <section id="home" className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 overflow-hidden bg-white flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      {/* Background soft glow and minimal graphics */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] bg-brand-bg-sec blur-[80px] rounded-full"></div>

        {/* Subtle Grid Background */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#014C85 1px, transparent 1px), linear-gradient(90deg, #014C85 1px, transparent 1px)', backgroundSize: '64px 64px' }}></div>

        {/* Abstract Data Chart / Connecting Lines - Left Side */}
        <svg className="absolute -left-10 top-20 w-1/2 max-w-[600px] opacity-[0.03] text-brand-blue" viewBox="0 0 600 600" fill="none" aria-hidden="true">
          <path d="M0 500 C 150 500, 200 250, 350 350 C 450 400, 500 150, 600 100" stroke="currentColor" strokeWidth="3" strokeDasharray="12 12" />
          <path d="M0 500 L 0 600 L 600 600 L 600 100 C 500 150, 450 400, 350 350 C 200 250, 150 500, 0 500 Z" fill="currentColor" opacity="0.1" />
          <circle cx="350" cy="350" r="8" fill="currentColor" />
          <circle cx="160" cy="405" r="5" fill="currentColor" />
          <circle cx="480" cy="210" r="5" fill="currentColor" />
        </svg>

        {/* Abstract Network / Workflow Nodes - Right Side */}
        <svg className="absolute -right-10 top-32 w-1/3 max-w-[400px] opacity-[0.03] text-brand-blue" viewBox="0 0 400 600" fill="none" aria-hidden="true">
          <rect x="150" y="100" width="80" height="40" rx="8" stroke="currentColor" strokeWidth="2" />
          <rect x="250" y="250" width="80" height="40" rx="8" stroke="currentColor" strokeWidth="2" />
          <rect x="50" y="250" width="80" height="40" rx="8" stroke="currentColor" strokeWidth="2" />
          <rect x="150" y="400" width="80" height="40" rx="8" stroke="currentColor" strokeWidth="2" />

          <path d="M190 140 L190 190" stroke="currentColor" strokeWidth="2" />
          <path d="M190 190 L90 190 L90 250" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M190 190 L290 190 L290 250" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />

          <path d="M90 290 L90 350 L190 350 L190 400" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M290 290 L290 350 L190 350" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">

        <div className="flex justify-center mb-5">
        </div>

        {/* Title and Description */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-text mb-4 leading-[1.1]">
            Automate and Scale Your <br />
            <span className="text-brand-blue">Business Operations</span>
          </h1>

          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-xl mx-auto">
            End-to-end ERP implementation and digital transformation services. We simplify complex business processes with intuitive, modern software solutions.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8 w-full">
          <Button 
            size="md" 
            onClick={openModal}
            className="w-full sm:w-auto gap-2 shadow-sm font-semibold px-6 bg-[#0066FF] hover:bg-blue-600 text-white border-none rounded-lg"
          >
            Book a free consultation <ArrowRight size={16} />
          </Button>
          <Button 
            variant="outline" 
            size="md" 
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto gap-2 bg-white text-brand-text font-semibold px-6 border-gray-200 rounded-lg hover:bg-gray-50"
          >
            Explore ERP services
          </Button>
        </div>

        {/* Feature ticks / Trust markers */}
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-[11px] sm:text-xs text-brand-muted font-medium mb-10">
          <div className="flex items-center gap-1.5">
            <Hexagon size={14} className="text-brand-blue" />
            <span>Frappe framework specialists</span>
          </div>
          <div className="hidden sm:block w-px h-3 bg-gray-200"></div>
          <div className="flex items-center gap-1.5">
            <Settings size={14} className="text-brand-blue" />
            <span>ERP implementation experts</span>
          </div>
          <div className="hidden md:block w-px h-3 bg-gray-200"></div>
          <div className="flex items-center gap-1.5">
            <LayoutGrid size={14} className="text-brand-blue" />
            <span>Publisher on Frappe Cloud Marketplace</span>
          </div>
          <div className="hidden md:block w-px h-3 bg-gray-200"></div>
          <div className="flex items-center gap-1.5">
            <LayoutGrid size={14} className="text-brand-blue" />
            <span>ERPNext & Odoo implementation agency</span>
          </div>
        </div>

        {/* Media Section: ERP Dashboard Mockup */}
        <div className="relative mx-auto w-full max-w-4xl pt-15">
          <div className="relative rounded-xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-200 overflow-hidden p-1.5 transform transition-transform duration-700 hover:-translate-y-1">
            <div className="bg-white rounded-lg border border-gray-100 overflow-hidden h-full flex flex-col">

              {/* Browser Header */}
              <div className="h-10 border-b border-gray-100 flex items-center justify-between px-3 sm:px-4 bg-gray-50/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex items-center gap-2 px-6 py-1 bg-white rounded-full border border-gray-200 shadow-sm text-[10px] text-gray-500 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></div>
                  app.centrric.com / dashboard
                </div>
                <div className="text-[10px] text-gray-400 font-semibold px-2">
                  System Live
                </div>
              </div>

              {/* Main Dashboard Area */}
              <div className="p-5 sm:p-8 flex flex-col gap-8 bg-white flex-1">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">Active Modules</h2>
                    <p className="text-xs text-gray-500 mt-1">Centrric Global HQ</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
                    <LayoutGrid size={14} />
                    All Entities
                  </div>
                </div>

                {/* Module Icons Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4">
                  {[
                    { name: 'Accounting', icon: <Calculator size={16} /> },
                    { name: 'Inventory', icon: <Package size={16} /> },
                    { name: 'Manufacturing', icon: <Factory size={16} /> },
                    { name: 'HR & Payroll', icon: <Users size={16} /> },
                    { name: 'Sales & POS', icon: <ShoppingCart size={16} /> },
                    { name: 'Purchase', icon: <Briefcase size={16} /> },
                    { name: 'Projects', icon: <Target size={16} /> },
                    { name: 'Logistics', icon: <Truck size={16} /> },
                    { name: 'Reporting', icon: <BarChart3 size={16} /> },
                  ].map((module, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
                      <div className="w-14 h-14 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center justify-center group-hover:border-indigo-500 group-hover:shadow-md transition-all">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          {module.icon}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-gray-700 text-center leading-tight group-hover:text-indigo-600 transition-colors">{module.name}</span>
                    </div>
                  ))}
                </div>

                {/* KPI Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">CYCLE TIME</span>
                    <span className="text-2xl font-extrabold text-gray-900">-38%</span>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">ON-TIME DELIVERY</span>
                    <span className="text-2xl font-extrabold text-gray-900">+22 pts</span>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">MONTH-END CLOSE</span>
                    <span className="text-2xl font-extrabold text-gray-900">3 days</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
