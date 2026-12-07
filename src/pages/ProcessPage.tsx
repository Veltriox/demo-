import { Check, LockKeyhole, ShieldCheck } from 'lucide-react';
import { ENGAGEMENT_MODELS, IP_PROTECTION_CONTROLS, SDLC_PHASES } from '@/data/process';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { ConsultationCta } from '@/components/sections/ConsultationCta';

export default function ProcessPage() {
  usePageMeta(
    'Engineering Process, IP Protection & Engagement Models | Ferrissoft Technologies Inc.',
    'Discover how Ferrissoft governs iterative development, QA verification, NDA & VPN IP protection, and flexible US & global engagement models.'
  );

  return (
    <PageTransition>
      <section className="relative bg-[#070A12] pt-32 pb-20 sm:pt-40">
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-80"
        />

        <div className="relative mx-auto max-w-7xl space-y-20 px-4 sm:px-6">
          <div>
            <SectionHeader
              eyebrow="Governance & Delivery Rigor"
              title="Built for Predictability,"
              emphasis="Security & Velocity."
              description="From initial feasibility modeling through continuous SLA stewardship, every engagement follows verifiable milestones and strict intellectual property safeguards."
            />

            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.1] pt-10 md:grid-cols-2 lg:grid-cols-5">
              {SDLC_PHASES.map((phase) => (
                <div key={phase.step} className="flex flex-col justify-between space-y-4">
                  <div>
                    <span className="font-display text-3xl font-bold text-[#D6B272] tabular-nums">
                      {phase.step}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-bold text-white">
                      {phase.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {phase.summary}
                    </p>
                  </div>
                  <ul className="space-y-1.5 border-t border-white/[0.08] pt-3 text-xs font-medium text-[#D4D4D8]">
                    {phase.artifacts.map((art) => (
                      <li key={art}>— {art}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <EditorialCard className="p-8 sm:p-10" interactive={false}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#D6B272] uppercase">
                  <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                  Protection of Intellectual Property
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Security &amp; Confidentiality Safeguards
                </h2>
              </div>
              <ShieldCheck className="h-9 w-9 text-[#D6B272]" aria-hidden="true" />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {IP_PROTECTION_CONTROLS.map((ctrl) => (
                <div
                  key={ctrl.title}
                  className="rounded-xl border border-white/[0.08] bg-[#070A12] p-6"
                >
                  <h3 className="font-display text-base font-bold text-white">
                    {ctrl.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {ctrl.detail}
                  </p>
                </div>
              ))}
            </div>
          </EditorialCard>

          <div>
            <SectionHeader
              eyebrow="Commercial Flexibility"
              title="Engagement Models"
              emphasis="Aligned to Your Budget."
              description="Choose fixed-scope predictability, agile hourly exploration, dedicated engineering squads, or hybrid US + global Build-Operate-Transfer."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {ENGAGEMENT_MODELS.map((model) => (
                <EditorialCard key={model.id} className="p-7">
                  <p className="text-xs font-semibold tracking-wider text-[#D6B272] uppercase">
                    Ideal For: {model.bestFor}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {model.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {model.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4">
                    {model.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#FAFAFA]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B272]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </EditorialCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta />
    </PageTransition>
  );
}
