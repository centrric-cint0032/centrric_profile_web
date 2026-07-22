import { Section } from '../layout/Section';
import { SectionBadge } from '../ui/SectionBadge';
import {
  Users, ShoppingCart, Briefcase, Calculator,
  Package, Factory, HeartHandshake, DollarSign,
  Target, HeadphonesIcon, FileBarChart, PieChart
} from 'lucide-react';

export function Modules() {
  const modules = [
    { name: 'CRM', description: 'Manage leads, pipeline, and customer relationships efficiently.', icon: <HeartHandshake size={24} /> },
    { name: 'Sales', description: 'Streamline quotations, sales orders, and invoicing processes.', icon: <ShoppingCart size={24} /> },
    { name: 'Purchase', description: 'Automate procurement, vendor management, and purchase orders.', icon: <Briefcase size={24} /> },
    { name: 'Accounts', description: 'Comprehensive financial accounting, ledgers, and taxation.', icon: <Calculator size={24} /> },
    { name: 'Inventory', description: 'Real-time stock tracking, warehouse management, and valuation.', icon: <Package size={24} /> },
    { name: 'Manufacturing', description: 'BOMs, work orders, capacity planning, and shop floor control.', icon: <Factory size={24} /> },
    { name: 'HR', description: 'Employee lifecycle, attendance, leaves, and performance.', icon: <Users size={24} /> },
    { name: 'Payroll', description: 'Automated salary processing, deductions, and tax compliance.', icon: <DollarSign size={24} /> },
    { name: 'Projects', description: 'Task management, timesheets, and project profitability.', icon: <Target size={24} /> },
    { name: 'Support', description: 'Helpdesk, ticketing, SLAs, and customer service portals.', icon: <HeadphonesIcon size={24} /> },
    { name: 'Reports', description: 'Customizable reporting engine for all business operations.', icon: <FileBarChart size={24} /> },
    { name: 'Analytics', description: 'Visual dashboards and business intelligence insights.', icon: <PieChart size={24} /> },
  ];

  return (
    <Section id="modules" bgSecondary>
      <div className="max-w-3xl mb-16">
        <SectionBadge title="Core Capabilities" />
        <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-6">
          Comprehensive ERP Modules
        </h2>
        <p className="text-lg text-brand-muted">
          Our integrated suite of applications covers every aspect of your business, ensuring seamless data flow and single-source-of-truth reliability.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {modules.map((module, index) => (
          <div
            key={index}
            className="group bg-white aspect-square rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all duration-300 flex flex-col items-center justify-center gap-3 cursor-pointer p-4 hover:-translate-y-1"
          >
            <div className="text-brand-blue group-hover:scale-110 transition-transform duration-300">
              {module.icon}
            </div>
            <h3 className="font-bold text-sm text-brand-text group-hover:text-brand-blue transition-colors text-center leading-tight">
              {module.name}
            </h3>
          </div>
        ))}
      </div>
    </Section>
  );
}
