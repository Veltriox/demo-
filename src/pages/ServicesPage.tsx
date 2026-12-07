import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { SERVICE_PILLARS } from '@/data/services';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { ConsultationCta } from '@/components/sections/ConsultationCta';
import { useInquiryDrawer } from '@/context/InquiryContext';

export default function ServicesPage() {
  const [query, setQuery] = useState('');
  const { openDrawer } = useInquiryDrawer();

  usePageMeta(
    'Services | Ferrissoft Technologies Inc.',
    'Explore all 8 specialized practice pillars at Ferrissoft Technologies Inc.: Cyber Security, IT Infrastructure, Software & Web Development, CRM, SEO, Support, Software Setup, and USA Solutions.'
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SERVICE_PILLARS;
    return SERVICE_PILLARS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.deliverables.some((d) => d.toLowerCase().includes(q)) ||
        s.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <PageTransition>
      <section className="relative bg-[#070A12] pt-32 pb-20 sm:pt-40">
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-80"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Practice Directory"
              title="Eight Specialized Pillars."
              emphasis="One Cohesive Stack."
              description="Explore how our Cyber Security, Cloud IT, Software Engineering, CRM, Marketing, Technical Support, Software Setup, and USA Client Solutions work together."
            />

            <div className="w-full max-w-sm">
              <label htmlFor="service-search" className="sr-only">
                Search services, deliverables, or technologies
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
                  aria-hidden="true"
                />
                <input
                  id="service-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by capability, e.g. CRM, VPN, React..."
                  maxLength={80}
                  className="min-h-[46px] w-full rounded-full border border-white/12 bg-[#111115] py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-[#71717A] focus:border-blue-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {filtered.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-display text-xl font-bold text-white">
                  No service pillars matched “{query}”
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">
                  Reset your search or contact our New Jersey team for custom requirements.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center rounded-full bg-[#FAFAFA] px-5 py-2 text-sm font-semibold text-[#09090B]"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              filtered.map((service) => (
                <article key={service.id} className="py-12">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="space-y-4 lg:col-span-5">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#141418] text-[#D6B272]">
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="text-xs font-semibold tracking-wider text-[#D6B272] uppercase">
                            {service.number} · {service.category}
                          </span>
                          <h2 className="font-display text-2xl font-bold text-white">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="text-base leading-relaxed text-[#A1A1AA]">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {service.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-[#141418] px-2.5 py-1 text-xs font-medium text-[#E4E4E7]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6 lg:col-span-7">
                      <div>
                        <h3 className="text-xs font-semibold tracking-[0.14em] text-[#A1A1AA] uppercase">
                          Key Deliverables &amp; Scope
                        </h3>
                        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-[#FAFAFA]">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B272]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                        <Link
                          to={`/services/${service.slug}`}
                          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-white hover:text-[#D6B272]"
                        >
                          Full {service.shortTitle} Brief
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openDrawer(service.title)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[#FAFAFA] px-5 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#E4E4E7]"
                        >
                          Discuss {service.shortTitle}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <ConsultationCta />
    </PageTransition>
  );
}
