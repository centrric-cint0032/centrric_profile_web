import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle } from 'lucide-react';
import { useModal } from '../../hooks/useModal';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { LoadingSpinner } from './LoadingSpinner';

// Lazy load the Calendly widget
const InlineWidget = lazy(() => import('react-calendly').then(m => ({ default: m.InlineWidget })));

export function CalendlyModal() {
  const { isModalOpen, closeModal } = useModal();
  useLockBodyScroll(isModalOpen);

  const [hasError, setHasError] = useState(false);
  const calendlyUrl = import.meta.env.VITE_CALENDLY_URL;

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, closeModal]);

  // Reset error state when modal closes
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (!isModalOpen && hasError) {
      timeout = setTimeout(() => setHasError(false), 300); // wait for animation
    }
    return () => clearTimeout(timeout);
  }, [isModalOpen, hasError]);

  if (!calendlyUrl) {
    console.error("VITE_CALENDLY_URL is not set in environment variables.");
  }

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="calendly-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[#0a0a0f]/80 backdrop-blur-md"
            onClick={closeModal}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl h-[85vh] bg-white/5 border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()} // Prevent clicks inside from closing
          >
            {/* Header / Close Button */}
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={closeModal}
                className="p-3 bg-black/40 hover:bg-black/60 border border-white/10 rounded-full text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-lg backdrop-blur-md"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 w-full h-full relative flex items-center justify-center bg-transparent">
              {!calendlyUrl || hasError ? (
                <div className="flex flex-col items-center justify-center space-y-4 text-center p-8">
                  <AlertCircle className="w-12 h-12 text-red-400" />
                  <h2 id="calendly-modal-title" className="text-2xl font-bold text-white">Unable to load booking system</h2>
                  <p className="text-slate-300 max-w-md">
                    We're having trouble connecting to our calendar. Please try again later or contact us directly at support@centrric.com.
                  </p>
                </div>
              ) : (
                <Suspense fallback={<LoadingSpinner />}>
                  <div className="w-full h-full rounded-[2rem] overflow-hidden">
                    <InlineWidget 
                      url={calendlyUrl} 
                      styles={{ width: '100%', height: '100%', minWidth: '320px' }}
                      pageSettings={{
                        backgroundColor: '0a0a0f',
                        hideEventTypeDetails: false,
                        hideLandingPageDetails: false,
                        primaryColor: '6366f1',
                        textColor: 'f8fafc'
                      }}
                    />
                  </div>
                </Suspense>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
