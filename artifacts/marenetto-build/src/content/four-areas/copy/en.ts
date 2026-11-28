import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Which Italian building procedures need checking?', 'CILA (a certified notice of commencement), SCIA (a certified notice of commencement of activity) and permesso di costruire (a building permit) are Italian procedures whose applicability depends on the works, property and any restrictions. The appointed qualified professional checks the specific case and the required procedures before work starts.', { guide: 'permits', label: 'Guide to Italian building notices and permits', italianLabel: 'Guide to Italian building notices and permits (in Italian)' }];

export const en: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Four areas', about: 'About us', request: 'Request an assessment', home: 'Home', menu: 'Menu',
    offerHeading: 'What we build', processHeading: 'How it works', faqHeading: 'Frequently asked questions',
    priceHeading: 'Pricing', priceText: 'Every project receives a dedicated quotation, only after we have assessed the property and the brief. We do not publish price lists or indicative rates.',
    readMore: 'Read more', ctaHeading: 'Tell us about your property', ctaText: 'Share the location, current condition and goal: we will explain how to proceed and what needs assessing.',
    breadcrumbLabel: 'Breadcrumb', articleArea: 'Area', pillarLink: 'Go to the area', articlesArchive: 'Articles',
    fourAreasHeading: 'Four ways to work with us', fourAreasIntro: 'Choose the area closest to your plans: each page explains what we do, how, and with whom.',
    needsHeading: 'Where are you starting from?',
    needs: [
      ['I live abroad and am buying in Sicily', 'A survey visit before you buy, a renovation followed remotely stage by stage, one point of contact.'],
      ['I am an architect or interior designer', 'Concrete, lava stone and majolica pieces to your drawings, through Atelier Marenetto, with trade terms on request.'],
      ['I own a home in Cefalù and want more from it', 'Targeted renovation and, if you wish to let it, management with our partner Cefalù Apartments, with no promised returns.'],
    ],
    needsCta: ['Buy and renovate', 'Atelier for professionals', 'Short-let management'],
    projects: { title: 'Marenetto Build projects – page in preparation', description: 'Page in preparation: we will only publish projects with authentic photographs and client permission. Meanwhile, tell us about your property.', h1: 'Projects in preparation', text: 'This page will collect real work, documented with authentic photographs and published only with client permission. Until that material is ready, the page is intentionally empty.' },
  },
  areas: {
    villas: {
      slug: 'villas-and-farmhouses-sicily', nav: 'Villas & farmhouses', tagline: 'Farmhouses, masserie, sea-view villas and historic homes',
      title: 'Villas and farmhouses in Sicily: restoration and turnkey',
      description: 'Restoring farmhouses and masserie, turnkey sea-view villas and historic town houses around Cefalù and the Madonie. Quotation after assessment.',
      h1: 'Villas and farmhouses', lede: 'We restore rural farmhouses and masserie, build and renovate villas overlooking the sea, and bring palazzi and town houses in historic centres back to life. One building company coordinates the trades and the appointed professionals. We support owners planning a home or renovation in Cefalù, along the coast and in the Madonie.',
      scope: 'We work mainly within about 60 km of Cefalù, along the coast and in the Madonie; projects further afield are considered on request. Design and site supervision remain with the appointed qualified professionals.',
      offer: [
        ['Turnkey sea-view villas', 'Full construction or renovation, from structure to finishes, with defined roles and responsibilities at each stage.'],
        ['Palazzi and historic town houses', 'Lime plasters, insulation compatible with old masonry and logistics planned for narrow lanes and access.'],
        ['Farmhouse and masseria restoration', 'Strengthening, roofs, stonework and finishes on rural buildings, after the appropriate technical checks.'],
      ],
      process: [
        ['Site visit and brief', 'We visit the property or start from photos and documents, and gather your goals and constraints.'],
        ['Design and bill of quantities', 'With the appointed designer we define the work, the phases and a dedicated quotation.'],
        ['Build and handover', 'One point of contact, agreed updates and handover with the finishes you chose.'],
      ],
      faq: [
        permits,
        ['Do you work outside Cefalù?', 'Yes, projects beyond our usual area of about 60 km are assessed case by case, including travel and logistics.'],
        ['Do you also handle the design?', 'We coordinate the appointed qualified professionals: architect, engineer, surveyor and geologist where needed.'],
        ['What does a villa renovation cost?', 'It depends on condition, size and finishes: we provide a dedicated quotation only after assessment.'],
      ],
    },
    outdoors: {
      slug: 'luxury-outdoor-living', nav: 'Luxury outdoors', tagline: 'Pools, outdoor kitchens, gardens, stone and terraces',
      title: 'Luxury outdoor living in Cefalù: pools, gardens, stone',
      description: 'Pools and pool houses, Atelier outdoor kitchens, garden design, stonework, facades and terraces for villas in Cefalù and the surrounding area.',
      h1: 'Luxury outdoor living', lede: 'Outdoor space is the most lived-in part of a Sicilian home. We build pools, gardens, terraces and stonework made for sun, wind and sea air. We help villa owners in and around Cefalù coordinate outdoor spaces, materials and access.',
      scope: 'Outdoor building work is carried out mainly within about 60 km of Cefalù. Atelier Marenetto outdoor kitchens are also built abroad, with logistics and travel defined per project.',
      offer: [
        ['Pools and pool houses', 'Pools, copings, sun decks and plant rooms, after checking ground, access and drainage.'],
        ['Outdoor kitchens', 'Masonry kitchens, wood-fired ovens and lava stone or majolica worktops, with Atelier Marenetto.'],
        ['Garden design', 'Mediterranean gardens, paths and lighting, with gardeners from our network.'],
        ['Stonework and facades', 'Dry-stone walls, cladding, facades and restoration of existing stone.'],
        ['Terraces', 'Outdoor paving, waterproofing, bioclimatic pergolas and awnings.'],
      ],
      process: [
        ['Survey of the space', 'Measurements, orientation, levels and access for machinery and materials.'],
        ['Proposal and materials', 'Stone, surfaces and finishes suited to the coastal climate, with a dedicated quotation.'],
        ['Construction', 'Phased execution and guidance on long-term upkeep.'],
      ],
      faq: [
        ['Does a pool need planning consent?', permits[1], permits[2]],
        ['Where do you carry out outdoor building work?', 'Mainly within about 60 km of Cefalù, along the coast and in the Madonie. Further afield, we assess the project, travel and logistics before quoting.'],
        ['Do you build outdoor kitchens outside Italy?', 'Yes, through the Atelier: materials prepared in Sicily, shipped and assembled by our team, subject to a site check.'],
        ['Do you have indicative prices?', 'No. Every outdoor project receives a dedicated quotation after assessment.'],
      ],
    },
    surfaces: {
      slug: 'bespoke-surfaces-and-furniture', nav: 'Surfaces & furniture', tagline: 'Microcement, concrete furniture, resin and stamped floors',
      title: 'Microcement, resin floors and bespoke concrete furniture',
      description: 'Microcement without demolition, bespoke concrete and microcement furniture, designer resin and stamped floors. Furniture shipped worldwide on request.',
      h1: 'Bespoke surfaces and furniture', lede: 'Seamless surfaces and handmade pieces: microcement on floors and walls, concrete tables, worktops and basins, resin and stamped finishes for interiors and exteriors. For owners and designers, we distinguish local installation around Cefalù from furniture made to drawings in Sicily.',
      scope: 'Surface installation takes place mainly within about 60 km of Cefalù. Bespoke concrete and microcement furniture is made to order and shipped or installed worldwide, with agreed logistics.',
      offer: [
        ['Microcement', 'Seamless coatings for floors, walls and bathrooms, often without demolition, once the substrate is checked.'],
        ['Concrete and microcement furniture', 'Tables, worktops, counters and basins made to your drawings in Sicily and shipped in crates.'],
        ['Resin and stamped floors', 'Decorative resin for interiors and stamped concrete for exteriors, with upkeep guidance.'],
      ],
      process: [
        ['Samples and substrate', 'We assess the existing base and, on request, prepare colour and finish samples.'],
        ['Drawings and quotation', 'Dimensions, details and written timing for the individual project, with a dedicated quotation.'],
        ['Installation or shipping', 'On-site installation, or production, crating, shipping and optional assembly.'],
      ],
      faq: [
        ['Can I request colour and finish samples?', 'Yes, we prepare samples on request after assessing the existing substrate and the project requirements.'],
        ['Can microcement go over existing tiles?', 'Often yes, if the substrate is stable: we check before confirming.'],
        ['Do you ship furniture abroad?', 'Yes, crated with optional assembly; logistics and destination are assessed per project.'],
        ['What is the price per square metre?', 'We do not publish per-metre prices: the quotation depends on substrate, area and finish.'],
      ],
    },
    investment: {
      slug: 'buy-renovate-rent-cefalu', nav: 'Buy, renovate, rent', tagline: 'Pre-purchase survey, remote build, rental management',
      title: 'Buy, renovate and let a home in Cefalù, Sicily',
      description: 'Pre-purchase survey visits, renovation managed remotely by agreed stages, turnkey general contracting and holiday-let management with Cefalù Apartments.',
      h1: 'Buy, renovate, rent out', lede: 'From the visit before completion to the keys of your holiday home: a building company that runs the site while you are abroad and, once finished, a separate partner for rental management. We support buyers and owners around Cefalù, keeping building work, professional checks and management distinct.',
      scope: 'Building work takes place mainly within about 60 km of Cefalù. We are not estate agents and do not promise returns: rental management is provided by our partner Cefalù Apartments under a separate agreement.',
      offer: [
        ['Pre-purchase survey visit', 'We visit the property with you or on your behalf and flag what the appointed surveyors and notary should check.'],
        ['Remote renovation by stages (SAL)', 'A phased bill of quantities; each stage reached is documented with photos and a report from the site supervisor. Between stages, WhatsApp updates; changes agreed with you and the supervisor.'],
        ['Holiday-let management', 'With Cefalù Apartments, a partner distinct from the builder: CIN registration, booking platforms, cleaning and check-in under a dedicated agreement.'],
        ['Turnkey general contractor', 'One point of contact coordinating builders, craftsmen and professionals from our network.'],
      ],
      process: [
        ['Before you buy', 'A survey visit and first notes on possible works, without replacing professional checks.'],
        ['Build by stages', 'Phases from the bill of quantities, photos and a report at each stage, one company contact.'],
        ['After handover', 'If you wish, an introduction to our partner Cefalù Apartments for management.'],
      ],
      faq: [
        permits,
        ['Can I follow the works without travelling to Sicily?', 'Yes: each stage is documented with photos and the site supervisor’s report, with WhatsApp updates in between.'],
        ['Do you guarantee rental income?', 'No. Cefalù Apartments manages the property under a separate agreement, with no guaranteed returns.'],
        ['Which languages can I use?', 'The team and partner speak Italian, English, French, Dutch and Spanish; not necessarily every person speaks all of them.'],
      ],
    },
  },
};
