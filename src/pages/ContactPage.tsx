import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SERVICE_PILLARS } from '@/data/services';
import { ENGAGEMENT_MODELS } from '@/data/process';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { ActionButton } from '@/components/ui/ActionButton';
import { LinkedInIcon } from '@/components/ui/LinkedInIcon';

interface ContactFormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  serviceInterest: string;
  engagementModel: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// ASVS V2.2: Strict client-side input validation with explicit length bounds and clear inline errors
function validateContactForm(values: ContactFormValues): FieldErrors {
  const errors: FieldErrors = {};

  const name = values.fullName.trim();
  if (name.length < 2 || name.length > 80) {
    errors.fullName = 'Please enter your full name (2–80 characters).';
  }

  const email = values.email.trim();
  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    errors.email = 'Please enter a valid business or personal email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  if (!values.serviceInterest.trim()) {
    errors.serviceInterest = 'Please select a primary service pillar.';
  }

  const msg = values.message.trim();
  if (msg.length < 15 || msg.length > 2000) {
    errors.message = 'Please share a brief project summary (15–2,000 characters).';
  }

  return errors;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? SERVICE_PILLARS[0].title;

  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    serviceInterest: initialService,
    engagementModel: ENGAGEMENT_MODELS[0].name,
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<ContactFormValues | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  usePageMeta(
    'Contact Ferrissoft Technologies Inc. | Schedule a Consultation',
    'Connect with Ferrissoft Technologies Inc. at 33 Fountayne Ln, Lawrence Township, NJ 08648, call (609) 712-2785, or request a consultation online.'
  );

  useEffect(() => {
    const paramSvc = searchParams.get('service');
    if (paramSvc) {
      setValues((prev) => ({ ...prev, serviceInterest: paramSvc }));
    }
  }, [searchParams]);

  const errorList = useMemo(
    () =>
      (Object.entries(errors) as [keyof ContactFormValues, string | undefined][]).filter(
        (entry): entry is [keyof ContactFormValues, string] => Boolean(entry[1])
      ),
    [errors]
  );

  const handleChange =
    (field: keyof ContactFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const nextVal = e.target.value;
      setValues((prev) => ({ ...prev, [field]: nextVal }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setSubmittedPayload({
      fullName: values.fullName.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      serviceInterest: values.serviceInterest,
      engagementModel: values.engagementModel,
      message: values.message.trim(),
    });
  };

  const mailtoHref = useMemo(() => {
    if (!submittedPayload) return COMPANY_INFO.emailHref;
    const subject = `[Ferrissoft Inquiry] ${submittedPayload.serviceInterest} — ${submittedPayload.fullName}`;
    const body = [
      `Name: ${submittedPayload.fullName}`,
      `Company: ${submittedPayload.company || 'Not specified'}`,
      `Email: ${submittedPayload.email}`,
      `Phone: ${submittedPayload.phone}`,
      `Service Pillar: ${submittedPayload.serviceInterest}`,
      `Preferred Model: ${submittedPayload.engagementModel}`,
      '',
      'Project Summary:',
      submittedPayload.message,
    ].join('\n');

    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [submittedPayload]);

  return (
    <PageTransition>
      <section className="relative bg-[#070A12] pt-32 pb-24 sm:pt-40">
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-80"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Get In Touch"
            title="Start a Conversation with"
            emphasis="Our New Jersey Team."
            description="Request a cyber security audit, infrastructure architecture review, custom software quote, or dedicated USA Client Solutions briefing."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Consultation Intake Form */}
            <div className="lg:col-span-7">
              <EditorialCard className="p-7 sm:p-9" interactive={false}>
                {submittedPayload ? (
                  <div className="space-y-6 py-4" role="status" aria-live="polite">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                        Brief Prepared &amp; Validated
                      </p>
                      <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        Thank you, {submittedPayload.fullName}.
                      </h2>
                      <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                        Your inquiry brief for{' '}
                        <strong className="text-white">{submittedPayload.serviceInterest}</strong> (
                        {submittedPayload.engagementModel}) is ready. Send it directly via your
                        email client or call our Lawrence Township, NJ desk at{' '}
                        <a href={COMPANY_INFO.phoneHref} className="font-semibold text-[#D6B272] underline">
                          {COMPANY_INFO.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>

                    <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#070A12] p-5 text-sm text-[#D4D4D8]">
                      <p>
                        <span className="font-semibold text-[#A1A1AA]">Email: </span>
                        {submittedPayload.email}
                      </p>
                      <p>
                        <span className="font-semibold text-[#A1A1AA]">Phone: </span>
                        {submittedPayload.phone}
                      </p>
                      <p>
                        <span className="font-semibold text-[#A1A1AA]">Summary: </span>
                        {submittedPayload.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <ActionButton href={mailtoHref} variant="primary">
                        Send via Email App ({COMPANY_INFO.email})
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </ActionButton>
                      <button
                        type="button"
                        onClick={() => setSubmittedPayload(null)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:border-white/35"
                      >
                        Edit Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                      <div>
                        <h2 className="font-display text-xl font-bold text-white">
                          Project &amp; Security Consultation Brief
                        </h2>
                        <p className="mt-0.5 text-xs text-[#A1A1AA]">
                          All fields marked with * are required. Protected under strict confidentiality.
                        </p>
                      </div>
                      <ShieldCheck className="h-6 w-6 text-[#D6B272]" aria-hidden="true" />
                    </div>

                    {errorList.length > 0 && (
                      <div
                        ref={errorSummaryRef}
                        tabIndex={-1}
                        role="alert"
                        aria-live="assertive"
                        className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm text-rose-200"
                      >
                        <div className="flex items-center gap-2 font-semibold">
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Please fix the following before continuing:</span>
                        </div>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                          {errorList.map(([field, msg]) => (
                            <li key={field}>
                              <a href={`#field-${field}`} className="underline hover:text-white">
                                {msg}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="field-fullName" className="block text-xs font-semibold text-[#D4D4D8]">
                          Full Name *
                        </label>
                        <input
                          id="field-fullName"
                          type="text"
                          required
                          maxLength={80}
                          autoComplete="name"
                          value={values.fullName}
                          onChange={handleChange('fullName')}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                          placeholder="Jordan Taylor"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-400 focus:outline-none"
                        />
                        {errors.fullName && (
                          <p id="err-fullName" className="mt-1 text-xs text-rose-400">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="field-company" className="block text-xs font-semibold text-[#D4D4D8]">
                          Company / Organization
                        </label>
                        <input
                          id="field-company"
                          type="text"
                          maxLength={100}
                          autoComplete="organization"
                          value={values.company}
                          onChange={handleChange('company')}
                          placeholder="Acme Logistics LLC"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="field-email" className="block text-xs font-semibold text-[#D4D4D8]">
                          Work Email *
                        </label>
                        <input
                          id="field-email"
                          type="email"
                          required
                          maxLength={120}
                          autoComplete="email"
                          value={values.email}
                          onChange={handleChange('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'err-email' : undefined}
                          placeholder="jordan@company.com"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-400 focus:outline-none"
                        />
                        {errors.email && (
                          <p id="err-email" className="mt-1 text-xs text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="field-phone" className="block text-xs font-semibold text-[#D4D4D8]">
                          Contact Number *
                        </label>
                        <input
                          id="field-phone"
                          type="tel"
                          required
                          maxLength={20}
                          autoComplete="tel"
                          value={values.phone}
                          onChange={handleChange('phone')}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'err-phone' : undefined}
                          placeholder="(609) 555-0148"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-400 focus:outline-none"
                        />
                        {errors.phone && (
                          <p id="err-phone" className="mt-1 text-xs text-rose-400">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="field-serviceInterest" className="block text-xs font-semibold text-[#D4D4D8]">
                          Primary Service Pillar *
                        </label>
                        <select
                          id="field-serviceInterest"
                          value={values.serviceInterest}
                          onChange={handleChange('serviceInterest')}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070A12] px-3.5 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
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
                        <label htmlFor="field-engagementModel" className="block text-xs font-semibold text-[#D4D4D8]">
                          Preferred Engagement Model
                        </label>
                        <select
                          id="field-engagementModel"
                          value={values.engagementModel}
                          onChange={handleChange('engagementModel')}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070A12] px-3.5 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
                        >
                          {ENGAGEMENT_MODELS.map((m) => (
                            <option key={m.id} value={m.name}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="field-message" className="block text-xs font-semibold text-[#D4D4D8]">
                        Project Scope, Timeline or Security Objectives *
                      </label>
                      <textarea
                        id="field-message"
                        rows={4}
                        required
                        maxLength={2000}
                        value={values.message}
                        onChange={handleChange('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'err-message' : undefined}
                        placeholder="Describe what you are building, securing, migrating, or looking to support..."
                        className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070A12] p-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-blue-400 focus:outline-none"
                      />
                      {errors.message && (
                        <p id="err-message" className="mt-1 text-xs text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs font-medium text-[#A1A1AA]">
                        Direct US Line: {COMPANY_INFO.phoneDisplay}
                      </p>
                      <ActionButton type="submit" variant="primary" className="px-6 py-3">
                        Prepare Consultation Request
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </ActionButton>
                    </div>
                  </form>
                )}
              </EditorialCard>
            </div>

            {/* Right: NJ Headquarters Card */}
            <div className="space-y-6 lg:col-span-5">
              <EditorialCard className="p-7" interactive={false}>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#D6B272] uppercase">
                  {COMPANY_INFO.headquarters.label}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  {COMPANY_INFO.legalName}
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181D] text-[#D6B272]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Office Address</p>
                      <p className="mt-0.5 text-[#D4D4D8]">
                        {COMPANY_INFO.headquarters.street}
                        <br />
                        {COMPANY_INFO.headquarters.cityStateZip}
                        <br />
                        {COMPANY_INFO.headquarters.country}
                      </p>
                      <a
                        href={COMPANY_INFO.headquarters.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#D6B272] hover:text-white"
                      >
                        View on Google Maps
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-white/[0.08] pt-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181D] text-[#D6B272]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">USA Direct Phone</p>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="mt-0.5 block text-base font-semibold text-white hover:text-[#D6B272]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                      <p className="mt-0.5 text-xs text-[#A1A1AA]">{COMPANY_INFO.supportHours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-white/[0.08] pt-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181D] text-[#D6B272]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Support &amp; New Inquiries</p>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="mt-0.5 block text-base font-semibold text-white hover:text-[#D6B272]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-white/[0.08] pt-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#18181D] text-[#D6B272]">
                      <LinkedInIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">Official LinkedIn</p>
                      <a
                        href={COMPANY_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#D6B272] hover:text-white hover:underline"
                      >
                        linkedin.com/company/ferrissoft-technologies-inc
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </EditorialCard>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
