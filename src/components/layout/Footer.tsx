import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SERVICE_PILLARS } from '@/data/services';
import { ENTERPRISE_PLATFORMS } from '@/data/platforms';
import { FerrissoftLogo } from '@/components/brand/FerrissoftLogo';
import { LinkedInIcon } from '@/components/ui/LinkedInIcon';

export function Footer() {
  return (
    <footer className="th-band th-border th-muted border-t">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Corporate Identity */}
          <div className="space-y-5 lg:col-span-4">
            <FerrissoftLogo variant="auto" />
            <p className="th-muted max-w-sm text-sm leading-relaxed">
              {COMPANY_INFO.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="th-card th-border th-ink inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                aria-label="Ferrissoft Technologies Inc. LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="th-card th-border th-ink inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                aria-label="Email Ferrissoft Support"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Service Pillars */}
          <div className="lg:col-span-3">
            <h3 className="th-ink font-display text-xs font-semibold tracking-[0.14em] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="th-muted transition-colors hover:text-[var(--ink-primary)]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Enterprise Platforms & Governance */}
          <div className="lg:col-span-2">
            <h3 className="th-ink font-display text-xs font-semibold tracking-[0.14em] uppercase">
              Platforms &amp; Firm
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ENTERPRISE_PLATFORMS.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/platforms#${p.id}`}
                    className="th-muted transition-colors hover:text-[var(--ink-primary)]"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li className="th-border border-t pt-2.5">
                <Link to="/process" className="th-muted transition-colors hover:text-[var(--ink-primary)]">
                  Security &amp; IP Privacy
                </Link>
              </li>
              <li>
                <Link to="/about" className="th-muted transition-colors hover:text-[var(--ink-primary)]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="th-muted transition-colors hover:text-[var(--ink-primary)]">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: USA Headquarters */}
          <div className="lg:col-span-3">
            <h3 className="th-ink font-display text-xs font-semibold tracking-[0.14em] uppercase">
              USA Headquarters
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.headquarters.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="th-ink-2 flex items-start gap-3 transition-colors hover:text-[var(--ink-primary)]"
                >
                  <MapPin className="th-accent mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {COMPANY_INFO.headquarters.street}
                    <br />
                    {COMPANY_INFO.headquarters.cityStateZip}
                    <br />
                    {COMPANY_INFO.headquarters.country}
                    <span className="th-accent mt-1 inline-flex items-center gap-1 text-xs font-medium">
                      Open Map <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="th-ink flex items-center gap-3 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <Phone className="th-accent h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="th-ink flex items-center gap-3 transition-colors hover:text-[var(--accent-primary)]"
                >
                  <Mail className="th-accent h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="th-border th-muted mt-14 flex flex-col items-start justify-between gap-4 border-t pt-7 text-xs sm:flex-row sm:items-center">
          <p>
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.legalName} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/services" className="hover:text-[var(--ink-primary)]">
              Services
            </Link>
            <Link to="/platforms" className="hover:text-[var(--ink-primary)]">
              Platforms
            </Link>
            <Link to="/process" className="hover:text-[var(--ink-primary)]">
              Security &amp; Privacy
            </Link>
            <Link to="/contact" className="hover:text-[var(--ink-primary)]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
