import { Section } from '../layout/Section';
import { ArrowRight } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform Redesign',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Fintech Mobile Application',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Logistics Dashboard',
      category: 'Enterprise Software',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    }
  ];

  return (
    <Section id="projects" bgSecondary>
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-sm font-bold text-brand-blue tracking-widest uppercase mb-2">Our Work</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">
            Featured Projects
          </h3>
          <p className="text-lg text-brand-muted">
            Explore some of our recent work and see how we've helped businesses transform their digital presence.
          </p>
        </div>
        <button className="text-brand-blue font-semibold flex items-center gap-2 hover:gap-3 transition-all">
          View All Projects <ArrowRight size={20} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
              <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-sm text-brand-muted mb-1">{project.category}</p>
            <h4 className="text-xl font-bold text-brand-text group-hover:text-brand-blue transition-colors">
              {project.title}
            </h4>
          </div>
        ))}
      </div>
    </Section>
  );
}
