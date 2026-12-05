import type { SiteConfig } from '../types';

/**
 * Configuração centralizada do Mozza Sushi (v1).
 *
 * Para atualizar dados reais da marca (endereço exato, link do Google Maps,
 * horários, dias fechados, slots de reserva, nomes ou fotos), basta editar
 * este arquivo — toda a interface, validações e links se atualizam automaticamente.
 */
export const siteConfig: SiteConfig = {
  brandName: 'Mozza Sushi',
  heroEyebrow: {
    pt: 'Culinária Japonesa & Mixologia Autoral',
    en: 'Japanese Cuisine & Signature Mixology',
  },
  tagline: {
    pt: 'Precisão no corte. Intenção no copo.',
    en: 'Precision in the cut. Intention in the glass.',
  },
  heroSubtitle: {
    pt: 'Uma experiência noturna e intimista em Atalaia Nova, onde a gastronomia oriental contemporânea e a coquetelaria autoral dividem o mesmo protagonismo.',
    en: 'An intimate nocturnal destination in Atalaia Nova, where contemporary Japanese gastronomy and signature mixology share equal billing.',
  },
  heroImage: '/images/hero-mozza.jpg',
  heroImageAlt: {
    pt: 'Mesa noturna do Mozza Sushi com nigiris artesanais e drink autoral em cristal sobre pedra escura',
    en: 'Mozza Sushi nocturnal table with artisanal nigiri and a signature crystal-glass cocktail on dark stone',
  },
  location: {
    shortLabel: {
      pt: 'Atalaia Nova • Barra dos Coqueiros, SE',
      en: 'Atalaia Nova • Barra dos Coqueiros, SE',
    },
    // TODO: substituir pela rua e número oficiais quando confirmados
    fullAddress: 'R. Senador Pompeu, 331 - Atalaia Nova, Barra dos Coqueiros - SE',
    neighborhood: 'Atalaia Nova',
    cityState: 'Barra dos Coqueiros, SE',
    // TODO: substituir pelo link exato do pin oficial no Google Maps
    googleMapsUrl:
      'https://www.google.com/maps/place/R.+Senador+Pompeu,+331+-+Atalaia+Nova,+Barra+dos+Coqueiros+-+SE,+49140-000/@-10.9197191,-37.0684954,14z/data=!4m6!3m5!1s0x71ab40c6bebfc47:0xba57da00c265f48f!8m2!3d-10.9446565!4d-37.0335954!16s%2Fg%2F11v0_3l0c3?entry=tts&g_ep=EgoyMDI2MTIwMi4wIOC7DCoASAFQAw%3D%3D&skid=26e302a0-2ba5-4187-afcd-aeb66f3ba01b',
    wazeUrl:
      'https://ul.waze.com/ul?place=ChIJR_zrawy0GgcRj_RlwgDaV7o&ll=-10.94465650%2C-37.03359540&navigate=yes&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location',
  },
  hours: {
    display: {
      pt: 'Quinta a Domingo • 17h às 22h',
      en: 'Thursday to Sunday • 5 PM – 10 PM',
    },
    closedNote: {
      pt: 'Fechado às segundas, terças e quartas-feiras',
      en: 'Closed Monday through Wednesday',
    },
    // 0 = Domingo, 4 = Quinta, 5 = Sexta, 6 = Sábado
    openDays: [4, 5, 6, 0],
    // 1 = Segunda, 2 = Terça, 3 = Quarta
    closedDays: [1, 2, 3],
  },
  reservation: {
    whatsappNumber: '557991928390',
    whatsappDisplay: '+55 79 9192-8390',
    // Turnos pré-definidos de 50 min com 10 min de intervalo (17h–22h)
    slots: [
      { id: '17:00-17:50', label: '17:00 – 17:50' },
      { id: '18:00-18:50', label: '18:00 – 18:50' },
      { id: '19:00-19:50', label: '19:00 – 19:50' },
      { id: '20:00-20:50', label: '20:00 – 20:50' },
      { id: '21:00-21:50', label: '21:00 – 21:50' },
    ],
    minGuests: 1,
    largeGroupThreshold: 8,
  },
  social: {
    instagramHandle: '@mozza.sushi',
    instagramUrl: 'https://www.instagram.com/mozza.sushi/',
    quickQuestionMessagePt:
      'Olá! Gostaria de tirar uma dúvida rápida sobre o Mozza Sushi.',
  },
  about: {
    eyebrow: {
      pt: 'A Casa & Os Fundadores',
      en: 'The House & Founders',
    },
    title: {
      pt: 'Dois ofícios, uma mesma mesa',
      en: 'Two crafts, one shared table',
    },
    description: {
      pt: 'O Mozza Sushi nasceu do encontro entre o rigor técnico da cozinha japonesa e a expressividade da coquetelaria autoral. Cada prato e cada drink são pensados em conjunto — do frescor do peixe ao aroma defumado no gelo cristalino.',
      en: 'Mozza Sushi was born from the union of Japanese culinary discipline and expressive craft mixology. Every dish and every cocktail is conceived together — from the freshness of the cut to the aromatic warmth over crystal ice.',
    },
  },
  founders: [
    {
      id: 'igor',
      // TODO: adicionar sobrenome completo quando disponível
      name: 'Igor',
      role: {
        pt: 'Sushiman & Co-fundador',
        en: 'Head Sushiman & Co-founder',
      },
      pillar: 'gastronomy',
      pillarLabel: {
        pt: 'Culinária Japonesa',
        en: 'Japanese Cuisine',
      },
      bio: {
        pt: 'À frente do balcão de sushi, Igor conduz a seleção diária de pescados, o ponto preciso do shari e combinações autorais que respeitam a essência minimalista da cozinha japonesa.',
        en: 'Leading the sushi counter, Igor oversees daily fish selection, precise shari seasoning, and signature creations rooted in Japanese minimalist technique.',
      },
      quote: {
        pt: '“Quando o ingrediente é respeitado, o silêncio do prato fala por si.”',
        en: '“When the ingredient is respected, the quiet precision of the dish speaks for itself.”',
      },
      image: '/images/founder-igor.jpg',
      imageAlt: {
        pt: 'Retrato editorial de Igor, sushiman do Mozza Sushi, preparando nigiri no balcão escuro',
        en: 'Editorial portrait of Igor, Mozza Sushi head sushiman, crafting nigiri at the dark counter',
      },
    },
    {
      id: 'paulo-victor',
      name: 'Paulo Victor Melo Bomfim',
      role: {
        pt: 'Mixologista & Co-fundador',
        en: 'Head Mixologist & Co-founder',
      },
      pillar: 'mixology',
      pillarLabel: {
        pt: 'Mixologia Autoral',
        en: 'Signature Mixology',
      },
      bio: {
        pt: 'No comando do bar, Paulo Victor assina uma carta que trata o coquetel como extensão do prato — explorando cítricos orientais, infusões botânicas, defumações sutis e gelo cristalino.',
        en: 'At the helm of the bar, Paulo Victor crafts a cocktail list conceived as an extension of the kitchen — exploring Eastern citrus, botanical infusions, subtle smoke, and crystal-clear ice.',
      },
      quote: {
        pt: '“Um bom drink não acompanha o jantar: ele completa a narrativa da noite.”',
        en: '“A great cocktail does not merely accompany dinner — it completes the evening’s story.”',
      },
      image: '/images/founder-paulo.jpg',
      imageAlt: {
        pt: 'Retrato editorial de Paulo Victor Melo Bomfim, mixologista do Mozza Sushi, servindo coquetel autoral no bar',
        en: 'Editorial portrait of Paulo Victor Melo Bomfim, Mozza Sushi head mixologist, pouring a signature cocktail',
      },
    },
  ],
};
