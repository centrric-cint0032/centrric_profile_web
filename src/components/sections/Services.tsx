import { Section } from '../layout/Section';
import { 
  Rocket, Cog, Wrench, 
  Database, GitMerge, GraduationCap, 
  Server, HeadphonesIcon, Stethoscope, 
  ArrowUpRight,
  Bot, Sparkles, Cpu
} from 'lucide-react';
import { SectionBadge } from '../ui/SectionBadge';

export function Services() {
  const services = [
    { 
      title: 'AI Implementation & Strategy', 
      icon: <Bot size={20} />, 
      description: 'Deploying AI models, custom chatbots, and automated decision-making engines tailored to your proprietary data.',
      badge: 'FOCUS'
    },
    { 
      title: 'AI-Powered ERP Integrations', 
      icon: <Sparkles size={20} />, 
      description: 'Integrating LLMs into Frappe and Odoo to automate data entry, intelligent search, and dynamic reporting.' 
    },
    { 
      title: 'Process Automation with AI', 
      icon: <Cpu size={20} />, 
      description: 'Replacing manual, repetitive business workflows with smart agents and RPA tools for maximum operational efficiency.' 
    },
    { 
      title: 'ERPNext Implementation', 
      icon: <Rocket size={20} />, 
      description: 'End-to-end ERPNext rollouts — discovery, configuration, data migration, training and go-live on v15.',
      badge: 'FLAGSHIP'
    },
    { 
      title: 'Odoo Implementation', 
      icon: <Cog size={20} />, 
      description: 'Odoo deployments across Community and Enterprise — with clean module selection and phased go-live.',
      badge: 'EXPERTS'
    },
    { 
      title: 'Custom Modules & Apps', 
      icon: <Wrench size={20} />, 
      description: 'Bespoke Frappe apps and Odoo modules — built to fit your process instead of forcing you into the default.' 
    },
    { 
      title: 'Data Migration', 
      icon: <Database size={20} />, 
      description: 'Migrate from Tally, SAP B1, QuickBooks, Zoho Books, Oracle NetSuite or Excel — with reconciliation and audit trails.' 
    },
    { 
      title: 'Integrations & APIs', 
      icon: <GitMerge size={20} />, 
      description: 'Connect ERPNext / Odoo to banks, payment gateways, shipping, e-commerce, WhatsApp, BI and government tax portals.' 
    },
    { 
      title: 'Training & Change Management', 
      icon: <GraduationCap size={20} />, 
      description: 'Role-based user training, super-user enablement and documentation — so your team actually adopts the system.' 
    },
    { 
      title: 'ERP Hosting & DevOps', 
      icon: <Server size={20} />, 
      description: 'Managed cloud hosting for ERPNext and Odoo — backups, monitoring, patching and high availability.' 
    },
    { 
      title: 'AMC & Support', 
      icon: <HeadphonesIcon size={20} />, 
      description: 'Annual maintenance contracts with SLA-backed response, proactive monitoring and quarterly improvement sprints.' 
    },
    { 
      title: 'System Health Check', 
      icon: <Stethoscope size={20} />, 
      description: 'Stuck with a slow, customized or abandoned system? A 2-week audit with a clear remediation roadmap.' 
    }
  ];

  return (
    <Section id="services" className="bg-white">
      {/* Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <SectionBadge title="SERVICES" />
          <h2 className="text-4xl md:text-5xl font-bold text-brand-text mb-6">
            Everything you need to<br className="hidden md:block" /> run ERPNext or Odoo
          </h2>
          <p className="text-lg text-brand-muted max-w-xl">
            We are a focused ERP practice — no generalist distractions. Every service is purpose-built around ERPNext (Frappe) and Odoo, delivered by senior functional and technical consultants.
          </p>
        </div>
        <div>
          <a href="#" className="inline-flex items-center text-sm font-bold text-brand-blue hover:text-blue-700 transition-colors">
            View all services <ArrowUpRight size={16} className="ml-1" />
          </a>
        </div>
      </div>

      {/* Services Grid (Seamless Borders) */}
      <div className="rounded-xl border border-gray-200 overflow-hidden bg-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px]">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 group hover:bg-gray-50/50 transition-colors flex flex-col h-full"
            >
              {/* Top Row: Icon & Badge */}
              <div className="flex items-start justify-between mb-8">
                <div className="w-12 h-12 rounded-xl bg-brand-blue flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
                  {service.icon}
                </div>
                {service.badge && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-[10px] font-bold text-brand-blue uppercase tracking-wider">
                    {service.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-brand-text mb-3">
                {service.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              {/* Action Link */}
              <a href="#" className="inline-flex items-center text-xs font-bold text-brand-blue hover:text-blue-700 transition-colors mt-auto">
                Learn more <ArrowUpRight size={14} className="ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
