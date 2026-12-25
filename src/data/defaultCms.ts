import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'sflc-v1',
  updatedAt: '2026-12-25T12:00:00.000Z',
  theme: {
    primaryColor: '#1F6B3B',
    primaryDarkColor: '#154D2A',
    accentColor: '#EECC1D',
    lightGreenColor: '#2E8B52',
    darkSurfaceColor: '#0E100C',
    darkCardColor: '#191D16',
  },
  business: {
    businessName: 'South Florida Land Clearing, Inc.',
    shortName: 'South Florida Land Clearing',
    brandMonogram: 'SFLC',
    ownerName: 'Gary White',
    assistantName: 'Millie',
    primaryKeyword: {
      en: 'Land Clearing, Excavation & Agricultural Site Prep',
      es: 'Limpieza de Terrenos, Excavación y Preparación Agrícola',
    },
    cityState: 'Fort Pierce, FL',
    serviceArea:
      'St. Lucie, Martin, Indian River, Okeechobee & Palm Beach Counties — Fort Pierce, Port St. Lucie, Vero Beach, Stuart, Sebastian, Okeechobee & the Treasure Coast (South Central FL)',
    serviceCities: [
      'Fort Pierce, FL',
      'Port St. Lucie, FL',
      'Vero Beach, FL',
      'Stuart, FL',
      'Okeechobee, FL',
      'Sebastian, FL',
    ],
    phone: '(772) 461-9966',
    phoneHref: 'tel:+17724619966',
    email: 'info@southfloridalandclearing.com',
    operatingHours: {
      en: 'Mon – Fri 8:00 AM – 5:00 PM · Est. 1988 · Sat – Sun Closed',
      es: 'Lun – Vie 8:00 AM – 5:00 PM · Desde 1988 · Sáb – Dom Cerrado',
    },
    googleRating: 4.8,
    googleReviewCount: 25,
    googleRatingLabel: {
      en: '4.8★ · 25 Google Reviews · Est. 1988 · Fort Pierce, FL',
      es: '4.8★ · 25 Reseñas en Google · Desde 1988 · Fort Pierce, FL',
    },
    logoUrl: '/assets/sflc/logo.png',
    heroImageUrl: '/assets/sflc/hero.jpg',
    assistantAvatarUrl: '/assets/sflc/millie-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1200,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, homesite pad or drainage touch-up',
        subtitleEs: 'Lote residencial, plataforma o limpieza de zanja',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre clearing, mowing, disking or grading',
        subtitleEs: 'Limpieza, desbroce, rastra o nivelación (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, excavation or homesite prep',
        subtitleEs: 'Desmonte completo, excavación o lote residencial (1 acre)',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Ranch homesite, berming, pond or commercial parcel',
        subtitleEs: 'Rancho, terraplén, estanque o parcela comercial',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Groves, vegetable farms & developments',
        subtitleEs: 'Descuento multi-acre · Huertos, fincas y desarrollos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Pasture & Overgrown Grass',
        labelEs: 'Maleza Ligera, Pasto Alto y Rastrojo',
        descriptionEn: 'Mowing, disking, light scrub, weeds & clean acreage maintenance',
        descriptionEs: 'Corte, rastra, pasto alto y mantenimiento ligero de terreno',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1350, 1700],
          '1.00': [1750, 2250],
          '2.00': [3200, 4100],
        },
        perAcreRange: [1500, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Scrub, Palmetto & Ditch Banks',
        labelEs: 'Matorral Medio, Palma y Taludes de Zanja',
        descriptionEn: 'Dense palmetto, Brazilian pepper, saplings & drainage channel edges',
        descriptionEs: 'Palma enana, arbustos invasivos, brotes y bordes de drenaje',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1600, 2050],
          '1.00': [2250, 2850],
          '2.00': [4200, 5300],
        },
        perAcreRange: [1950, 2500],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Grove & Multi-Phase Clearing',
        labelEs: 'Arboleda Pesada, Huerto y Desmonte Multi-Fase',
        descriptionEn: 'Full tree clearing, root raking, heavy excavation & multi-phase site dev',
        descriptionEs: 'Desmonte pesado de árboles, rastrillado de raíces y movimiento de tierra',
        fixedRates: {
          '0.25': [1550, 1900],
          '0.50': [1950, 2550],
          '1.00': [2900, 3800],
          '2.00': [5400, 6900],
        },
        perAcreRange: [2600, 3400],
      },
    ],
    addons: [
      {
        id: 'laser-grading',
        icon: 'shovel',
        price: 750,
        labelEn: 'Laser Grading & Pan Work Finish',
        labelEs: 'Nivelación Láser y Trabajo con Traílla (Pan Work)',
        descriptionEn: 'Precision slope grading, bedding & drainage contour for farms or sites',
        descriptionEs: 'Nivelación de precisión con láser para drenaje agrícola o construcción',
      },
      {
        id: 'ditch-cleaning',
        icon: 'disc',
        price: 650,
        labelEn: 'Track-Hoe Ditch Cleaning (Long / Short-Stick)',
        labelEs: 'Limpieza de Zanjas con Excavadora (Brazo Largo/Corto)',
        descriptionEn: 'V-ditching, canal clearing & retention pond bank restoration',
        descriptionEs: 'Zanjado en V, limpieza de canales y rehabilitación de estanques',
      },
      {
        id: 'hauling',
        icon: 'truck',
        price: 600,
        labelEn: 'Rock & Fill Dirt Material Hauling',
        labelEs: 'Acarreo de Piedra y Tierra de Relleno',
        descriptionEn: 'Bulk fill dirt, rock delivery & berming staged with our hauling fleet',
        descriptionEs: 'Entrega de grava, tierra de relleno y formación de bermas',
      },
      {
        id: 'hydroseeding',
        icon: 'wrench',
        price: 550,
        labelEn: 'Hydroseeding & Erosion Stabilization',
        labelEs: 'Hidrosiembra y Estabilización contra Erosión',
        descriptionEn: 'Post-clearing turf establishment for slopes, pads, ditches & rights-of-way',
        descriptionEs: 'Establecimiento de cobertura vegetal en taludes, plataformas y canales',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'The Leader in Land Clearing, Excavating & Agricultural / Homesite Work',
        es: 'Líderes en Limpieza de Terrenos, Excavación y Obra Agrícola / Residencial',
      },
      licensedLabel: {
        en: 'Established 1988 · Locally Owned',
        es: 'Desde 1988 · Empresa Local',
      },
      spanishBadge: {
        en: 'Treasure Coast & South Central FL',
        es: 'Treasure Coast y Centro-Sur de FL',
      },
      subheadline: {
        en: 'Since 1988, Gary White and South Florida Land Clearing, Inc. have delivered public, private, commercial, agricultural, and residential land clearing, excavation, track-hoe ditch cleaning, grove prep, laser grading, and lowboy equipment hauling across Fort Pierce & the Treasure Coast.',
        es: 'Desde 1988, Gary White y South Florida Land Clearing, Inc. realizan limpieza de terrenos, excavación, limpieza de zanjas con brazo largo y corto, preparación de huertos, nivelación láser y acarreo de materiales en Fort Pierce y toda la Treasure Coast.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (772) 461-9966',
        es: 'Llamar (772) 461-9966',
      },
      serviceAreaPrefix: {
        en: 'Serving the Treasure Coast & South Central Florida',
        es: 'Sirviendo Treasure Coast y Centro-Sur de Florida',
      },
      formTitle: {
        en: 'Request Your Free Quote',
        es: 'Solicita Tu Cotización Gratis',
      },
      formSubtitle: {
        en: 'Send Gary White and our Fort Pierce team your project details — or call (772) 461-9966 directly.',
        es: 'Envía los detalles de tu proyecto a Gary White y nuestro equipo en Fort Pierce — o llama al (772) 461-9966.',
      },
    },
    estimator: {
      kicker: {
        en: 'Preliminary Planning · Commercial, Ag & Residential',
        es: 'Planificación Preliminar · Comercial, Agrícola y Residencial',
      },
      title: {
        en: 'South Florida Land Clearing Estimator',
        es: 'Calculadora de Limpieza de Terrenos',
      },
      subtitle: {
        en: 'Estimate ballpark pricing for land clearing, homesite development, agricultural grove prep, ditch cleaning, laser grading, or material hauling across Fort Pierce & the Treasure Coast.',
        es: 'Calcula un rango preliminar para limpieza de terrenos, desarrollo residencial, preparación agrícola, limpieza de zanjas, nivelación láser o acarreo en Fort Pierce y Treasure Coast.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Access, debris haul-off, ditch depth, fill dirt, rock tonnage, and laser-grading tolerances are finalized after an on-site evaluation.',
        es: 'Cifras preliminares de referencia. El acceso, retiro de escombros, profundidad de zanjas, relleno y tolerancias láser se confirman tras la evaluación en sitio.',
      },
      lockFormTitle: {
        en: 'Lock In Your On-Site Evaluation',
        es: 'Solicita Tu Evaluación en Sitio',
      },
      lockFormSubtitle: {
        en: 'Share this preliminary range with Gary White’s office on Orange Avenue to arrange a project walkthrough.',
        es: 'Envía este rango preliminar a la oficina de Gary White en Orange Avenue para coordinar una inspección.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Fri 8:00 AM – 5:00 PM · Fort Pierce Main Office',
        es: 'Lun – Vie 8:00 AM – 5:00 PM · Oficina en Fort Pierce',
      },
      title: {
        en: 'Schedule a Project Walkthrough',
        es: 'Agenda Una Inspección de Obra',
      },
      subtitle: {
        en: 'Choose a preferred weekday window for our crew to inspect acreage, drainage ditches, grove bedding, or homesite development goals.',
        es: 'Elige un horario hábil para que nuestro equipo evalúe tu terreno, zanjas de drenaje, preparación agrícola o desarrollo residencial.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Capabilities · Since 1988',
        es: '6 Especialidades · Desde 1988',
      },
      title: {
        en: 'Clearing, Excavation, Ag Work & Hauling',
        es: 'Limpieza, Excavación, Obra Agrícola y Acarreo',
      },
      subtitle: {
        en: 'Backed by heavy track-hoes, laser-grading rigs, pan equipment, dump trucks, and a full contingency of lowboy semi-trailers for prompt mobilization across South Central Florida.',
        es: 'Respaldados por excavadoras de oruga, nivelación láser, traíllas, volteos y una flota de plataformas lowboy para movilización rápida en toda la región.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Published Project Photos · Fort Pierce & Treasure Coast',
        es: 'Fotos Reales de Proyectos Publicados · Fort Pierce',
      },
      title: {
        en: 'See South Florida Land Clearing at Work',
        es: 'Nuestra Maquinaria y Obras en Campo',
      },
      subtitle: {
        en: 'Nine published aerial and field photographs directly from South Florida Land Clearing, Inc. — homesite developments, completed ranches, Indian River Dr. clearing, retention ponds, and long-stick ditch cleaning.',
        es: 'Nueve fotografías aéreas y de campo publicadas directamente por South Florida Land Clearing, Inc.: desarrollos residenciales, ranchos terminados, Indian River Dr., estanques y limpieza de zanjas.',
      },
    },
    reviews: {
      kicker: {
        en: 'Serving the Treasure Coast Since 1988 · Fort Pierce, FL',
        es: 'Sirviendo a la Treasure Coast Desde 1988 · Fort Pierce, FL',
      },
      title: {
        en: 'Trusted by Landowners, Growers & Builders',
        es: 'La Confianza de Propietarios, Agricultores y Constructores',
      },
      subtitle: {
        en: 'Decades of public, private, commercial, agricultural, and residential projects completed on schedule — every customer project is treated as if it were our own.',
        es: 'Décadas de proyectos públicos, privados, comerciales, agrícolas y residenciales entregados a tiempo, tratando cada obra como si fuera propia.',
      },
      leaveReviewNote: {
        en: 'Worked with Gary White & South Florida Land Clearing, Inc.? Share your feedback on Google or connect with us on Facebook.',
        es: '¿Trabajaste con Gary White y South Florida Land Clearing, Inc.? Déjanos tu reseña en Google o visítanos en Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Clearing, Ditch Work, Ag Prep & Hauling FAQ',
        es: 'Preguntas Sobre Desmonte, Zanjas y Preparación',
      },
      subtitle: {
        en: 'Direct answers on our Fort Pierce service area, long-stick and short-stick ditch cleaning, agricultural bedding, material hauling, and lowboy equipment mobilization.',
        es: 'Respuestas claras sobre nuestra zona en Fort Pierce, limpieza de zanjas, preparación de cultivos, acarreo de materiales y movilización de maquinaria.',
      },
    },
    footer: {
      tagline: {
        en: 'South Florida Land Clearing, Inc. — Locally owned and operated in Fort Pierce since 1988. Specializing in land clearing, excavation, homesite & ranch development, track-hoe ditch cleaning, grove prep, laser grading, hydroseeding, and hauling.',
        es: 'South Florida Land Clearing, Inc. — Empresa local en Fort Pierce desde 1988. Especialistas en limpieza de terrenos, excavación, desarrollo residencial y agrícola, zanjas, nivelación láser, hidrosiembra y acarreo.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Millie with South Florida Land Clearing, Inc. in Fort Pierce, FL. Ask me about land clearing, homesite development, long-stick ditch cleaning, grove prep, ballpark pricing, or scheduling a walkthrough with Gary White's team!",
      welcomeEs:
        '¡Hola! Soy Millie de South Florida Land Clearing, Inc. en Fort Pierce, FL. Pregúntame sobre limpieza de terrenos, desarrollos, limpieza de zanjas, preparación agrícola, precios o agenda una visita con el equipo de Gary White.',
      extraInstructions:
        'You are Millie, the friendly bilingual virtual assistant for South Florida Land Clearing, Inc. (https://www.southfloridalandclearing.com/) based at 15367 Orange Avenue, Fort Pierce, FL 34945 (St. Lucie County, Treasure Coast, South Central Florida). Established in 1988. Owner: Gary White (direct email: gary@southfloridalandclearing.com). Main Office Email: info@southfloridalandclearing.com. Phone: (772) 461-9966. Hours: Mon-Fri 8:00 AM - 5:00 PM (Sat-Sun Closed). Profiles: Google Business (https://share.google/fwe9Upx5fBkcc5NAX), Facebook (https://www.facebook.com/southfloridalandclearing), Official Website (https://www.southfloridalandclearing.com/). Sectors served: Public, Private, Commercial, Agricultural, and Residential across Fort Pierce, Port St. Lucie, Vero Beach, Stuart, Okeechobee, Sebastian, and the Treasure Coast. Core Services: Multi-Phase Land Clearing, Homesite & Ranch Development, Land Development, Track-Hoe Ditch Cleaning (Long-Stick & Short-Stick), V-Ditching & Berming, Retention Pond Clearing, Grove Preparation & Bedding, Vegetable Farm Site Work, Mowing & Disking, Laser Grading & Pan Work, Hydroseeding, Hauling Rock & Fill Dirt, and Lowboy Semi-Trailer Heavy Equipment Transport. Estimator ballpark figures: Minimum mobilization $1,200; 1/4 acre ~$1,200–$1,900, 1/2 acre ~$1,350–$2,550, 1 acre ~$1,750–$3,800, 2 acres ~$3,200–$6,900, 5+ acres get a 12% bulk discount ($1,500–$3,400/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'multi-phase-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Multi-Phase Land Clearing & Development',
      titleEs: 'Limpieza Multi-Fase y Desarrollo de Terrenos',
      summaryEn:
        'Full-scale clearing and earthwork for public, private, commercial, agricultural, and residential developments across the Treasure Coast—completed efficiently no matter how tough the terrain.',
      summaryEs:
        'Desmonte y movimiento de tierra a gran escala para proyectos públicos, privados, comerciales, agrícolas y residenciales en toda la Treasure Coast.',
      highlightsEn: [
        'Public, private, commercial & agricultural tracts',
        'Multi-phase clearing, root raking & stacking',
        'Timely completion backed by 38+ years in FL',
      ],
      highlightsEs: [
        'Terrenos públicos, privados, comerciales y agrícolas',
        'Desmonte multi-fase, rastrillado y apilado',
        'Ejecución puntual respaldada desde 1988',
      ],
    },
    {
      id: 'homesite-development',
      number: '02',
      icon: 'shovel',
      titleEn: 'Homesite & Ranch Development',
      titleEs: 'Desarrollo Residencial y de Ranchos',
      summaryEn:
        'Turnkey residential lots, custom ranch sites, barn pads, ponds, and access drives built from raw Florida acreage—treating every customer property as if it were our own.',
      summaryEs:
        'Preparación integral de lotes residenciales, ranchos, plataformas para establos, estanques y caminos de acceso tratando cada proyecto como propio.',
      highlightsEn: [
        'Homesite clearing, building pads & driveways',
        'Complete ranch estates & equestrian arenas',
        'Clean, build-ready final grades',
      ],
      highlightsEs: [
        'Limpieza de lotes, plataformas y accesos',
        'Ranchos completos y arenas ecuestres',
        'Nivelación final lista para construir',
      ],
    },
    {
      id: 'ditch-cleaning',
      number: '03',
      icon: 'layers',
      titleEn: 'Track-Hoe Ditch Cleaning & Ponds',
      titleEs: 'Limpieza de Zanjas con Excavadora y Estanques',
      summaryEn:
        'Specialized long-stick and short-stick track-hoe ditch cleaning, V-ditching, canal restoration, and retention pond clearing to keep Treasure Coast properties draining properly.',
      summaryEs:
        'Limpieza especializada de zanjas con excavadora de brazo largo y corto, zanjado en V, rehabilitación de canales y limpieza de estanques de retención.',
      highlightsEn: [
        'Long-stick & short-stick track-hoe fleets',
        'V-ditching & agricultural canal restoration',
        'Retention pond clearing & bank shaping',
      ],
      highlightsEs: [
        'Excavadoras de brazo largo y corto',
        'Zanjado en V y limpieza de canales agrícolas',
        'Estanques de retención y perfilado de taludes',
      ],
    },
    {
      id: 'agricultural-grove',
      number: '04',
      icon: 'wheat',
      titleEn: 'Grove Prep, Bedding & Vegetable Farms',
      titleEs: 'Preparación de Huertos, Camas y Fincas Agrícolas',
      summaryEn:
        'Active agricultural specialists experienced in citrus grove preparation and bedding, vegetable farm layouts, heavy mowing, disking, and drainage infrastructure.',
      summaryEs:
        'Especialistas activos en el sector agrícola: preparación de huertos cítricos, formación de camas, fincas de hortalizas, corte pesado y rastra.',
      highlightsEn: [
        'Citrus grove preparation & row bedding',
        'Vegetable farm earthwork & ditching',
        'Heavy mowing & disking services',
      ],
      highlightsEs: [
        'Preparación y camellones para huertos cítricos',
        'Obra de tierra y drenaje para hortalizas',
        'Servicios de chapeo pesado y rastra',
      ],
    },
    {
      id: 'laser-grading',
      number: '05',
      icon: 'disc',
      titleEn: 'Laser Grading, Berming & Pan Work',
      titleEs: 'Nivelación Láser, Bermas y Trabajo con Traílla',
      summaryEn:
        'Precision laser-controlled grading, pan work earthmoving, and engineered berming built to deliver accurate drainage elevations across wide-open South Central Florida tracts.',
      summaryEs:
        'Nivelación de precisión guiada por láser, movimiento con traílla (pan work) y construcción de bermas para drenaje exacto en extensiones amplias.',
      highlightsEn: [
        'Precision laser-guided elevation control',
        'High-capacity pan work earthmoving',
        'Perimeter berming & storm runoff shaping',
      ],
      highlightsEs: [
        'Control exacto de pendientes mediante láser',
        'Movimiento de tierra de alta capacidad',
        'Construcción de bermas y control pluvial',
      ],
    },
    {
      id: 'hauling-hydroseeding',
      number: '06',
      icon: 'wrench',
      titleEn: 'Material Hauling, Lowboys & Hydroseeding',
      titleEs: 'Acarreo de Materiales, Lowboys e Hidrosiembra',
      summaryEn:
        'Bulk hauling of rock and fill dirt, full erosion-control hydroseeding, and a large support contingency of lowboy semi-trailers for transporting heavy equipment to and from your job site.',
      summaryEs:
        'Acarreo a granel de piedra y tierra de relleno, hidrosiembra para control de erosión y una amplia flota de plataformas lowboy para transportar maquinaria pesada.',
      highlightsEn: [
        'Rock & fill dirt bulk hauling delivery',
        'Lowboy semi-trailer heavy equipment transport',
        'Hydroseeding & final turf stabilization',
      ],
      highlightsEs: [
        'Acarreo y entrega de piedra y relleno',
        'Flota propia de lowboys para maquinaria pesada',
        'Hidrosiembra y estabilización final del suelo',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'sflc-work-01',
      url: '/assets/sflc/work-01.jpg',
      titleEn: 'Multi-Phase Land Clearing & Grading',
      titleEs: 'Limpieza Multi-Fase y Nivelación',
      locationEn: 'Treasure Coast, FL · Commercial Site',
      locationEs: 'Treasure Coast, FL · Obra Comercial',
      captionEn:
        'Expansive cleared tract with wheel loader staging organic piles across freshly graded South Central Florida acreage.',
      captionEs:
        'Amplio terreno desmontado con cargador frontal apilando material en obra recién nivelada en el Centro-Sur de Florida.',
    },
    {
      id: 'sflc-work-02',
      url: '/assets/sflc/work-02.jpg',
      titleEn: 'Ranch Estate, Ponds & Citrus Groves',
      titleEs: 'Rancho, Estanques y Huertos Cítricos',
      locationEn: 'Fort Pierce Area · Agricultural & Residential',
      locationEs: 'Área de Fort Pierce · Agrícola y Residencial',
      captionEn:
        'Aerial view highlighting dual retention ponds, shaped drainage banks, prepared citrus grove rows, arena, and ranch homesite access.',
      captionEs:
        'Vista aérea mostrando dos estanques de retención, taludes perfilados, hileras agrícolas, arena ecuestre y acceso residencial.',
    },
    {
      id: 'sflc-work-03',
      url: '/assets/sflc/work-03.jpg',
      titleEn: 'Retention Pond Excavation & Fill Staging',
      titleEs: 'Excavación de Estanque y Acopio de Relleno',
      locationEn: 'St. Lucie County · Earthwork',
      locationEs: 'Condado de St. Lucie · Terracería',
      captionEn:
        'Heavy fleet cutting a fresh retention pond while articulated dump trucks and loaders stockpile clean fill dirt and sand.',
      captionEs:
        'Flota pesada excavando estanque de retención mientras camiones articulados y cargadores apilan tierra de relleno y arena.',
    },
    {
      id: 'sflc-work-04',
      url: '/assets/sflc/work-04.jpg',
      titleEn: 'Large-Scale Site Prep & Laser Grading',
      titleEs: 'Preparación a Gran Escala y Nivelación Láser',
      locationEn: 'South Central FL · Land Development',
      locationEs: 'Centro-Sur de FL · Desarrollo de Terreno',
      captionEn:
        'Wide-footprint pan work and laser-graded development site alongside an engineered stormwater retention basin.',
      captionEs:
        'Trabajo extensivo de traílla y nivelación láser en desarrollo de gran escala junto a laguna de control pluvial.',
    },
    {
      id: 'sflc-work-05',
      url: '/assets/sflc/work-05.jpg',
      titleEn: 'Heavy Brush Clearing & Grinding Crew',
      titleEs: 'Desmonte Pesado y Trituración en Sitio',
      locationEn: 'Fort Pierce, FL · Multi-Phase Clearing',
      locationEs: 'Fort Pierce, FL · Desmonte Multi-Fase',
      captionEn:
        'Excavator, horizontal grinder, loader, and dump truck working simultaneously to clear dense Florida scrub and palm hammocks.',
      captionEs:
        'Excavadora, trituradora horizontal, cargador y volteo trabajando simultáneamente en desmonte de vegetación densa de Florida.',
    },
    {
      id: 'sflc-work-06',
      url: '/assets/sflc/work-06.jpg',
      titleEn: 'Home Site Development',
      titleEs: 'Desarrollo de Lote Residencial',
      locationEn: 'Fort Pierce, FL · SFLC Project',
      locationEs: 'Fort Pierce, FL · Proyecto SFLC',
      captionEn:
        'Excavated pond basin, articulated haul truck, and site-grading equipment preparing a clean custom homesite.',
      captionEs:
        'Estanque recién excavado, camión articulado y equipo de nivelación preparando un lote residencial a medida.',
    },
    {
      id: 'sflc-work-07',
      url: '/assets/sflc/work-07.jpg',
      titleEn: 'Completed Ranch / Homesite',
      titleEs: 'Rancho y Residencia Terminados',
      locationEn: 'Treasure Coast, FL · White Lightning Ranch',
      locationEs: 'Treasure Coast, FL · White Lightning Ranch',
      captionEn:
        'Finished green ranch lawn, crisp crushed-rock drive, perimeter fencing, and preserved native oaks and palms.',
      captionEs:
        'Pradera verde terminada, camino de grava compacto, cercado perimetral y robles y palmas nativas preservadas.',
    },
    {
      id: 'sflc-work-08',
      url: '/assets/sflc/work-08.jpg',
      titleEn: 'Indian River Dr. Land Development',
      titleEs: 'Desarrollo en Indian River Drive',
      locationEn: 'Indian River Dr. · Fort Pierce, FL',
      locationEs: 'Indian River Dr. · Fort Pierce, FL',
      captionEn:
        'Cleared residential development parcel with loader backhoe shaping fill dirt piles beneath coastal Florida palms.',
      captionEs:
        'Parcela residencial despejada con retroexcavadora moldeando pilas de relleno entre palmas nativas de la costa.',
    },
    {
      id: 'sflc-work-09',
      url: '/assets/sflc/work-09.jpg',
      titleEn: 'Long Stick Ditch Cleaning',
      titleEs: 'Limpieza de Zanja con Brazo Largo',
      locationEn: 'Treasure Coast, FL · Drainage Maintenance',
      locationEs: 'Treasure Coast, FL · Drenaje',
      captionEn:
        'Aerial view of yellow track-hoe restoring flow and clean banks along a wooded residential and pastureland drainage ditch.',
      captionEs:
        'Vista aérea de excavadora restaurando flujo y taludes limpios en canal de drenaje junto a pastizales y residencia.',
    },
  ],
  reviews: [
    {
      id: 'rev-google-01',
      author: 'Thomas Minks',
      location: 'Google Review · Fort Pierce, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        "My wife and I couldn't be more pleased with the prompt and professional service of the whole team at South Florida Land Clearing. We were under a time sensitive permit issue for our construction project to build our new home and Gary along with Lisa were on top of every detail with prompt service and in communication with us the whole project.",
      textEs:
        'Mi esposa y yo no podríamos estar más satisfechos con el servicio rápido y profesional de todo el equipo de South Florida Land Clearing. Teníamos un permiso urgente para la construcción de nuestra nueva casa y Gary junto con Lisa estuvieron pendientes de cada detalle, con comunicación constante durante todo el proyecto.',
    },
    {
      id: 'rev-google-02',
      author: 'Chely Rajoy Tarpin',
      location: 'Local Guide · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Great family business. Fair pricing, dependable service and they come thru with what they say. I highly recommend South Florida Land Clearing.',
      textEs:
        'Excelente negocio familiar. Precios justos, servicio confiable y cumplen con lo que prometen. Recomiendo ampliamente a South Florida Land Clearing.',
    },
    {
      id: 'rev-google-03',
      author: 'Darrell Peterson',
      location: 'Local Guide · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: 'You guys are one of the best site work companies in South Florida.',
      textEs:
        'Ustedes son una de las mejores compañías de movimiento de tierra y preparación de terrenos en el sur de Florida.',
    },
    {
      id: 'rev-google-04',
      author: 'Brian Hazelip',
      location: 'Local Guide · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: 'Fair price on asphalt millings delivered.',
      textEs: 'Precio justo por entrega de fresado de asfalto.',
    },
    {
      id: 'rev-google-05',
      author: 'Google Reviewer',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: 'Awesome staff, great people.',
      textEs: 'Personal increíble, gente excelente.',
    },
    {
      id: 'rev-google-06',
      author: 'Google Reviewer',
      location: 'Verified Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn: 'Great place to work and visit.',
      textEs: 'Excelente lugar para trabajar y visitar.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What areas does South Florida Land Clearing, Inc. serve?',
      questionEs: '¿Qué zonas atiende South Florida Land Clearing, Inc.?',
      answerEn:
        'From our main office at 15367 Orange Avenue in Fort Pierce, FL 34945, we serve St. Lucie, Martin, Indian River, Okeechobee, and surrounding Treasure Coast and South Central Florida counties — handling public, private, commercial, agricultural, and residential projects.',
      answerEs:
        'Desde nuestra oficina en 15367 Orange Avenue, Fort Pierce, FL 34945, atendemos los condados de St. Lucie, Martin, Indian River, Okeechobee y la región de Treasure Coast y Centro-Sur de Florida en obras públicas, privadas, comerciales, agrícolas y residenciales.',
    },
    {
      id: 'faq-history',
      questionEn: 'How long have you been in business?',
      questionEs: '¿Cuánta experiencia tiene la empresa?',
      answerEn:
        'South Florida Land Clearing, Inc. was established in 1988 and is locally owned and operated by Gary White. For over 38 years we have completed jobs on schedule across the Treasure Coast while treating every customer project like our own.',
      answerEs:
        'South Florida Land Clearing, Inc. fue fundada en 1988 y es operada localmente por su propietario Gary White. Durante más de 38 años hemos entregado proyectos puntualmente en la Treasure Coast.',
    },
    {
      id: 'faq-ditch-cleaning',
      questionEn: 'What is the difference between long-stick and short-stick ditch cleaning?',
      questionEs: '¿Cuál es la diferencia entre limpieza de zanjas de brazo largo y corto?',
      answerEn:
        'Short-stick track-hoes provide high breakout power for tight residential ditches and heavy root removal, while long-stick excavators reach deep across wide agricultural canals, drainage swales, and retention ponds without disturbing embankments.',
      answerEs:
        'Las excavadoras de brazo corto ofrecen gran fuerza para zanjas estrechas y extracción de raíces pesadas; las de brazo largo alcanzan canales agrícolas anchos y estanques profundos sin dañar los taludes.',
    },
    {
      id: 'faq-agricultural',
      questionEn: 'Do you handle citrus grove preparation, bedding, and vegetable farms?',
      questionEs: '¿Realizan preparación de huertos cítricos, camas y fincas de vegetales?',
      answerEn:
        'Yes. We actively support South Central Florida growers with grove preparation and bedding, vegetable farm earthwork, heavy mowing and disking, V-ditching, berming, laser grading, and pan work.',
      answerEs:
        'Sí. Apoyamos activamente a productores agrícolas con preparación y camellones para huertos cítricos, obras para hortalizas, chapeo pesado, rastra, zanjado en V, bermas, nivelación láser y traílla.',
    },
    {
      id: 'faq-hauling',
      questionEn: 'Can you haul rock, fill dirt, and mobilize heavy equipment?',
      questionEs: '¿Ofrecen acarreo de piedra, tierra de relleno y transporte de maquinaria?',
      answerEn:
        'Yes. We haul materials such as rock and fill dirt and maintain a large support contingency of lowboy semi-trailers for moving heavy construction equipment efficiently to and from job sites.',
      answerEs:
        'Sí. Realizamos acarreo de piedra y tierra de relleno y contamos con una amplia flota de plataformas lowboy para movilizar maquinaria pesada hacia y desde cada obra.',
    },
    {
      id: 'faq-quote',
      questionEn: 'How do I request a quote or contact Gary White directly?',
      questionEs: '¿Cómo solicito una cotización o contacto directamente a Gary White?',
      answerEn:
        'Call our main office at (772) 461-9966 (Monday – Friday, 8:00 AM – 5:00 PM), email info@southfloridalandclearing.com or gary@southfloridalandclearing.com directly, or book a weekday walkthrough using the calendar on this page.',
      answerEs:
        'Llama a nuestra oficina al (772) 461-9966 (lunes a viernes, 8:00 AM – 5:00 PM), escribe a info@southfloridalandclearing.com o gary@southfloridalandclearing.com, o agenda una visita en el calendario de esta página.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1200;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
