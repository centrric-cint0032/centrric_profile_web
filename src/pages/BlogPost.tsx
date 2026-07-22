import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { blogs } from '../data/blogs';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  
  // Find the requested blog post
  const post = blogs.find(b => b.slug === slug);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // If the blog isn't found, redirect to home or show 404
  if (!post) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="bg-brand-bg pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/#blog" className="inline-flex items-center text-brand-muted hover:text-brand-blue font-medium mb-10 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Articles
        </Link>

        {/* Article Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 text-sm font-medium text-brand-muted mb-6">
            <span className="text-brand-blue px-3 py-1 bg-brand-blue/10 rounded-full font-bold">
              {post.category}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            <div className="flex items-center gap-1.5">
              <Calendar size={16} /> {post.date}
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-text mb-8 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm pb-8 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
              <User size={20} />
            </div>
            <div>
              <p className="font-bold text-brand-text text-base">{post.author}</p>
              <p className="text-brand-muted">5 min read</p>
            </div>
          </div>
        </div>

        {/* Feature Image */}
        <div className="w-full aspect-[21/9] md:aspect-[16/7] rounded-3xl overflow-hidden mb-16 shadow-xl border border-gray-100">
          <img 
            src={post.coverImage} 
            alt={post.title} 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Article Content */}
        <article 
          className="prose prose-lg prose-blue max-w-none 
            prose-headings:font-bold prose-headings:text-brand-text
            prose-p:text-brand-muted prose-p:leading-relaxed prose-p:mb-8
            prose-li:text-brand-muted prose-ul:mb-8
            prose-strong:text-brand-text prose-strong:font-bold
            bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

      </div>
    </div>
  );
}
