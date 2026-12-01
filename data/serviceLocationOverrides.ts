// data/serviceLocationOverrides.ts
//
// Per-page overrides for individual service x location combo pages
// (/services/<serviceSlug>/<citySlug>/). Keyed by `${serviceSlug}/${citySlug}`.
// Every field is optional; anything left out falls back to the shared template
// in app/services/[serviceSlug]/[locationSlug]/, so combos without an entry
// render exactly as before. The body copy itself still lives in
// CITY_SERVICE_INTROS in data/cityServiceContent.ts.
//
// faqs replaces the rendered FAQ list on that page and is also what the page's
// FAQPage schema emits, so the schema matches the visible questions.

import type { FAQ } from './services';

export interface ServiceLocationOverride {
  metaTitle?: string;
  metaDescription?: string;
  heroText?: string;
  faqs?: FAQ[];
  cta?: {
    title: string;
    italicAccent?: string;
    body: string;
    ctaLabel?: string;
  };
}

export const SERVICE_LOCATION_OVERRIDES: Record<string, ServiceLocationOverride> = {
  'wooden-driveway-gates/reigate': {
    metaTitle: 'Wooden Driveway Gates in Reigate | Oak and Iroko',
    metaDescription:
      'Wooden driveway gates in Reigate in oak, iroko or Accoya, with the height limits, Article 4 checks, Accoya warranty terms and electric gate rules to know first.',
    heroText:
      "Oak, iroko and Accoya gates for Reigate's period houses and long drives, and the Reigate and Banstead planning checks to make first. Request a free, no-obligation quote.",
    faqs: [
      {
        question: 'How long do hardwood driveway gates last in Surrey?',
        answer:
          'A properly specified and maintained hardwood gate will outlast almost any other material. Iroko has a natural oil content that resists moisture absorption and holds its shape reliably through the seasonal weather changes the county experiences. European oak weathers to an attractive silver-grey if left untreated. Durability differs by species, so ask for the durability class of the timber being quoted. Accoya, a modified radiata pine, is the low-maintenance premium option for exposed rural positions. Its warranty runs for 50 years in use classes 1 to 3 and 25 years in use class 4, and timber less than 20 cm above the ground counts as use class 4.',
      },
      {
        question: 'Can hardwood gates be automated?',
        answer:
          'Yes, and the combination works well. Hardwood gates are heavier than aluminium equivalents, so the motor selection is important. A well-specified underground swing motor or heavy-duty ram-arm system handles even large iroko or oak gates without difficulty. The installer needs the approximate weight and dimensions of the gate before specifying the motor, which is why the timber species and panel design are confirmed before any automation equipment is ordered. Gate and motor are matched to each other, not selected independently.',
      },
      {
        question: 'Which timber species works best for Surrey conditions?',
        answer:
          'Iroko is the most reliable all-round choice for Surrey residential gates. The ATIBT\'s 2025 timber durability sheet rates iroko heartwood at durability class 1 to 2, and the timber resists surface checking in hot dry summers and holds its shape through damp winters. The same sheet rates sessile oak at class 2, so iroko is rated slightly more durable than oak. European oak is preferred where the grain and character of the timber are a design priority, and it is often the appropriate choice in Surrey Hills AONB and conservation area contexts where the material authenticity matters. Accoya suits homeowners who want minimal annual maintenance, particularly on exposed rural properties in the Surrey Hills where weather cycles are more pronounced. Keep it at least 20 cm clear of the ground, because the 50-year term of its warranty applies to use classes 1 to 3.',
      },
      {
        question: 'Do I need planning permission for a wooden gate in Reigate?',
        answer:
          'Not if the gate stays within the national permitted development limits and no local restriction applies. The limits are 1 metre for a gate next to a highway used by vehicles and 2 metres elsewhere, and they do not apply within the curtilage of a listed building. Altering or improving an existing gate stays permitted if it ends no higher than its former height or the relevant limit, whichever is greater. Reigate and Banstead Borough Council has served Article 4 directions on most of its conservation areas, and its guidance does not say whether they cover gates, so check the address on the council\'s Where I Live map with the Planning filter and ask the council if a direction applies.',
      },
      {
        question: 'Is my Reigate home inside the Surrey Hills AONB?',
        answer:
          'Check the address rather than assume. The Surrey Hills is now branded a National Landscape but is still legally an Area of Outstanding Natural Beauty. A boundary variation that would add about 129 square kilometres was submitted to the Secretary of State on 7 September 2026 and, when gov.uk last updated its page on 14 September 2026, was still awaiting a decision. The gov.uk notice names no Reigate parish, so confirm on the order maps whether a particular road is affected.',
      },
      {
        question: 'Who is responsible for the safety of an electric wooden gate?',
        answer:
          'Whoever automates it. HSE says all powered gates fall under the Supply of Machinery (Safety) Regulations 2008, including manual gates converted later, and the converter or installer becomes the product manufacturer, who must supply a Declaration of Conformity and user instructions. The current standards are BS EN 12453:2017 and BS EN 12604:2017. Safety law does not place duties on a homeowner for their own gate, but HSE strongly recommends regular checks and notes that powered gates need to be maintained to remain safe.',
      },
      {
        question: 'Do wooden driveway gates warp?',
        answer:
          'All timber moves as its moisture content changes, and European oak moves more with the seasons than iroko. Accoya\'s warranty covers swelling or shrinkage beyond 2.5 per cent. On wide or tall leaves, ask the maker how the frame will resist sagging and twisting, for example with a diagonal brace or an internal steel frame, and make sure the timber is heartwood throughout, because the published durability ratings for iroko and oak apply to heartwood only.',
      },
      {
        question: 'How much do wooden driveway gates cost in Reigate?',
        answer:
          'There is no fixed price, because each pair is drawn to its own opening. The main cost drivers are the timber species, the width and height of the leaves, the bracing or framing a wide leaf needs, the posts and their foundations, the ironmongery, and any motor, intercom or fob access. A gate at the head of a long drive adds a cable run and access control that a front-boundary gate may not need. Ask for each item to be priced separately so that quotes can be compared line by line.',
      },
    ],
    cta: {
      title: 'Wooden Gate Quotes in Reigate',
      italicAccent: 'No Obligation at Any Stage',
      body: 'Send the opening width, the timber you have in mind and whether the gate will be electric. Site surveys are free and written quotes carry no obligation.',
      ctaLabel: 'Request a Free Quote',
    },
  },
};

export function getServiceLocationOverride(
  serviceSlug: string,
  citySlug: string,
): ServiceLocationOverride | undefined {
  return SERVICE_LOCATION_OVERRIDES[`${serviceSlug}/${citySlug}`];
}
