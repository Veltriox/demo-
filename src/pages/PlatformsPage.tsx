import { ArrowRight, Building2, CheckCircle2, Server } from 'lucide-react';
import { ENTERPRISE_PLATFORMS } from '@/data/platforms';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { ConsultationCta } from '@/components/sections/ConsultationCta';
import { useInquiryDrawer } from '@/context/InquiryContext';

export default function PlatformsPage() {
  const { openDrawer } = useInquiryDrawer();

  usePageMeta(
    'Enterprise Platforms (CRM, ERP, HRMS, IMS, POS) | Ferrissoft Technologies Inc.',
    'Explore Ferrissoft enterprise software suites: CRM Solutions, ERP Software, HRMS System, Institute Management Software (IMS), and Point of Sale (POS) systems.'
  );

  return (
    <PageTransition>
      <section className="bg-[#F5F4EF] pt-32 pb-20 text-[#111113] sm:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            tone="ivory"
            eyebrow="Enterprise Application Suites"
            title="Unified Business Platforms"
            emphasis="Tailored to Your Operations."
            description="Every enterprise platform can be deployed standalone, customized around your workflows, or integrated directly with existing financial and cloud systems."
          />

          <div className="mt-14 space-y-8">
            {ENTERPRISE_PLATFORMS.map((platform, idx) => (
              <div key={platform.id} id={platform.id} className="scroll-mt-28">
                <EditorialCard tone="ivory" className="p-7 sm:p-9">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-5">
                      <span className="text-xs font-semibold tracking-wider text-[#8A5A19] uppercase">
                        0{idx + 1} · {platform.subtitle}
                      </span>
                      <h2 className="font-display text-3xl font-bold text-[#111113]">
                        {platform.name}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#52525B] sm:text-base">
                        {platform.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {platform.industries.map((ind) => (
                          <span
                            key={ind}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFDDD4] bg-[#F5F4EF] px-3 py-1 text-xs font-medium text-[#111113]"
                          >
                            <Building2 className="h-3 w-3 text-[#8A5A19]" aria-hidden="true" />
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                      <div>
                        <h3 className="text-xs font-semibold tracking-[0.14em] text-[#52525B] uppercase">
                          Core Capabilities
                        </h3>
                        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {platform.keyFeatures.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 rounded-xl border border-[#ECEAE2] bg-[#FAF9F5] p-3.5 text-sm text-[#111113]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5A19]"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col justify-between gap-4 border-t border-[#ECEAE2] pt-4 sm:flex-row sm:items-center">
                        <p className="inline-flex items-center gap-2 text-xs text-[#52525B]">
                          <Server className="h-3.5 w-3.5 shrink-0 text-[#8A5A19]" aria-hidden="true" />
                          <span>{platform.architectureHighlight}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => openDrawer(platform.name)}
                          className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#111113] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#27272A]"
                        >
                          Request Demo
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </EditorialCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta />
    </PageTransition>
  );
}
