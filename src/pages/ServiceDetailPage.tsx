import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { getServiceBySlug, SERVICE_PILLARS } from '@/data/services';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { ActionButton } from '@/components/ui/ActionButton';
import { ConsultationCta } from '@/components/sections/ConsultationCta';
import { useInquiryDrawer } from '@/context/InquiryContext';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);
  const { openDrawer } = useInquiryDrawer();

  usePageMeta(
    service
      ? `${service.title} | Ferrissoft Technologies Inc.`
      : 'Service Not Found | Ferrissoft Technologies Inc.',
    service?.summary ?? 'Explore Ferrissoft Technologies Inc. enterprise services.'
  );

  if (!service) {
    return (
      <PageTransition>
        <section className="bg-[#070A12] pt-40 pb-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Service Pillar Not Found
            </h1>
            <p className="mt-4 text-[#A1A1AA]">
              The service route you requested does not match one of our 8 core practice areas.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <ActionButton to="/services" variant="primary">
                View All 8 Services
              </ActionButton>
              <ActionButton to="/" variant="secondary">
                Back to Home
              </ActionButton>
            </div>
          </div>
        </section>
      </PageTransition>
    );
  }

  const otherServices = SERVICE_PILLARS.filter((s) => s.slug !== service.slug);

  return (
    <PageTransition>
      <section className="relative bg-[#070A12] pt-32 pb-20 sm:pt-40">
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-80"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/services"
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-wider text-[#D6B272] uppercase hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All 8 Service Pillars
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border-l-2 border-[#D6B272] pl-3 text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
                <span>Pillar {service.number}</span>
                <span aria-hidden="true">·</span>
                <span>{service.category}</span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>

              <p className="font-editorial text-2xl text-[#D6B272] sm:text-[1.75rem]">
                {service.tagline}
              </p>

              <p className="text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <ActionButton
                  onClick={() => openDrawer(service.title)}
                  variant="primary"
                >
                  Request {service.shortTitle} Proposal
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ActionButton>
                <ActionButton to="/process" variant="secondary">
                  View Security &amp; Delivery Governance
                </ActionButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialCard className="p-7" interactive={false}>
                <div className="flex items-center gap-4 border-b border-white/[0.08] pb-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6B272]/30 bg-[#18181D] text-[#D6B272]">
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#D6B272] uppercase">
                      {service.badgeText}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      {service.featuredStat}
                    </p>
                  </div>
                </div>

                <h2 className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#A1A1AA] uppercase">
                  Measurable Outcomes
                </h2>
                <ul className="mt-3 space-y-3">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#FAFAFA]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B272]" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#A1A1AA] uppercase">
                    Supported Standards &amp; Platforms
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.techStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-[#070A12] px-2.5 py-1 text-xs font-medium text-[#E4E4E7]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </EditorialCard>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Core Deliverables Included
              </h2>
              <ul className="mt-6 space-y-4">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-3 text-sm text-[#E4E4E7] sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#D6B272]" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-white">
                Execution Blueprint
              </h2>
              <div className="mt-6 space-y-4">
                {service.processSteps.map((st) => (
                  <EditorialCard key={st.phase} className="p-5" interactive={false}>
                    <p className="text-xs font-semibold tracking-wider text-[#D6B272] uppercase">
                      {st.phase}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {st.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A1A1AA]">{st.detail}</p>
                  </EditorialCard>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-white/[0.08] pt-14">
            <h2 className="font-display text-2xl font-bold text-white">
              Common Questions on {service.title}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {service.faqs.map((faq) => (
                <EditorialCard key={faq.question} className="p-6" interactive={false}>
                  <div className="flex items-start gap-3">
                    <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B272]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </EditorialCard>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-white/[0.08] pt-12">
            <h2 className="font-display text-xl font-bold text-white">
              Explore Related Practice Areas
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.slice(0, 4).map((other) => (
                <Link
                  key={other.id}
                  to={`/services/${other.slug}`}
                  className="surface-carbon-hover flex items-center gap-3 rounded-xl p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#18181D] text-[#D6B272]">
                    <ServiceIcon name={other.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-white">
                      {other.title}
                    </p>
                    <p className="truncate text-xs text-[#A1A1AA]">
                      {other.category}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta />
    </PageTransition>
  );
}
