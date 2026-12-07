import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { HeroSection } from '@/components/sections/HeroSection';
import { CompanyIntroSection } from '@/components/sections/CompanyIntroSection';
import { TrustBand } from '@/components/sections/TrustBand';
import { ServicesShowcase } from '@/components/sections/ServicesShowcase';
import { PlatformsSection } from '@/components/sections/PlatformsSection';
import { ProcessAndSecuritySection } from '@/components/sections/ProcessAndSecuritySection';
import { UsaDeliverySection } from '@/components/sections/UsaDeliverySection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ConsultationCta } from '@/components/sections/ConsultationCta';

export default function HomePage() {
  usePageMeta(
    'Ferrissoft Technologies Inc. | Software Engineering, Cloud IT & Enterprise Platforms',
    'Ferrissoft Technologies Inc. delivers Software & Web Development, CRM Solutions, IT Consulting & Infrastructure, Digital Marketing & SEO, Software Tools Setup, Cyber Security, Technical Support, and USA Client Solutions from Lawrence Township, NJ.'
  );

  return (
    <PageTransition>
      <HeroSection />
      <CompanyIntroSection />
      <TrustBand />
      <ServicesShowcase />
      <PlatformsSection />
      <ProcessAndSecuritySection />
      <UsaDeliverySection />
      <TestimonialsSection />
      <ConsultationCta />
    </PageTransition>
  );
}
