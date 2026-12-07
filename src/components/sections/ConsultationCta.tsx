import { ArrowRight, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';

export function ConsultationCta() {
  const { openDrawer } = useInquiryDrawer();

  return (
    <section
      aria-label="Start your consultation"
      className="th-band th-border relative overflow-hidden border-t py-24 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/architectural-detail.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-20"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--cta-scrim)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-7">
            <p className="th-accent font-mono text-xs font-semibold tracking-[0.18em] uppercase">
              FINALE // START YOUR INITIATIVE
            </p>
            <h2 className="th-ink font-display text-4xl font-bold leading-[1.02] uppercase sm:text-5xl lg:text-[3.4rem]">
              Let&apos;s Build Something That{' '}
              <span className="th-accent block">Moves Business Forward.</span>
            </h2>
            <p className="th-ink-2 max-w-2xl text-base leading-relaxed sm:text-lg">
              Connect with Ferrissoft Technologies Inc. to scope your custom software build,
              enterprise platform deployment, cloud migration, or ongoing 24/7 operations.
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <ActionButton
                onClick={() => openDrawer()}
                variant="primary"
                className="px-7 py-3.5 text-xs uppercase tracking-wider"
              >
                Book Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <ActionButton
                to="/contact"
                variant="secondary"
                className="px-7 py-3.5 text-xs uppercase tracking-wider"
              >
                Contact Team
              </ActionButton>
            </div>

            <div className="th-muted flex flex-wrap items-center gap-4 font-mono text-xs">
              <a
                href={COMPANY_INFO.phoneHref}
                className="th-ink inline-flex items-center gap-1.5 font-medium hover:text-[var(--accent-primary)]"
              >
                <Phone className="th-accent h-3.5 w-3.5" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true">//</span>
              <a
                href={COMPANY_INFO.emailHref}
                className="th-ink inline-flex items-center gap-1.5 font-medium hover:text-[var(--accent-primary)]"
              >
                <Mail className="th-accent h-3.5 w-3.5" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
