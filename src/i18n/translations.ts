import type {
  CatalogPillar,
  CatalogSubcategory,
  Locale,
  LocalizedText,
} from '../types';

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const UI_COPY = {
  langSwitcherAria: {
    pt: 'Selecionar idioma',
    en: 'Select language',
  },
  modal: {
    scrollMoreAria: {
      pt: 'Rolar para ver mais conteúdo',
      en: 'Scroll down to see more content',
    },
  },
  hero: {
    reserveCta: {
      pt: 'Reservar mesa',
      en: 'Request a table',
    },
    exploreCatalog: {
      pt: 'Explorar vitrine',
      en: 'Explore showcase',
    },
    openMapsAria: {
      pt: 'Abrir localização do Mozza Sushi no Google Maps',
      en: 'Open Mozza Sushi location on Google Maps',
    },
    dualityBadge: {
      pt: 'Culinária Japonesa & Mixologia Autoral',
      en: 'Japanese Cuisine & Signature Mixology',
    },
  },
  about: {
    craftLabel: {
      pt: 'Os Fundadores',
      en: 'The Founders',
    },
  },
  catalog: {
    eyebrow: {
      pt: 'Vitrine Gastronômica',
      en: 'Gastronomic Showcase',
    },
    title: {
      pt: 'Cozinha & Bar em Equilíbrio',
      en: 'Kitchen & Bar in Balance',
    },
    subtitle: {
      pt: 'Uma curadoria enxuta de pratos autorais e coquetéis criados para dialogar entre si. Toque em qualquer criação para descobrir a história e a harmonização.',
      en: 'A curated selection of signature dishes and craft cocktails designed to converse with one another. Tap any creation to explore its story and pairing.',
    },
    primaryTabs: {
      all: {
        pt: 'Destaques',
        en: 'Highlights',
      },
      gastronomy: {
        pt: 'Gastronomia',
        en: 'Gastronomy',
      },
      mixology: {
        pt: 'Coquetelaria',
        en: 'Mixology',
      },
    },
    subAll: {
      pt: 'Todos',
      en: 'All',
    },
    subcategories: {
      entradas: { pt: 'Entradas', en: 'Starters' },
      combinados: { pt: 'Combinados', en: 'Omakase & Platters' },
      autorais: { pt: 'Autorais', en: 'Signatures' },
      classicos: { pt: 'Clássicos', en: 'Classics' },
      'sem-alcool': { pt: 'Sem Álcool', en: 'Zero-Proof' },
    } satisfies Record<CatalogSubcategory, LocalizedText>,
    pillars: {
      gastronomy: { pt: 'Gastronomia', en: 'Gastronomy' },
      mixology: { pt: 'Coquetelaria', en: 'Mixology' },
    } satisfies Record<CatalogPillar, LocalizedText>,
    viewDetails: {
      pt: 'Ver detalhes',
      en: 'View details',
    },
    emptyState: {
      pt: 'Nenhuma criação encontrada nesta seleção.',
      en: 'No creations found in this selection.',
    },
  },
  itemModal: {
    closeAria: {
      pt: 'Fechar detalhes',
      en: 'Close details',
    },
    sensoryTitle: {
      pt: 'Notas Sensoriais',
      en: 'Sensory Profile',
    },
    pairingDishTitle: {
      pt: 'Harmonização Sugerida (Bar)',
      en: 'Suggested Cocktail Pairing',
    },
    pairingDrinkTitle: {
      pt: 'Harmoniza Perfeitamente Com',
      en: 'Pairs Effortlessly With',
    },
    openPairingCta: {
      pt: 'Explorar harmonização',
      en: 'Explore pairing',
    },
    backToPrevious: {
      pt: 'Voltar para',
      en: 'Back to',
    },
  },
  preFooter: {
    eyebrow: {
      pt: 'Experiência Noturna',
      en: 'Evening Experience',
    },
    title: {
      pt: 'Reserve seu momento no balcão ou no salão',
      en: 'Reserve your evening at the counter or table',
    },
    description: {
      pt: 'Atendimento intimista de quinta a domingo em Atalaia Nova. Envie sua solicitação pelo WhatsApp e nossa equipe confirmará a disponibilidade.',
      en: 'Intimate service from Thursday to Sunday in Atalaia Nova. Send your request via WhatsApp and our team will confirm availability.',
    },
    cta: {
      pt: 'Solicitar reserva',
      en: 'Request reservation',
    },
  },
  reservationModal: {
    eyebrow: {
      pt: 'Solicitação de Reserva',
      en: 'Reservation Request',
    },
    title: {
      pt: 'Reserve sua Mesa',
      en: 'Reserve Your Table',
    },
    closeAria: {
      pt: 'Fechar formulário de reserva',
      en: 'Close reservation form',
    },
    confirmationNotice: {
      pt: 'Ao enviar, você será redirecionado ao WhatsApp do Mozza Sushi. Sua reserva é uma solicitação sujeita à confirmação da casa.',
      en: 'Upon sending, you will be redirected to Mozza Sushi on WhatsApp (message sent in Portuguese for our host team). All reservations are subject to confirmation.',
    },
    fields: {
      name: {
        label: { pt: 'Nome completo', en: 'Full name' },
        placeholder: { pt: 'Como devemos chamá-lo(a)?', en: 'Your full name' },
        error: {
          pt: 'Informe seu nome completo (mínimo de 2 caracteres).',
          en: 'Please enter your name (at least 2 characters).',
        },
      },
      date: {
        label: { pt: 'Data desejada', en: 'Preferred date' },
        hint: {
          pt: 'Funcionamento de quinta a domingo.',
          en: 'Open Thursday through Sunday.',
        },
        errorRequired: {
          pt: 'Escolha uma data para sua reserva.',
          en: 'Please choose a date for your reservation.',
        },
        errorPast: {
          pt: 'Selecione hoje ou uma data futura.',
          en: 'Please select today or a future date.',
        },
        errorClosed: {
          pt: 'A casa não funciona neste dia. Escolha de quinta a domingo.',
          en: 'We are closed on this day. Please choose Thursday through Sunday.',
        },
      },
      slot: {
        label: { pt: 'Horário (turno de 50 min)', en: 'Time slot (50-min seating)' },
        error: {
          pt: 'Selecione um dos horários disponíveis.',
          en: 'Please select an available time slot.',
        },
      },
      guests: {
        label: { pt: 'Quantidade de pessoas', en: 'Number of guests' },
        decreaseAria: { pt: 'Diminuir pessoas', en: 'Decrease guests' },
        increaseAria: { pt: 'Aumentar pessoas', en: 'Increase guests' },
        error: {
          pt: 'Informe ao menos 1 pessoa.',
          en: 'Please enter at least 1 guest.',
        },
        largeGroupNotice: {
          pt: 'Para grupos acima de 8 pessoas, nossa equipe fará uma consulta especial de disponibilidade pelo WhatsApp.',
          en: 'For parties larger than 8 guests, our team will confirm special seating availability via WhatsApp.',
        },
      },
      notes: {
        label: { pt: 'Observações (opcional)', en: 'Notes (optional)' },
        placeholder: {
          pt: 'Ex: restrições alimentares, alergias, comemoração especial...',
          en: 'E.g. dietary restrictions, allergies, special celebration...',
        },
      },
    },
    submit: {
      pt: 'Enviar solicitação no WhatsApp',
      en: 'Send request via WhatsApp',
    },
  },
  footer: {
    locationTitle: {
      pt: 'Localização',
      en: 'Location',
    },
    hoursTitle: {
      pt: 'Funcionamento',
      en: 'Opening Hours',
    },
    contactTitle: {
      pt: 'Contato & Redes',
      en: 'Contact & Social',
    },
    openGoogleMaps: {
      pt: 'Google Maps',
      en: 'Google Maps',
    },
    openWaze: {
      pt: 'Abrir no Waze',
      en: 'Open in Waze',
    },
    instagramCta: {
      pt: 'Seguir @mozza.sushi',
      en: 'Follow @mozza.sushi',
    },
    whatsappCta: {
      pt: 'Dúvidas rápidas no WhatsApp',
      en: 'Quick questions on WhatsApp',
    },
    rights: {
      pt: 'Todos os direitos reservados.',
      en: 'All rights reserved.',
    },
  },
} as const;
