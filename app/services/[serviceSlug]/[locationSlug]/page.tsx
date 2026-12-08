// app/services/[serviceSlug]/[locationSlug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllServiceSlugs, getServiceBySlug } from '@/data/services';
import { LOCATIONS, getCityBySlug, toSlug } from '@/data/locations';
import { FAQS_SERVICES, siteConfig } from '@/data/site';
import { isServiceLocationIndexed } from '@/data/indexing-tiers';
import { buildBreadcrumbSchema } from '@/lib/breadcrumbs';
import { buildFaqSchema, buildReferralServiceSchema, buildWebPageSchema } from '@/lib/schema';
import { getServiceLocationIntro } from '@/data/cityServiceContent';
import { getServiceLocationOverride } from '@/data/serviceLocationOverrides';
import { ServiceLocationClient } from './ServiceLocationClient';

export function generateStaticParams() {
  const allCities = Object.values(LOCATIONS).flat();
  const params: { serviceSlug: string; locationSlug: string }[] = [];
  for (const serviceSlug of getAllServiceSlugs()) {
    for (const city of allCities) {
      params.push({ serviceSlug, locationSlug: toSlug(city) });
    }
  }
  return params;
}

export async function generateMetadata({ params: paramsPromise }: {
  params: Promise<{ serviceSlug: string; locationSlug: string }>;
}): Promise<Metadata> {
  const params = await paramsPromise;
  const service = getServiceBySlug(params.serviceSlug);
  const cityName = getCityBySlug(params.locationSlug);
  if (!service || !cityName) return {};

  const pageUrl = `${siteConfig.url}/services/${service.slug}/${params.locationSlug}/`;
  const indexed = isServiceLocationIndexed(service.slug, params.locationSlug);
  // Per-page override (data/serviceLocationOverrides.ts); absent for most combos.
  const override = getServiceLocationOverride(service.slug, params.locationSlug);

  return {
    title: override?.metaTitle ?? `${service.title} in ${cityName} | Installers and Free Quotes`,
    description: override?.metaDescription ?? `Matching service connecting homeowners in ${cityName}, Surrey with independent ${service.title.toLowerCase()} specialists. Free site survey, written quotes, no obligation.`,
    alternates: { canonical: pageUrl },
    // Culled combinations stay reachable (direct visitors, LLM citations,
    // inbound links still work) but are removed from the index. follow:true
    // preserves link equity to pages that ARE indexed.
    robots: indexed
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export default async function ServiceLocationPage({ params: paramsPromise }: {
  params: Promise<{ serviceSlug: string; locationSlug: string }>;
}) {
  const params = await paramsPromise;
  const service = getServiceBySlug(params.serviceSlug);
  const cityName = getCityBySlug(params.locationSlug);
  if (!service || !cityName) notFound();

  const pageUrl = `${siteConfig.url}/services/${service.slug}/${params.locationSlug}/`;
  const indexed = isServiceLocationIndexed(service.slug, params.locationSlug);
  const override = getServiceLocationOverride(service.slug, params.locationSlug);
  // An override's faqs are the page's rendered FAQ list, so the schema emits
  // exactly those. Combos without an override keep the original schema set.
  const combinedFaqs = override?.faqs ?? [...(service.faqs || []), ...FAQS_SERVICES];
  const intro = getServiceLocationIntro(service.id, params.locationSlug, cityName);

  // Only emit JSON-LD schema graph for indexed pages. Noindex pages have
  // no reason to advertise themselves to search engines.
  let graph: object | null = null;

  if (indexed) {
    const webPageSchema = buildWebPageSchema({
      pageUrl,
      name: `${service.title} in ${cityName}`,
      description: override?.metaDescription ?? `Matching service connecting homeowners in ${cityName}, Surrey with independent ${service.title.toLowerCase()} specialists.`,
      breadcrumbId: `${pageUrl}#breadcrumb`,
    });

    const referralServiceSchema = buildReferralServiceSchema({
      pageUrl,
      name: `${service.title} Installer Matching, ${cityName}`,
      description: `Matching service connecting homeowners in ${cityName}, Surrey with independent ${service.title.toLowerCase()} specialists. Free site survey, written quotes, no obligation.`,
      areaServed: {
        '@type': 'City',
        name: cityName,
        containedInPlace: { '@type': 'AdministrativeArea', name: 'Surrey, United Kingdom' },
      },
    });

    const faqSchema = buildFaqSchema(combinedFaqs);

    const breadcrumbSchema = {
      ...buildBreadcrumbSchema([
        { label: 'Gate Types', href: '/services/' },
        { label: service.title, href: `/services/${service.slug}/` },
        { label: cityName },
      ]),
      '@id': `${pageUrl}#breadcrumb`,
    };

    graph = {
      '@context': 'https://schema.org',
      '@graph': [
        webPageSchema,
        referralServiceSchema,
        faqSchema,
        breadcrumbSchema,
      ],
    };
  }

  return (
    <>
      {graph && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      )}
      <ServiceLocationClient params={params} intro={intro} />
    </>
  );
}
