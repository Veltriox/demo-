import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SERVICE_PILLARS } from '@/data/services';
import { ENTERPRISE_PLATFORMS } from '@/data/platforms';
import { FerrissoftLogo } from '@/components/brand/FerrissoftLogo';
import { LinkedInIcon } from '@/components/ui/LinkedInIcon';

export function Footer() {
  return (
    <footer
      data-nav-theme="dark"
      className="border-t border-white/[0.08] bg-[#090B10] text-slate-400"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Corporate Identity */}
          <div className="space-y-5 lg:col-span-4">
            <FerrissoftLogo variant="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {COMPANY_INFO.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#D4D4D8] transition-colors hover:border-[#D6B272] hover:text-white"
                aria-label="Ferrissoft Technologies Inc. LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#D4D4D8] transition-colors hover:border-[#D6B272] hover:text-white"
                aria-label="Email Ferrissoft Support"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Service Pillars */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-white uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Enterprise Platforms & Governance */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-white uppercase">
              Platforms &amp; Firm
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ENTERPRISE_PLATFORMS.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/platforms#${p.id}`}
                    className="text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li className="border-t border-white/[0.08] pt-2.5">
                <Link to="/process" className="text-[#A1A1AA] transition-colors hover:text-white">
                  Security &amp; IP Privacy
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#A1A1AA] transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-[#A1A1AA] transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: USA Headquarters */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-white uppercase">
              USA Headquarters
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.headquarters.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                  <span>
                    {COMPANY_INFO.headquarters.street}
                    <br />
                    {COMPANY_INFO.headquarters.cityStateZip}
                    <br />
                    {COMPANY_INFO.headquarters.country}
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-blue-300">
                      Open Map <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3 text-white transition-colors hover:text-blue-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-3 text-white transition-colors hover:text-blue-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.legalName} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <Link to="/platforms" className="hover:text-white">
              Platforms
            </Link>
            <Link to="/process" className="hover:text-white">
              Security &amp; Privacy
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
