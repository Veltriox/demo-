import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  Moon,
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

  const [isLight, setIsLight] = useState(() => localStorage.getItem('ferrissoft-theme') !== 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
    localStorage.setItem('ferrissoft-theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  const headerThemeClass = isLight
    ? scrolled
      ? 'border-[#1C1917]/15 bg-[#FAFAF9]/95 backdrop-blur-md text-[#1C1917]'
      : 'border-[#1C1917]/10 bg-[#FAFAF9]/90 backdrop-blur-md text-[#1C1917]'
    : scrolled
      ? 'border-white/[0.14] bg-[#08090C]/92 backdrop-blur-md text-white'
      : 'border-white/[0.08] bg-[#08090C]/80 backdrop-blur-md text-white';

  const linkIdleClass = isLight ? 'text-[#57534E] hover:text-[#1C1917]' : 'text-slate-300 hover:text-white';
  const linkActiveClass = isLight ? 'text-[#1C1917]' : 'text-white';

  return (
    <header
      ref={navContainerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${headerThemeClass}`}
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
                      isActiveServices || megaOpen
                        ? isLight
                          ? 'text-[#2563EB]'
                          : 'text-blue-400'
                        : linkIdleClass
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
                        className="surface-carbon absolute left-1/2 top-full mt-2 w-[780px] -translate-x-1/2 overflow-hidden text-white shadow-2xl"
                      >
                        <div className="flex items-center justify-between border-b border-white/[0.1] bg-[#0B0E14] px-6 py-4">
                          <div>
                            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-blue-400 uppercase">
                              EIGHT PRACTICE PILLARS
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">
                              Software, CRM, Cloud IT, Digital Growth, Workplace Tools, Security &amp; USA Delivery
                            </p>
                          </div>
                          <Link
                            to="/services"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white hover:text-blue-400"
                          >
                            ALL CAPABILITIES
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 divide-x divide-white/[0.08]">
                          <div className="divide-y divide-white/[0.06] p-2">
                            {SERVICE_PILLARS.slice(0, 4).map((svc) => (
                              <Link
                                key={svc.id}
                                to={`/services/${svc.slug}`}
                                className="group flex items-start gap-3 p-3 transition-colors hover:bg-white/[0.04]"
                              >
                                <span
                                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-[#08090C]"
                                  style={{ color: svc.accentHex }}
                                >
                                  <ServiceIcon name={svc.icon} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-xs font-bold tracking-wide text-white uppercase group-hover:text-blue-300">
                                    {svc.number}. {svc.title}
                                  </span>
                                  <span className="mt-0.5 block truncate text-xs text-slate-400">
                                    {svc.tagline}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="divide-y divide-white/[0.06] p-2">
                            {SERVICE_PILLARS.slice(4).map((svc) => (
                              <Link
                                key={svc.id}
                                to={`/services/${svc.slug}`}
                                className="group flex items-start gap-3 p-3 transition-colors hover:bg-white/[0.04]"
                              >
                                <span
                                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-[#08090C]"
                                  style={{ color: svc.accentHex }}
                                >
                                  <ServiceIcon name={svc.icon} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-xs font-bold tracking-wide text-white uppercase group-hover:text-blue-300">
                                    {svc.number}. {svc.title}
                                  </span>
                                  <span className="mt-0.5 block truncate text-xs text-slate-400">
                                    {svc.tagline}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/[0.1] bg-[#0B0E14] px-6 py-3 font-mono text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                            {COMPANY_INFO.headquarters.fullAddress}
                          </span>
                          <a href={COMPANY_INFO.phoneHref} className="font-semibold text-white hover:text-blue-400">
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
                    isActive ? linkActiveClass : linkIdleClass
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-4 bottom-1.5 h-[2px] ${
                          isLight ? 'bg-[#2563EB]' : 'bg-blue-400'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={COMPANY_INFO.phoneHref}
            className={`font-mono text-xs font-medium transition-colors ${
              isLight ? 'text-[#475569] hover:text-[#08090C]' : 'text-slate-300 hover:text-white'
            }`}
          >
            {COMPANY_INFO.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setIsLight((current) => !current)}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            aria-pressed={!isLight}
            className="inline-flex h-9 w-[54px] cursor-pointer items-center rounded-full border border-[#1C1917]/20 bg-[#E7E5E4] p-1 transition-colors hover:border-[#A16207]"
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1917] text-white transition-transform ${isLight ? 'translate-x-0' : 'translate-x-[18px]'}`}>
              {isLight ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
            </span>
          </button>
          <ActionButton
            onClick={() => openDrawer()}
            variant={isLight ? 'dark-solid' : 'primary'}
            className="px-5 py-2 text-xs uppercase tracking-wider"
          >
            Strategy Call
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ActionButton>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center border lg:hidden ${
            isLight
              ? 'border-[#08090C]/20 bg-white text-[#08090C]'
              : 'border-white/20 bg-[#0E1118] text-white'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Scroll Progress Hairline */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className={`h-[2px] w-full ${isLight ? 'bg-[#2563EB]' : 'bg-blue-500'}`}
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
            className="max-h-[calc(100vh-4.6rem)] overflow-y-auto border-b border-white/15 bg-[#08090C] text-white lg:hidden"
          >
            <nav className="mx-auto max-w-7xl space-y-4 px-4 py-5" aria-label="Mobile navigation">
              <div className="divide-y divide-white/[0.08] border border-white/[0.08]">
                {MAIN_NAVIGATION.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center justify-between px-4 py-2.5 text-sm font-semibold uppercase tracking-wider ${
                        isActive ? 'bg-white/[0.06] text-blue-400' : 'text-white hover:bg-white/[0.04]'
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
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs text-slate-400">
                  <a href={COMPANY_INFO.phoneHref} className="inline-flex items-center gap-1.5 text-white">
                    <Phone className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <a href={COMPANY_INFO.emailHref} className="inline-flex items-center gap-1.5 text-white">
                    <Mail className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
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
