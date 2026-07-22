import { Section } from '../layout/Section';
import { ArrowRight } from 'lucide-react';
import { SectionBadge } from '../ui/SectionBadge';
import { Link } from 'react-router-dom';
import { blogs } from '../../data/blogs';

export function Blog() {
  return (
    <Section id="blog" bgSecondary>
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <SectionBadge title="Resources & News" />
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">
            Latest Insights
          </h2>
          <p className="text-lg text-brand-muted">
            Stay updated with the latest trends in enterprise software, business automation, and digital transformation.
          </p>
        </div>
        <a href="/#blog" className="text-brand-blue font-semibold flex items-center gap-2 hover:gap-3 transition-all pb-1">
          View All Articles <ArrowRight size={20} />
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((post, index) => (
          <Link 
            key={index}
            to={`/blog/${post.slug}`}
            className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src={post.coverImage} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-text shadow-sm">
                  {post.category}
                </span>
              </div>
            </div>
            
            <div className="p-8 flex flex-col flex-1">
              <div className="text-sm font-medium text-brand-muted mb-3">
                {post.date}
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-3 group-hover:text-brand-blue transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-brand-muted mb-6 line-clamp-3">
                {post.excerpt}
              </p>
              
              <div className="mt-auto flex items-center text-brand-blue font-semibold group-hover:gap-3 gap-2 transition-all">
                Read Article <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
