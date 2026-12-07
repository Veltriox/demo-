import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { InquiryProvider } from '@/context/InquiryContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ConsultationDrawer } from '@/components/ui/ConsultationDrawer';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetailPage'));
const PlatformsPage = lazy(() => import('@/pages/PlatformsPage'));
const ProcessPage = lazy(() => import('@/pages/ProcessPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const FaqPage = lazy(() => import('@/pages/FaqPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="th-page flex min-h-[70vh] items-center justify-center pt-28">
      <p className="th-muted text-xs font-semibold tracking-[0.2em] uppercase">
        Loading...
      </p>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      }, 100);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.pathname, location.hash, reducedMotion]);

  return (
    <div className="th-page relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold th-btn-primary"
      >
        Skip to main content
      </a>

      <Navbar />
      <ConsultationDrawer />

      <div className="flex-1">
        <Suspense fallback={<RouteLoader />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/platforms" element={<PlatformsPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <InquiryProvider>
          <AppShell />
        </InquiryProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
