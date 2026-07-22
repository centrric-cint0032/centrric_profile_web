import { Section } from '../layout/Section';
import { 
  Building2, Briefcase, Truck, Wrench, 
  Factory, Store, Box, HardHat, 
  Stethoscope, GraduationCap, ShoppingBag, Globe 
} from 'lucide-react';
import { SectionBadge } from '../ui/SectionBadge';

export function Industries() {
  const industries = [
    { name: 'Trading Companies', icon: <Building2 size={20} /> },
    { name: 'Service Companies', icon: <Briefcase size={20} /> },
    { name: 'Logistics', icon: <Truck size={20} /> },
    { name: 'Auto Spare Parts', icon: <Wrench size={20} /> },
    { name: 'Manufacturing', icon: <Factory size={20} /> },
    { name: 'Retail', icon: <Store size={20} /> },
    { name: 'Wholesale Distribution', icon: <Box size={20} /> },
    { name: 'Construction', icon: <HardHat size={20} /> },
    { name: 'Healthcare', icon: <Stethoscope size={20} /> },
    { name: 'Educational Institutions', icon: <GraduationCap size={20} /> },
    { name: 'E-commerce', icon: <ShoppingBag size={20} /> },
    { name: 'Online Businesses', icon: <Globe size={20} /> },
  ];

  return (
    <Section id="industries" className="bg-white">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-4">
          <SectionBadge title="Industries We Serve" />
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-6">
            Tailored for Your Vertical
          </h2>
          <p className="text-lg text-brand-muted mb-8">
            We understand that no two industries operate the same way. Our ERP implementations are customized to meet the unique regulatory, operational, and structural demands of your specific sector.
          </p>
        </div>
        
        <div className="lg:col-span-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {industries.map((industry, index) => (
              <div 
                key={index} 
                className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-brand-bg-sec/50 hover:bg-white hover:border-brand-blue/20 hover:shadow-sm transition-all cursor-default"
              >
                <div className="text-brand-blue opacity-80">
                  {industry.icon}
                </div>
                <span className="text-sm font-semibold text-brand-text">
                  {industry.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
