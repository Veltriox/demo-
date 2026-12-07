import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Mail, Phone, Send, X } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SERVICE_PILLARS } from '@/data/services';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ConsultationDrawer() {
  const { isOpen, preselectedService, closeDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (!isOpen) return;
    setSent(false);
    setErrorMsg('');
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeDrawer]);

  const mailtoHref = useMemo(() => {
    const subject = `[Ferrissoft Strategy Call] ${service} — ${fullName.trim() || 'Client'}`;
    const body = [
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Focus Area: ${service}`,
      '',
      'Brief:',
      notes.trim(),
    ].join('\n');
    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [fullName, email, phone, service, notes]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = fullName.trim();
    const em = email.trim();
    const digits = phone.replace(/\D/g, '');
    const msg = notes.trim();

    if (n.length < 2 || n.length > 80) {
      setErrorMsg('Please enter your name (2–80 characters).');
      return;
    }
    if (!EMAIL_PATTERN.test(em) || em.length > 120) {
      setErrorMsg('Please enter a valid work or business email.');
      return;
    }
    if (digits.length < 7 || digits.length > 15) {
      setErrorMsg('Please enter a valid phone number (7–15 digits).');
      return;
    }
    if (msg.length < 12 || msg.length > 1500) {
      setErrorMsg('Please include a brief summary of your project or goals (12+ chars).');
      return;
    }

    setErrorMsg('');
    setSent(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={reducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reducedMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-white/10 bg-[#111115] text-[#FAFAFA] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#D6B272] uppercase">
                  Ferrissoft Technologies Inc.
                </p>
                <h2 id="drawer-title" className="mt-0.5 font-display text-xl font-bold text-white">
                  Book a Strategy Call
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close strategy call drawer"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#A1A1AA] transition-colors hover:border-white/35 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 px-6 py-6">
              {sent ? (
                <div className="space-y-6 py-4" role="status" aria-live="polite">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Brief Ready, {fullName.trim()}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      Your inquiry regarding <strong className="text-white">{service}</strong> is
                      prepared. Send it directly via email or call our New Jersey desk at{' '}
                      <a href={COMPANY_INFO.phoneHref} className="font-semibold text-[#D6B272] underline">
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FAFAFA] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#E4E4E7]"
                    >
                      Send via Email ({COMPANY_INFO.email})
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:border-white/35"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    Share your cybersecurity, infrastructure, software, or CRM objectives. Every
                    conversation is strictly confidential.
                  </p>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-950/40 p-3.5 text-xs font-medium text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="drawer-name" className="block text-xs font-semibold text-[#D4D4D8]">
                      Full Name *
                    </label>
                    <input
                      id="drawer-name"
                      type="text"
                      required
                      maxLength={80}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070A12] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="drawer-email" className="block text-xs font-semibold text-[#D4D4D8]">
                        Work Email *
                      </label>
                      <input
                        id="drawer-email"
                        type="email"
                        required
                        maxLength={120}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@company.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070A12] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="drawer-phone" className="block text-xs font-semibold text-[#D4D4D8]">
                        Phone Number *
                      </label>
                      <input
                        id="drawer-phone"
                        type="tel"
                        required
                        maxLength={20}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(609) 555-0148"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070A12] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="drawer-service" className="block text-xs font-semibold text-[#D4D4D8]">
                      Primary Practice Area
                    </label>
                    <select
                      id="drawer-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#070A12] px-3.5 py-2 text-sm text-white focus:border-blue-400 focus:outline-none"
                    >
                      {SERVICE_PILLARS.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Enterprise Platforms (CRM / ERP / HRMS / IMS / POS)">
                        Enterprise Platforms (CRM / ERP / HRMS / IMS / POS)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="drawer-notes" className="block text-xs font-semibold text-[#D4D4D8]">
                      Project Objectives &amp; Timeline *
                    </label>
                    <textarea
                      id="drawer-notes"
                      rows={4}
                      required
                      maxLength={1500}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Outline your technical goals, timeline, or support needs..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#070A12] p-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FAFAFA] px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E4E4E7]"
                  >
                    Prepare Consultation Request
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="pt-2 text-center">
                    <Link
                      to="/contact"
                      onClick={closeDrawer}
                      className="text-xs font-medium text-[#D6B272] hover:underline"
                    >
                      Open the full contact and engagement form
                    </Link>
                  </div>
                </form>
              )}
            </div>

            <div className="border-t border-white/10 bg-[#070A12] px-6 py-4 text-xs text-[#A1A1AA]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a href={COMPANY_INFO.phoneHref} className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#D6B272]">
                  <Phone className="h-3.5 w-3.5 text-[#D6B272]" aria-hidden="true" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a href={COMPANY_INFO.emailHref} className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#D6B272]">
                  <Mail className="h-3.5 w-3.5 text-[#D6B272]" aria-hidden="true" />
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
