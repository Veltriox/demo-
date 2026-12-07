import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ConsultationCta } from '@/components/sections/ConsultationCta';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

const GENERAL_FAQS: FaqItem[] = [
  {
    category: 'Support & SLA',
    question: 'What does Ferrissoft’s 24/7 Customer Care & Technical Support include?',
    answer:
      'Our technical support desk covers L1/L2/L3 incident triage, endpoint & router diagnostics, continuous server health checks, and ongoing SLA maintenance for custom web and enterprise applications with rapid escalation.',
  },
  {
    category: 'Pricing & ROI',
    question: 'How do you keep enterprise solutions cost-effective while maintaining high quality?',
    answer:
      'We pair New Jersey client leadership with structured global engineering pods and reusable platform blueprints. You can choose Fixed Cost, Dedicated Team, Hourly/T&M, or Build-Operate-Transfer based on your roadmap.',
  },
  {
    category: 'Cyber Security & IP',
    question: 'How do you protect proprietary code, client data, and credentials?',
    answer:
      'Every engagement operates under strict NDA/IP assignment agreements, Virtual Private Access (VPN), least-privilege RBAC server access, licensed security-scanned tooling, and encrypted offline backups.',
  },
  {
    category: 'Infrastructure & Setup',
    question: 'Can Ferrissoft set up both office Wi-Fi/routing hardware and cloud SaaS tools?',
    answer:
      'Yes. Through IT Consulting & Infrastructure and Software Tools Setup, we handle physical network layout planning, dual/tri-band router configuration, Microsoft 365 / Google Workspace migrations, SharePoint intranets, and SSO/MFA rollout.',
  },
  {
    category: 'Software & CRM',
    question: 'Can you integrate a custom CRM or modernize our legacy web application?',
    answer:
      'Yes. We modernize older ASP.NET, PHP/CMS, and database-heavy software onto React, Next.js, .NET Core, and cloud APIs—and connect Salesforce, HubSpot, Zoho, or custom CRMs directly to your ERP, HRMS, or POS.',
  },
  {
    category: 'USA Operations',
    question: 'Where is Ferrissoft Technologies Inc. headquartered and how do US teams collaborate?',
    answer:
      'Our US headquarters is at 33 Fountayne Ln, Lawrence Township, NJ 08648. Reach us directly at (609) 712-2785 or support@ferrissoft.com for US-timezone discovery, weekly sprint demos, and dedicated account governance.',
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotionPref();

  usePageMeta(
    'Frequently Asked Questions | Ferrissoft Technologies Inc.',
    'Answers on Ferrissoft 24/7 technical support SLAs, cyber security & IP governance, cost-effective engagement models, software setup, and US delivery.'
  );

  return (
    <PageTransition>
      <section className="relative bg-[#070A12] pt-32 pb-20 sm:pt-40">
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-80"
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Answers & Governance"
            title="Frequently Asked"
            emphasis="Questions."
            description="Key details on how Ferrissoft Technologies Inc. delivers security, technical support, custom engineering, and ROI-driven USA Client Solutions."
            align="center"
          />

          <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {GENERAL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;

              return (
                <div key={item.question} className="bg-transparent">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                    >
                      <div>
                        <span className="block text-xs font-semibold tracking-wider text-[#D6B272] uppercase">
                          {item.category}
                        </span>
                        <span className="mt-1 block font-display text-base font-bold text-white sm:text-lg">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#D6B272]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ConsultationCta />
    </PageTransition>
  );
}
