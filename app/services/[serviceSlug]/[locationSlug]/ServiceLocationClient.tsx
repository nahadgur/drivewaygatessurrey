// app/services/[serviceSlug]/[locationSlug]/ServiceLocationClient.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/data/services';
import { getCityBySlug } from '@/data/locations';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroLeadForm } from '@/components/HeroLeadForm';
import { LeadFormModal } from '@/components/LeadFormModal';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { CTACard } from '@/components/ui/CTACard';
import { renderInline } from '@/lib/renderInline';
import { getServiceLocationOverride } from '@/data/serviceLocationOverrides';

interface ServiceLocationClientProps {
  params: { serviceSlug: string; locationSlug: string };
  // intro is supplied by the server page.tsx via getServiceLocationIntro().
  // Bespoke per-(city,service) content lives in data/cityServiceContent.ts;
  // cities without bespoke copy fall through to the generic per-service
  // template defined in that same file.
  intro: string[];
}

export function ServiceLocationClient({ params, intro }: ServiceLocationClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const service = getServiceBySlug(params.serviceSlug);
  const cityName = getCityBySlug(params.locationSlug);
  if (!service || !cityName) notFound();

  // Per-page override (data/serviceLocationOverrides.ts). Combos without one
  // fall back to the shared template copy below, unchanged.
  const override = getServiceLocationOverride(service.slug, params.locationSlug);
  const faqs = override?.faqs ?? service.faqs;

  return (
    <>
      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Header onOpenModal={() => setIsModalOpen(true)} />

      <main className="flex-grow">

        {/* HERO */}
        <section className="editorial-container-wide pt-6 pb-10 md:pt-10 md:pb-16">
          <Breadcrumbs items={[
            { label: 'Gate Services', href: '/services/' },
            { label: service.title, href: `/services/${service.slug}/` },
            { label: cityName },
          ]} />
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 lg:items-center mt-4">
            <div>
              <h1 className="font-display text-[2.2rem] md:text-[3rem] lg:text-[3.5rem] leading-[0.98] tracking-tight text-teal-ink mb-4 md:mb-6" style={{ fontWeight: 400 }}>
                {/* Override pages get a space before the <br /> so the H1 text reads
                    "<Service> in <City>" rather than "<Service>in <City>". Other combos
                    are left byte-identical. */}
                {service.title}{override ? ' ' : null}<br />
                in <span className="italic-voice">{cityName}.</span>
              </h1>
              <p className="font-prose text-[17px] md:text-[19px] leading-[1.5] text-teal-ink/85 max-w-prose-editorial">
                {override?.heroText ?? <>Surrey {service.title.toLowerCase()} specialists covering {cityName}. Free site survey, three written quotes, no obligation to proceed.</>}
              </p>
            </div>
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: '5/4' }}>
              <Image
                src={service.image}
                alt={`${service.title} in ${cityName}`}
                fill
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* BESPOKE INTRO + LEAD FORM */}
        <section className="bg-white border-y border-teal-ink">
          <div className="editorial-container-wide py-10 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-16">

              {/* Bespoke intro from cityServiceContent.ts */}
              <div>
                <SectionHeader
                  title={<>{service.title}<br /><span className="italic-voice">in {cityName}.</span></>}
                  subtitle="What to expect on specification, installation, and finish."
                />
                <div className="prose-editorial max-w-prose-editorial">
                  {intro.map((p, i) => <p key={i}>{renderInline(p)}</p>)}
                </div>
              </div>

              {/* Sidebar lead form */}
              <aside className="lg:sticky lg:top-32 lg:self-start">
                <HeroLeadForm city={cityName} service={service.title} />
              </aside>
            </div>
          </div>
        </section>

        {/* SERVICE FAQs */}
        {faqs.length > 0 && (
          <section className="bg-paper">
            <div className="editorial-container py-10 md:py-14">
              <SectionHeader
                title="Common questions"
                subtitle={`${service.title} in ${cityName}.`}
              />
              <FAQAccordion
                faqs={faqs.map(f => ({ q: f.question, a: f.answer }))}
                defaultOpenIndex={-1}
              />
            </div>
          </section>
        )}

        {/* FINAL CTA */}
        <section className="bg-white border-t border-teal-ink">
          <div className="editorial-container py-10 md:py-14">
            <CTACard
              title={override?.cta?.title ?? `Get ${service.title.toLowerCase()} quotes in ${cityName}.`}
              italicAccent={override?.cta ? override.cta.italicAccent : 'Two minutes, three quotes.'}
              body={override?.cta?.body ?? `Submit your enquiry and up to three ${cityName} installers. Free site surveys, detailed written quotes, no obligation at any stage.`}
              ctaLabel={override?.cta?.ctaLabel ?? 'Get Your Free Quotes'}
              onCtaClick={() => setIsModalOpen(true)}
            />
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
