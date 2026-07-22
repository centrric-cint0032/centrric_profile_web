import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Modules } from '../components/sections/Modules';
import { Products } from '../components/sections/Products';
import { Services } from '../components/sections/Services';
import { Industries } from '../components/sections/Industries';
import { ClientShowcase } from '../components/sections/ClientShowcase';
import { CaseStudies } from '../components/sections/CaseStudies';
import { Blog } from '../components/sections/Blog';
import { CTA } from '../components/sections/CTA';

export function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Products />
      <Modules />
      <Services />
      <Industries />
      <ClientShowcase />
      <CaseStudies />
      <Blog />
      <CTA />
    </main>
  );
}
