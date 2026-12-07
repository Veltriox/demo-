import { Award, Globe2, MapPin, ShieldCheck, Users } from 'lucide-react';
import { CLIENT_SECTORS, COMPANY_INFO } from '@/data/company';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { ConsultationCta } from '@/components/sections/ConsultationCta';

const CORE_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Security & IP Accountability',
    description:
      'Every project begins with NDA enforcement, role-gated access control, and security-by-design architecture so proprietary business logic remains protected.',
  },
  {
    icon: Users,
    title: 'Cross-Disciplinary Engineering',
    description:
      'Architects, cybersecurity engineers, full-stack developers, CRM specialists, and growth strategists collaborate under one roof without agency handoff delays.',
  },
  {
    icon: Globe2,
    title: 'US Leadership + Global Scale',
    description:
      'Anchored in Lawrence Township, NJ, we pair US business-hour accountability with scalable multi-country engineering operations across 10+ nations.',
  },
  {
    icon: Award,
    title: 'ROI & SLA-Governed Delivery',
    description:
      'We build strictly to customer specifications, agreed budgets, and measurable SLAs—supported by 24/7 customer care and continuous post-launch stewardship.',
  },
];

export default function AboutPage() {
  usePageMeta(
    'About Ferrissoft Technologies Inc. | US Technology & Cyber Partner',
    'Learn about Ferrissoft Technologies Inc., headquartered in Lawrence Township, NJ, delivering Cyber Security, Cloud IT, Software Engineering, CRM, and USA Client Solutions.'
  );

  return (
    <PageTransition>
      <section className="relative bg-[#070A12] pt-32 pb-20 sm:pt-40">
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-80"
        />

        <div className="relative mx-auto max-w-7xl space-y-16 px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <SectionHeader
                eyebrow="About Our Firm"
                title="Built to Deliver Speed,"
                emphasis="Security & Certainty."
                description="Ferrissoft Technologies Inc. helps small, mid-market, and enterprise organizations modernize their technology stack—from Cyber Security and Cloud Infrastructure to Custom Software, CRM Systems, and 24/7 Technical Support."
              />

              <p className="text-base leading-relaxed text-[#A1A1AA]">
                Over years of delivering web platforms, mobile apps, enterprise software, and
                digital marketing across diverse industries, we evolved into a full-spectrum
                technology partner headquartered in New Jersey. We combine direct US client
                governance with disciplined iterative engineering and round-the-clock support.
              </p>
            </div>

            <div className="lg:col-span-5">
              <EditorialCard className="p-7" interactive={false}>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D6B272] uppercase">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {COMPANY_INFO.headquarters.label}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  {COMPANY_INFO.legalName}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8]">
                  {COMPANY_INFO.headquarters.street}
                  <br />
                  {COMPANY_INFO.headquarters.cityStateZip}
                  <br />
                  {COMPANY_INFO.headquarters.country}
                </p>
                <div className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-sm">
                  <p>
                    <span className="text-[#A1A1AA]">Phone: </span>
                    <a href={COMPANY_INFO.phoneHref} className="font-semibold text-[#D6B272] hover:underline">
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <span className="text-[#A1A1AA]">Email: </span>
                    <a href={COMPANY_INFO.emailHref} className="font-semibold text-[#D6B272] hover:underline">
                      {COMPANY_INFO.email}
                    </a>
                  </p>
                </div>
              </EditorialCard>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <EditorialCard key={item.title} className="p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181D] text-[#D6B272]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </EditorialCard>
              );
            })}
          </div>

          <EditorialCard className="p-8" interactive={false}>
            <h2 className="font-display text-2xl font-bold text-white">
              Industries We Serve
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Domain-tested delivery across regulated and high-velocity commercial sectors.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CLIENT_SECTORS.map((sector) => (
                <div
                  key={sector}
                  className="rounded-xl border border-white/[0.08] bg-[#070A12] px-4 py-3 text-sm font-medium text-[#E4E4E7]"
                >
                  {sector}
                </div>
              ))}
            </div>
          </EditorialCard>
        </div>
      </section>

      <ConsultationCta />
    </PageTransition>
  );
}
