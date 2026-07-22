import { Section } from '../layout/Section';
import { Quote } from 'lucide-react';
import { SectionBadge } from '../ui/SectionBadge';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      designation: 'Operations Director',
      company: 'Global Logistics Inc.',
      review: 'Centrric completely overhauled our supply chain operations. Their ERP implementation reduced our processing time by 40% and gave us unprecedented visibility into our inventory.',
    },
    {
      name: 'Michael Chen',
      designation: 'CFO',
      company: 'Apex Manufacturing',
      review: 'The financial modules provided by Centrric are robust and intuitive. We finally have a single source of truth for all our financial reporting and compliance needs.',
    },
    {
      name: 'Emma Rodriguez',
      designation: 'Head of Retail',
      company: 'Luxe Fashion Group',
      review: 'Seamless integration across our 50+ stores. The POS and inventory management system is flawless, and the support team has been exceptional from day one.',
    }
  ];

  return (
    <Section id="testimonials" bgSecondary>
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <SectionBadge title="Client Feedback" />
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">
            Trusted by Leaders
          </h2>
          <p className="text-lg text-brand-muted">
            Don't just take our word for it. Hear from the executives and operators who use our ERP solutions every day to drive their businesses forward.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative">
            <Quote className="absolute top-8 right-8 text-brand-bg-sec" size={48} />
            
            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
                </svg>
              ))}
            </div>
            
            <p className="text-brand-text mb-8 leading-relaxed relative z-10 font-medium">
              "{item.review}"
            </p>
            
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white shadow-sm flex-shrink-0" />
              <div>
                <h4 className="font-bold text-brand-text text-sm">{item.name}</h4>
                <p className="text-xs text-brand-muted">{item.designation}, {item.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
