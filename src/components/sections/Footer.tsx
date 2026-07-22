import logo from '../../assets/logo.png';

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-20 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <a href="/#home" className="flex items-center mb-8">
              <img src={logo} alt="Centrric Logo" className="h-10 w-auto object-contain" />
            </a>
            <p className="text-brand-muted text-sm max-w-sm mb-8 leading-relaxed">
              Premium ERP consulting, implementation, and digital transformation services. Empowering enterprises to operate with unprecedented efficiency and scale.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-lg bg-brand-bg-sec border border-gray-100 flex items-center justify-center text-brand-muted hover:bg-brand-blue hover:text-white transition-colors">
                <LinkedinIcon />
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-lg bg-brand-bg-sec border border-gray-100 flex items-center justify-center text-brand-muted hover:bg-pink-600 hover:text-white transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-lg bg-brand-bg-sec border border-gray-100 flex items-center justify-center text-brand-muted hover:bg-blue-600 hover:text-white transition-colors">
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-brand-text mb-6">ERP Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-brand-muted hover:text-brand-blue transition-colors">Consultation</a></li>
              <li><a href="#" className="text-brand-muted hover:text-brand-blue transition-colors">Implementation</a></li>
              <li><a href="#" className="text-brand-muted hover:text-brand-blue transition-colors">Customization</a></li>
              <li><a href="#" className="text-brand-muted hover:text-brand-blue transition-colors">Cloud Migration</a></li>
              <li><a href="#" className="text-brand-muted hover:text-brand-blue transition-colors">Support & Training</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-brand-text mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="text-brand-muted hover:text-brand-blue transition-colors">About Us</a></li>
              <li><a href="#case-studies" className="text-brand-muted hover:text-brand-blue transition-colors">Case Studies</a></li>
              <li><a href="#products" className="text-brand-muted hover:text-brand-blue transition-colors">Our Products</a></li>
              <li><a href="#blog" className="text-brand-muted hover:text-brand-blue transition-colors">Blog & News</a></li>
              <li><a href="#" className="text-brand-muted hover:text-brand-blue transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-brand-text mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="text-brand-muted font-medium">sales@centrric.com</li>
              <li className="text-brand-muted font-medium">+966 556347223</li>
              <li className="text-brand-muted mt-6 pt-6 border-t border-gray-100">
                University of Science and Technology,<br />
                RISE, Kalamassery,<br />
                Kochi, Kerala 682022
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-brand-muted">
            &copy; {currentYear} Centrric Technologies. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-brand-muted hover:text-brand-blue">Privacy Policy</a>
            <a href="#" className="text-brand-muted hover:text-brand-blue">Terms of Service</a>
            <a href="#" className="text-brand-muted hover:text-brand-blue">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
