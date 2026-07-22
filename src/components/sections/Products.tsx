import { Section } from '../layout/Section';
import { ArrowRight, Box } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionBadge } from '../ui/SectionBadge';
// import ottoImg from '../../assets/otto.png';
import cenReport from '../../assets/product images/cen report.png';
import cen from '../../assets/product images/cen.png';
import cenVansales from '../../assets/product images/cen vansales.png';
import cenInventory from '../../assets/product images/cen inventory.png';



export function Products() {
  const products = [
    // {
    //   name: 'OTTO Spare Parts Management',
    //   description: 'Advanced system built on Odoo ERP for inventory, procurement, and workflow automation in spare parts operations.',
    //   tag: 'Enterprise ERP',
    //   gradient: 'from-blue-900 to-blue-600',
    //   image: ottoImg,
    //   imageClass: 'object-contain'
    // },
    {
      name: 'Cen POS Ecosystem',
      description: 'Comprehensive Point of Sale ecosystem powered by ERPNext/Frappe for retail and multi-branch businesses.',
      tag: 'Retail Suite',
      gradient: 'from-purple-900 to-indigo-600',
      image: cen,
      imageClass: 'object-cover',
      link: '/products/cen-pos'
    },
    {
      name: 'Cen Reports App',
      description: 'Mobile application providing instant access to critical business insights, complex accounting data, and dashboards.',
      tag: 'Mobile App',
      gradient: 'from-teal-900 to-cyan-700',
      image: cenReport,
      imageClass: 'object-cover',
      link: '/products/cen-reports'
    },
    {
      name: 'Cen Warehouse & Inventory',
      description: 'Mobile solution for warehouse staff to efficiently handle inventory operations, improving accuracy and speed.',
      tag: 'Mobile App',
      gradient: 'from-slate-900 to-blue-800',
      image: cenInventory,
      imageClass: 'object-cover',
      link: '/products/cen-warehouse'
    },
    {
      name: 'Cen Van Sales App',
      description: 'Fully featured mobile solution for field sales teams to manage visits, invoices, and track deliveries on the go.',
      tag: 'Mobile App',
      gradient: 'from-[#0f172a] to-[#3730a3]',
      image: cenVansales,
      imageClass: 'object-cover',
      link: '/products/cen-van-sales'
    }
  ];

  return (
    <Section id="products" className="bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <SectionBadge title="Our Ecosystem" />
          <h2 className="text-4xl md:text-5xl font-bold text-brand-text mb-6">
            Proprietary Products
          </h2>
          <p className="text-lg text-brand-muted max-w-xl">
            Beyond standard implementations, we have developed specialized software products to solve complex industry-specific challenges.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className={`w-full rounded-[2rem] bg-gradient-to-r ${product.gradient} overflow-hidden shadow-xl flex flex-col md:flex-row items-stretch`}
          >
            {/* Left Side: Content */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center w-full md:w-1/2 lg:w-5/12 text-white">
              <span className="inline-flex self-start px-3 py-1 mb-6 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-white/90">
                {product.tag}
              </span>

              <h3 className="text-3xl lg:text-4xl font-extrabold mb-4 leading-tight">
                {product.name}
              </h3>

              <p className="text-base lg:text-lg text-white/80 mb-8 leading-relaxed max-w-md">
                {product.description}
              </p>

              {product.link ? (
                <Link
                  to={product.link}
                  className="inline-flex items-center self-start px-6 py-3 rounded-full border border-white/30 hover:bg-white/10 hover:border-white transition-all text-sm font-bold group"
                >
                  {product.name} <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <a
                  href="#"
                  className="inline-flex items-center self-start px-6 py-3 rounded-full border border-white/30 hover:bg-white/10 hover:border-white transition-all text-sm font-bold group"
                >
                  {product.name} <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              )}
            </div>

            {/* Right Side: Image Logo Card */}
            <div className="w-full md:w-1/2 lg:w-7/12 relative flex items-center justify-end p-8 md:p-12 pl-0">
              {product.image ? (
                <div className="w-full aspect-video rounded-[2rem] bg-white shadow-xl flex items-center justify-center p-6 md:p-10 group-hover:scale-[1.02] transition-transform duration-500">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-full aspect-video rounded-[2rem] bg-white flex items-center justify-center shadow-xl p-6">
                  <Box className="text-gray-300 w-24 h-24" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
