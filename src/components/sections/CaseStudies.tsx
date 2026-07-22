import { Section } from '../layout/Section';
import { ArrowRight, Globe2 } from 'lucide-react';
import { SectionBadge } from '../ui/SectionBadge';
import { Link } from 'react-router-dom';
import cenPosImg from '../../assets/product images/cen.png'; // We can use the existing cen-pos image as a background/feature

export function CaseStudies() {
  return (
    <Section id="case-studies" className="bg-white">
      <div className="max-w-3xl mb-12">
        <SectionBadge title="Featured Case Study" />
        <h2 className="text-4xl md:text-5xl font-bold text-brand-text mb-6">
          Real Results, Real Impact
        </h2>
        <p className="text-lg text-brand-muted">
          Read how we partnered with organizations to solve complex operational challenges by deeply understanding their ground realities.
        </p>
      </div>

      <div className="w-full rounded-[2rem] bg-brand-bg-sec overflow-hidden border border-gray-100 shadow-lg flex flex-col lg:flex-row group">
        {/* Left Side: Content */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center w-full lg:w-1/2">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 mb-6 rounded-full bg-brand-blue/10 text-xs font-bold uppercase tracking-wider text-brand-blue">
            <Globe2 size={14} /> Saudi Arabia Expansion
          </div>
          
          <h3 className="text-3xl font-extrabold text-brand-text mb-4">
            Building the Cen POS Ecosystem
          </h3>
          
          <p className="text-brand-muted mb-8 leading-relaxed text-lg">
            To build a truly effective retail ecosystem, we couldn't just guess from a boardroom. Our team traveled to Saudi Arabia to conduct an on-the-ground workflow study—analyzing real retail operations, warehouse logistics, and field van sales. The result? A perfectly tailored ecosystem powered by ERPNext.
          </p>
          
          <Link 
            to="/case-study/cen-pos" 
            className="inline-flex items-center self-start px-8 py-4 rounded-full bg-brand-blue text-white font-bold shadow-lg shadow-brand-blue/30 hover:bg-blue-700 transition-all hover:scale-105"
          >
            Read the Full Journey <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>

        {/* Right Side: Image/Visual */}
        <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg-sec to-transparent z-10 lg:w-32 hidden lg:block" />
          <img 
            src={cenPosImg} 
            alt="Cen POS Ecosystem" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </Section>
  );
}
