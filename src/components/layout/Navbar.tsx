import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { COMPANY_INFO, MAIN_NAVIGATION } from '@/data/company';
import { SERVICE_PILLARS } from '@/data/services';
import { FerrissoftLogo } from '@/components/brand/FerrissoftLogo';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLight, setIsLight] = useState(() => {
    try {
      return localStorage.getItem('ferrissoft-theme') !== 'dark';
    } catch {
      return true;
    }
  });

  const navContainerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const reducedMotion = useReducedMotionPref();
  const { openDrawer } = useInquiryDrawer();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
    try {
      localStorage.setItem('ferrissoft-theme', isLight ? 'light' : 'dark');
    } catch {
      // Ignore storage access errors
    }
  }, [isLight]);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 28);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const headerSurface = isLight
    ? scrolled
      ? 'border-[#1C1917]/15 bg-[#FAFAF9]/95 text-[#1C1917]'
      : 'border-[#1C1917]/10 bg-[#FAFAF9]/90 text-[#1C1917]'
    : scrolled
      ? 'border-white/15 bg-[#08090C]/95 text-white'
      : 'border-white/10 bg-[#08090C]/85 text-white';

  return (
    <header
      ref={navContainerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${headerSurface}`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-200 sm:px-6 ${
          scrolled ? 'h-[62px]' : 'h-[76px]'
        }`}
      >
        <FerrissoftLogo variant={isLight ? 'light' : 'dark'} />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {MAIN_NAVIGATION.map((item) => {
            if (item.hasMegaMenu) {
              const isActiveServices = location.pathname.startsWith('/services');
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setMegaOpen((prev) => !prev)}
                    aria-expanded={megaOpen}
                    aria-controls="services-mega-menu"
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                      isActiveServices || megaOpen ? 'th-accent' : 'th-muted hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        id="services-mega-menu"
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: 4 }}
                        transition={{ duration: 0.16 }}
                        className="th-card th-border absolute left-1/2 top-full mt-2 w-[780px] -translate-x-1/2 overflow-hidden border shadow-2xl"
                      >
                        <div className="th-band th-border flex items-center justify-between border-b px-6 py-4">
                          <div>
                            <p className="th-accent font-mono text-xs font-semibold tracking-[0.14em] uppercase">
                              EIGHT PRACTICE PILLARS
                            </p>
                            <p className="th-muted mt-0.5 text-xs">
                              Software, CRM, Cloud IT, Digital Growth, Workplace Tools, Security &amp; USA Delivery
                            </p>
                          </div>
                          <Link
                            to="/services"
                            className="th-ink inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase hover:text-[var(--accent-primary)]"
                          >
                            ALL CAPABILITIES
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="th-divide grid grid-cols-2 divide-x">
                          <div className="th-divide divide-y p-2">
                            {SERVICE_PILLARS.slice(0, 4).map((svc) => (
                              <Link
                                key={svc.id}
                                to={`/services/${svc.slug}`}
                                className="group flex items-start gap-3 p-3 transition-colors hover:bg-[var(--surface-band)]"
                              >
                                <span
                                  className="th-inset th-border mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border"
                                  style={{ color: isLight ? 'var(--accent-primary)' : svc.accentHex }}
                                >
                                  <ServiceIcon name={svc.icon} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="th-ink block text-xs font-bold tracking-wide uppercase group-hover:text-[var(--accent-primary)]">
                                    {svc.number}. {svc.title}
                                  </span>
                                  <span className="th-muted mt-0.5 block truncate text-xs">
                                    {svc.tagline}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="th-divide divide-y p-2">
                            {SERVICE_PILLARS.slice(4).map((svc) => (
                              <Link
                                key={svc.id}
                                to={`/services/${svc.slug}`}
                                className="group flex items-start gap-3 p-3 transition-colors hover:bg-[var(--surface-band)]"
                              >
                                <span
                                  className="th-inset th-border mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border"
                                  style={{ color: isLight ? 'var(--accent-primary)' : svc.accentHex }}
                                >
                                  <ServiceIcon name={svc.icon} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="th-ink block text-xs font-bold tracking-wide uppercase group-hover:text-[var(--accent-primary)]">
                                    {svc.number}. {svc.title}
                                  </span>
                                  <span className="th-muted mt-0.5 block truncate text-xs">
                                    {svc.tagline}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="th-band th-border th-muted flex items-center justify-between border-t px-6 py-3 font-mono text-xs">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="th-accent h-3.5 w-3.5" aria-hidden="true" />
                            {COMPANY_INFO.headquarters.fullAddress}
                          </span>
                          <a href={COMPANY_INFO.phoneHref} className="th-ink font-semibold hover:text-[var(--accent-primary)]">
                            USA: {COMPANY_INFO.phoneDisplay}
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative inline-flex min-h-[40px] items-center px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    isActive ? 'th-ink' : 'th-muted hover:text-[var(--ink-primary)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="th-accent-bg absolute inset-x-4 bottom-1.5 h-[2px]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Right Actions + Theme Switch */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={COMPANY_INFO.phoneHref}
            className="th-muted font-mono text-xs font-medium transition-colors hover:text-[var(--ink-primary)]"
          >
            {COMPANY_INFO.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={() => setIsLight((current) => !current)}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            aria-pressed={!isLight}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className={`inline-flex h-9 w-[54px] cursor-pointer items-center rounded-full border p-1 transition-colors focus-visible:rounded-full ${
              isLight
                ? 'border-[#1C1917]/20 bg-[#E7E5E4] hover:border-[#92400E]'
                : 'border-white/25 bg-white/15 hover:border-blue-400'
            }`}
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 ${
                isLight
                  ? 'translate-x-0 bg-[#1C1917] text-white'
                  : 'translate-x-[18px] bg-white text-[#08090C]'
              }`}
            >
              {isLight ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </button>

          <ActionButton
            onClick={() => openDrawer()}
            variant="primary"
            className="px-5 py-2 text-xs uppercase tracking-wider"
          >
            Strategy Call
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ActionButton>
        </div>

        {/* Mobile Right Theme Toggle + Drawer Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setIsLight((current) => !current)}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            aria-pressed={!isLight}
            className="th-card th-border th-ink inline-flex h-10 w-10 cursor-pointer items-center justify-center border"
          >
            {isLight ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="th-card th-border th-ink inline-flex h-10 w-10 cursor-pointer items-center justify-center border"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Global Scroll Progress Line */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="th-accent-bg h-[2px] w-full"
        />
      )}

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="th-page th-border max-h-[calc(100vh-4.6rem)] overflow-y-auto border-b lg:hidden"
          >
            <nav className="mx-auto max-w-7xl space-y-4 px-4 py-5" aria-label="Mobile navigation">
              <div className="th-divide th-border divide-y border">
                {MAIN_NAVIGATION.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center justify-between px-4 py-2.5 text-sm font-semibold uppercase tracking-wider ${
                        isActive ? 'th-accent bg-[var(--surface-band)]' : 'th-ink hover:bg-[var(--surface-band)]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-55" aria-hidden="true" />
                  </NavLink>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <ActionButton
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer();
                  }}
                  variant="primary"
                  className="w-full uppercase tracking-wider"
                >
                  Book a Strategy Call
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ActionButton>
                <div className="th-muted flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs">
                  <a href={COMPANY_INFO.phoneHref} className="th-ink inline-flex items-center gap-1.5">
                    <Phone className="th-accent h-3.5 w-3.5" aria-hidden="true" />
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <a href={COMPANY_INFO.emailHref} className="th-ink inline-flex items-center gap-1.5">
                    <Mail className="th-accent h-3.5 w-3.5" aria-hidden="true" />
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
