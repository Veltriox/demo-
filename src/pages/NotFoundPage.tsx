import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PageTransition } from '@/components/layout/PageTransition';
import { ActionButton } from '@/components/ui/ActionButton';

export default function NotFoundPage() {
  usePageMeta('Page Not Found | Ferrissoft Technologies Inc.', 'Requested page could not be found.');

  return (
    <PageTransition>
      <section className="flex min-h-[75vh] items-center justify-center bg-[#070A12] pt-28 pb-20">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D6B272] uppercase">
            Error 404
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-[#A1A1AA]">
            The route you navigated to does not exist within Ferrissoft Technologies Inc.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ActionButton to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return Home
            </ActionButton>
            <ActionButton to="/services" variant="secondary">
              Browse 8 Service Pillars
            </ActionButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
