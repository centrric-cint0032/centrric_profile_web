import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HomeProvider } from '../components/home/HomeContext';
import { scrollToSection } from '../components/home/links';
import { Hero } from '../components/home/Hero';
import { Credentials } from '../components/home/Credentials';
import { About } from '../components/home/About';
import { Modules } from '../components/home/Modules';
import { Products } from '../components/home/Products';
import { Services } from '../components/home/Services';
import { Industries } from '../components/home/Industries';
import { Stories } from '../components/home/Stories';
import { Clients } from '../components/home/Clients';
import { CaseStudy } from '../components/home/CaseStudy';
import { Careers } from '../components/home/Careers';
import { Contact } from '../components/home/Contact';

export function Home() {
  const location = useLocation();

  // Coming from another page with a link such as "/#products": scroll to that section.
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const t = window.setTimeout(() => scrollToSection(target), 60);
    return () => window.clearTimeout(t);
  }, [location]);

  return (
    <HomeProvider>
      <main
        id="top"
        className="cdh"
        style={{
          background: '#FFFFFF',
          color: '#111827',
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 16,
          lineHeight: 1.6,
          overflowX: 'clip',
          paddingTop: 73,
        }}
      >
        <Hero />
        <Credentials />
        <About />
        <Modules />
        <Products />
        <Services />
        <Industries />
        <Stories />
        <Clients />
        <CaseStudy />
        <Careers />
        <Contact />
      </main>
    </HomeProvider>
  );
}
