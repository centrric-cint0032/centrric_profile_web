import { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, LayoutDashboard, Settings, Smartphone, ShieldCheck, Map, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';
import cenPosImg from '../assets/product images/cen.png';

export function CenPosCaseStudy() {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-brand-bg pt-32 pb-24 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center text-brand-muted hover:text-brand-blue font-medium mb-12 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Home
        </Link>

        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 text-sm font-bold uppercase tracking-wider text-brand-blue mb-6">
            Ecosystem Case Study
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-brand-text mb-8 leading-tight">
            Building the Cen POS Ecosystem
          </h1>
          <p className="text-xl text-brand-muted leading-relaxed">
            A comprehensive Point of Sale ecosystem developed using Electron.js for the desktop application layer and powered by ERPNext/Frappe as the robust backend platform.
          </p>
        </div>

        {/* Feature Image */}
        <div className="w-full aspect-[21/9] rounded-[2rem] overflow-hidden mb-20 shadow-2xl border border-gray-100">
          <img src={cenPosImg} alt="Cen POS Dashboard" className="w-full h-full object-cover" />
        </div>

        {/* The Journey */}
        <div className="bg-white rounded-[2rem] p-10 md:p-16 shadow-lg border border-gray-100 mb-20">
          <h2 className="text-3xl font-bold text-brand-text mb-6 flex items-center gap-3">
            <Map className="text-brand-blue" size={32} /> The Journey
          </h2>
          <p className="text-lg text-brand-muted leading-relaxed">
            To build a truly effective retail ecosystem, we knew we couldn't just guess requirements from a boardroom. Our engineering and consulting teams traveled directly to the real spot in Saudi Arabia to verify and study their actual workflow. By analyzing real retail operations, warehouse logistics, and field van sales on the ground, we created a tailored design that perfectly satisfied their complex requirements.
          </p>
        </div>

        {/* Core Capabilities */}
        <h2 className="text-3xl font-bold text-brand-text mb-10">Core Capabilities</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-24">
          
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center mb-6">
              <Calculator size={24} />
            </div>
            <h3 className="text-xl font-bold text-brand-text mb-4">Sales Management</h3>
            <ul className="space-y-3">
              {['Fast billing and invoicing', 'Barcode scanning support', 'Multi-payment method handling', 'Customer management'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-brand-muted">
                  <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6">
              <LayoutDashboard size={24} />
            </div>
            <h3 className="text-xl font-bold text-brand-text mb-4">Inventory Control</h3>
            <ul className="space-y-3">
              {['Real-time stock updates', 'Multi-warehouse support', 'Product catalog management', 'Stock transfer monitoring'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-brand-muted">
                  <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6">
              <Settings size={24} />
            </div>
            <h3 className="text-xl font-bold text-brand-text mb-4">Accounting Integration</h3>
            <ul className="space-y-3">
              {['ERPNext-based accounting', 'General ledger integration', 'Financial reporting', 'Tax management'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-brand-muted">
                  <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center mb-6">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold text-brand-text mb-4">Security & Multi-Branch</h3>
            <ul className="space-y-3">
              {['Centralized multi-branch management', 'Role-based access control', 'Secure data synchronization', 'Offline and online support'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-brand-muted">
                  <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Ecosystem Apps */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-brand-text mb-4">Cen POS Ecosystem Applications</h2>
          <p className="text-lg text-brand-muted mb-12">
            To extend the capabilities of Cen POS, Centrric Innovations has developed specialized mobile applications for different business stakeholders.
          </p>

          <div className="space-y-12">
            
            {/* App 1 */}
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-md flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/3">
                <div className="w-16 h-16 bg-brand-bg text-brand-blue rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                  <LayoutDashboard size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-text mb-4">Cen Reports App</h3>
                <p className="text-brand-muted leading-relaxed">
                  Provides business owners, managers, and decision-makers with instant access to critical business insights directly from their mobile devices, transforming complex data into easy-to-understand dashboards.
                </p>
              </div>
              <div className="lg:w-2/3 bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h4 className="font-bold text-brand-text mb-6">Key Features</h4>
                <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                  {['Sales performance reports', 'Profit & loss analysis', 'Periodic summaries', 'Outstanding receivables/payables', 'Inventory valuation', 'Branch-wise performance'].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm font-medium text-brand-text">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* App 2 */}
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-md flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/3">
                <div className="w-16 h-16 bg-brand-bg text-brand-blue rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                  <Settings size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-text mb-4">Cen Warehouse App</h3>
                <p className="text-brand-muted leading-relaxed">
                  Designed for warehouse staff and inventory managers to efficiently handle operations from mobile devices. Significantly reduces paperwork while improving accuracy and speed.
                </p>
              </div>
              <div className="lg:w-2/3 bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h4 className="font-bold text-brand-text mb-6">Key Features</h4>
                <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                  {['Inter-warehouse stock transfers', 'Approval workflows', 'Goods receipt management', 'Supplier delivery verification', 'Delivery note creation', 'Stock counting & scanning'].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm font-medium text-brand-text">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* App 3 */}
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-md flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/3">
                <div className="w-16 h-16 bg-brand-bg text-brand-blue rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                  <Smartphone size={32} />
                </div>
                <h3 className="text-2xl font-bold text-brand-text mb-4">Cen Van Sales App</h3>
                <p className="text-brand-muted leading-relaxed">
                  A fully featured mobile solution developed specifically for field sales teams and van sales operations. Enables representatives to manage visits, create invoices, and collect payments on the field.
                </p>
              </div>
              <div className="lg:w-2/3 bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h4 className="font-bold text-brand-text mb-6">Key Features</h4>
                <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
                  {['Mobile order taking & invoicing', 'Customer-specific pricing', 'Customer visit planning', 'Route optimization', 'Cash & digital payment collection', 'Proof of delivery tracking'].map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm font-medium text-brand-text">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" /> {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
