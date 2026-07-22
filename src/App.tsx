import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/sections/Navbar';
import { Home } from './pages/Home';
import { CenPosCaseStudy } from './pages/CenPosCaseStudy';

import { BlogPost } from './pages/BlogPost';
import { CenPosPage } from './pages/CenPosPage';
import { CenReportsPage } from './pages/CenReportsPage';
import { CenWarehousePage } from './pages/CenWarehousePage';
import { CenVanSalesPage } from './pages/CenVanSalesPage';
import { ContactPage } from './pages/ContactPage';
import { Footer } from './components/sections/Footer';
import { ModalProvider } from './hooks/useModal';
import { CalendlyModal } from './components/ui/CalendlyModal';

function App() {
  return (
    <ModalProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-brand-bg font-sans relative">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/case-study/cen-pos" element={<CenPosCaseStudy />} />
            <Route path="/products/cen-pos" element={<CenPosPage />} />
            <Route path="/products/cen-reports" element={<CenReportsPage />} />
            <Route path="/products/cen-warehouse" element={<CenWarehousePage />} />
            <Route path="/products/cen-van-sales" element={<CenVanSalesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
          <Footer />
          <CalendlyModal />
        </div>
      </BrowserRouter>
    </ModalProvider>
  );
}

export default App;
