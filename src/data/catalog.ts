import type { CatalogItem } from '../types';

/**
 * Catálogo centralizado (curadoria enxuta v1 — sem preços).
 *
 * Mantém equilíbrio 50/50 entre Gastronomia e Coquetelaria,
 * com vínculos de harmonização cruzada (`pairedItemId`) validados por testes.
 */
export const catalogItems: CatalogItem[] = [
  // =========================================================================
  // GASTRONOMIA (5 criações: 2 Entradas, 2 Combinados, 1 Autoral)
  // =========================================================================
  {
    id: 'combinado-mozza',
    pillar: 'gastronomy',
    category: 'combinados',
    featured: true,
    name: {
      pt: 'Combinado Omakase Mozza',
      en: 'Mozza Omakase Selection',
    },
    shortTag: {
      pt: 'Assinatura',
      en: 'Signature',
    },
    summary: {
      pt: 'Seleção curada pelo sushiman com cortes nobres do dia, nigiris maçaricados e sashimis frescos.',
      en: 'Chef-curated selection featuring daily prime cuts, torched nigiri, and precision sashimi.',
    },
    description: {
      pt: 'A síntese da cozinha do Mozza Sushi. Reunimos os cortes mais frescos do dia — entre barriga de salmão, atum, peixe branco da estação e finalizações delicadas com flor de sal, ovas e wasabi fresco — em uma sequência pensada para compartilhar sem pressa.',
      en: 'The signature expression of the Mozza Sushi kitchen. Bringing together the day’s freshest cuts — salmon belly, tuna, seasonal white fish, and delicate finishes of sea salt, roe, and fresh wasabi — designed for unhurried sharing.',
    },
    image: '/images/dish-combinado-mozza.jpg',
    imageAlt: {
      pt: 'Combinado Omakase Mozza servido sobre pedra basalto preta com nigiris e sashimis',
      en: 'Mozza Omakase Selection served on matte black basalt stone with nigiri and sashimi',
    },
    pairedItemId: 'smoked-hinoki-sake',
    pairingNote: {
      pt: 'A elegância seca e levemente defumada do Smoked Hinoki Sake limpa o paladar entre cortes gordurosos e peixes brancos.',
      en: 'The dry, subtly smoky elegance of Smoked Hinoki Sake cleanses the palate between rich cuts and delicate white fish.',
    },
    attributes: [
      { pt: 'Peixes do dia', en: 'Daily catch' },
      { pt: 'Para compartilhar', en: 'For sharing' },
    ],
  },
  {
    id: 'nigiri-salmao-trufado',
    pillar: 'gastronomy',
    category: 'autorais',
    featured: true,
    name: {
      pt: 'Nigiri de Barriga Trufada',
      en: 'Truffled Salmon Belly Nigiri',
    },
    shortTag: {
      pt: 'Autoral',
      en: 'House Craft',
    },
    summary: {
      pt: 'Barriga de salmão selada no maçarico, pasta de trufa negra, fios crocantes de kataifi e cebolinha.',
      en: 'Torched salmon belly, black truffle paste, crisp golden kataifi threads, and micro chives.',
    },
    description: {
      pt: 'Contraste de temperatura e textura em uma única mordida: a untuosidade da barriga de salmão levemente caramelizada no maçarico encontra o perfume terroso da trufa negra e a crocância delicada da massa kataifi.',
      en: 'Temperature and texture in a single bite: lightly caramelized salmon belly meets the earthy aroma of black truffle and the delicate crunch of golden kataifi.',
    },
    image: '/images/dish-nigiri-trufado.jpg',
    imageAlt: {
      pt: 'Nigiris de barriga de salmão selados com pasta de trufa negra e fios de kataifi sobre pedra preta',
      en: 'Torched salmon belly nigiri topped with black truffle paste and crisp kataifi on black stone',
    },
    pairedItemId: 'yuzu-negroni',
    pairingNote: {
      pt: 'O amargor cítrico do Yuzu Negroni equilibra a untuosidade do salmão maçaricado e realça o aroma da trufa.',
      en: 'The citrus bitterness of the Yuzu Negroni cuts through the richness of torched salmon belly and lifts the truffle notes.',
    },
    attributes: [
      { pt: 'Maçaricado', en: 'Torched' },
      { pt: 'Trufado', en: 'Truffled' },
    ],
  },
  {
    id: 'carpaccio-salmao-ponzu',
    pillar: 'gastronomy',
    category: 'entradas',
    featured: true,
    name: {
      pt: 'Carpaccio de Salmão & Ponzu Trufado',
      en: 'Salmon Carpaccio & Truffle Ponzu',
    },
    shortTag: {
      pt: 'Entrada Fria',
      en: 'Cold Starter',
    },
    summary: {
      pt: 'Lâminas translúcidas de salmão fresco banhadas em molho ponzu artesanal, gergelim negro e raspas cítricas.',
      en: 'Paper-thin fresh salmon bathed in house-crafted truffle ponzu, black sesame, and citrus zest.',
    },
    description: {
      pt: 'Uma abertura leve e vibrante. O corte ultrafino destaca a maciez do salmão, enquanto o ponzu cítrico com toque de azeite trufado e brotos frescos prepara o paladar para a jornada da noite.',
      en: 'A luminous, refreshing opening. Ultra-thin slices highlight the silky salmon while house citrus ponzu, subtle truffle aroma, and microgreens awaken the palate.',
    },
    image: '/images/dish-carpaccio-salmao.jpg',
    imageAlt: {
      pt: 'Carpaccio de salmão com molho ponzu escuro, microverdes e gergelim negro em prato cerâmico preto',
      en: 'Salmon carpaccio with dark truffle ponzu, microgreens, and black sesame on matte black ceramic',
    },
    pairedItemId: 'yuzu-shiso-tonic',
    pairingNote: {
      pt: 'A efervescência botânica do Yuzu & Shiso Tonic amplifica o frescor cítrico do ponzu sem sobrepor a delicadeza do peixe.',
      en: 'The botanical effervescence of the Yuzu & Shiso Tonic amplifies the citrus ponzu without overpowering the delicate fish.',
    },
    attributes: [
      { pt: 'Fresco', en: 'Fresh' },
      { pt: 'Sem glúten (opcional)', en: 'Gluten-free option' },
    ],
  },
  {
    id: 'gyoza-wagyu',
    pillar: 'gastronomy',
    category: 'entradas',
    featured: false,
    name: {
      pt: 'Gyoza Artesanal de Wagyu',
      en: 'Artisanal Wagyu Gyoza',
    },
    shortTag: {
      pt: 'Entrada Quente',
      en: 'Warm Starter',
    },
    summary: {
      pt: 'Massa fina selada com renda dourada crocante (hanetsuki), recheio suculento e tare de shoyu envelhecido.',
      en: 'Thin handmade wrappers seared with a golden lacy crisp (hanetsuki) and aged soy tare.',
    },
    description: {
      pt: 'Feitos artesanalmente em pequenos lotes, nossos gyozas combinam base rendada super crocante com recheio aromático de carne bovina selecionada, gengibre fresco e toque de óleo de gergelim tostado.',
      en: 'Hand-folded in small batches, our gyozas pair a crisp lacy hanetsuki crust with a savory filling accented by fresh ginger and toasted sesame oil.',
    },
    image: '/images/dish-gyoza-wagyu.jpg',
    imageAlt: {
      pt: 'Quatro gyozas artesanais dourados com cebolinha e molho tare escuro em cerâmica fosca',
      en: 'Four golden pan-seared artisanal gyozas with chives and aged soy glaze on matte stoneware',
    },
    pairedItemId: 'matcha-whisky-highball',
    pairingNote: {
      pt: 'As borbulhas finas e o frescor herbáceo do Matcha Whisky Highball contrastam perfeitamente com a crocância quente do gyoza.',
      en: 'Fine carbonation and the herbal lift of the Matcha Whisky Highball cut cleanly through the warm, crisp gyoza.',
    },
    attributes: [{ pt: 'Quente', en: 'Served warm' }],
  },
  {
    id: 'selecao-sashimi',
    pillar: 'gastronomy',
    category: 'combinados',
    featured: false,
    name: {
      pt: 'Seleção de Sashimis Nobres',
      en: 'Prime Sashimi Selection',
    },
    shortTag: {
      pt: 'Cortes Puros',
      en: 'Pure Cuts',
    },
    summary: {
      pt: 'Cortes precisos de atum, salmão e peixe branco servidos sobre gelo moído com folha de shisô.',
      en: 'Precision-cut tuna, salmon, and seasonal white fish served over crushed ice with fresh shiso.',
    },
    description: {
      pt: 'Minimalismo em estado puro. Sem excessos, cada lâmina é cortada na espessura ideal para revelar textura, temperatura e doçura natural dos pescados selecionados no dia.',
      en: 'Minimalism in its purest form. Free of excess, each slice is cut to the exact thickness that reveals the natural texture, temperature, and sweetness of the day’s fish.',
    },
    image: '/images/dish-combinado-sashimi.jpg',
    imageAlt: {
      pt: 'Seleção de sashimis de atum, salmão e peixe branco sobre gelo moído em tigela cerâmica escura',
      en: 'Selection of tuna, salmon, and white fish sashimi over crushed ice in a dark ceramic bowl',
    },
    pairedItemId: 'smoked-hinoki-sake',
    pairingNote: {
      pt: 'Umami limpo e aroma amadeirado sutil elevam a pureza dos cortes crus sem mascarar suas nuances.',
      en: 'Clean umami and delicate cedar notes elevate raw cuts without masking their subtle flavors.',
    },
    attributes: [
      { pt: 'Cru', en: 'Raw' },
      { pt: 'Sem glúten', en: 'Gluten-free' },
    ],
  },

  // =========================================================================
  // COQUETELARIA (4 criações: 2 Autorais, 1 Clássico, 1 Sem Álcool)
  // =========================================================================
  {
    id: 'yuzu-negroni',
    pillar: 'mixology',
    category: 'autorais',
    featured: true,
    name: {
      pt: 'Yuzu Negroni',
      en: 'Yuzu Negroni',
    },
    shortTag: {
      pt: 'Assinatura',
      en: 'Signature',
    },
    summary: {
      pt: 'Releitura oriental do clássico com gin botânico, bitter italiano, vermute tinto e infusão de yuzu.',
      en: 'An Eastern take on the classic with botanical gin, Italian bitter, sweet vermouth, and yuzu infusion.',
    },
    description: {
      pt: 'Servido sobre um bloco de gelo cristalino lapidado à mão, o Yuzu Negroni traz o brilho aromático do cítrico japonês para suavizar o amargor estruturado do bitter, resultando em um coquetel profundo, seco e memorável.',
      en: 'Served over a hand-carved crystal ice block, our Yuzu Negroni introduces bright Japanese citrus to balance structured Italian bitterness — deep, dry, and lingering.',
    },
    image: '/images/drink-yuzu-negroni.jpg',
    imageAlt: {
      pt: 'Coquetel Yuzu Negroni âmbar-rubi sobre bloco de gelo cristalino com rodela de yuzu desidratada',
      en: 'Amber-ruby Yuzu Negroni over a crystal-clear ice block garnished with dehydrated yuzu',
    },
    pairedItemId: 'nigiri-salmao-trufado',
    pairingNote: {
      pt: 'Ideal com cortes maçaricados e notas trufadas, equilibrando intensidade e frescor cítrico.',
      en: 'Ideal alongside torched cuts and truffle notes, balancing richness with bright citrus bitterness.',
    },
    sensoryNotes: [
      { pt: 'Cítrico', en: 'Citrusy' },
      { pt: 'Amargo equilibrado', en: 'Balanced bitter' },
      { pt: 'Seco', en: 'Dry' },
    ],
  },
  {
    id: 'smoked-hinoki-sake',
    pillar: 'mixology',
    category: 'autorais',
    featured: true,
    name: {
      pt: 'Smoked Hinoki Sake',
      en: 'Smoked Hinoki Sake',
    },
    shortTag: {
      pt: 'Defumado',
      en: 'Smoked',
    },
    summary: {
      pt: 'Saquê junmai de alta pureza, destilado botânico, toque de jerez seco e defumação aromática sutil.',
      en: 'Pure junmai sake, botanical spirit, a whisper of dry sherry, and delicate aromatic smoke.',
    },
    description: {
      pt: 'Inspirado nos bares silenciosos de Tóquio, este coquetel autoral de Paulo Victor combina a sedosidade do saquê junmai com notas secas e um véu delicado de fumaça aromática que desperta o olfato antes do primeiro gole.',
      en: 'Inspired by Tokyo’s quiet listening bars, this signature creation by Paulo Victor marries silky junmai sake with dry sherry complexity and a delicate veil of aromatic smoke.',
    },
    image: '/images/drink-smoked-sake.jpg',
    imageAlt: {
      pt: 'Coquetel Smoked Hinoki Sake âmbar claro em taça coupe minimalista com leve fio de fumaça aromática',
      en: 'Pale amber Smoked Hinoki Sake in a minimalist coupe glass with a delicate wisp of smoke',
    },
    pairedItemId: 'combinado-mozza',
    pairingNote: {
      pt: 'Criado para acompanhar toda a progressão do Combinado Omakase, dos peixes brancos aos cortes mais untuosos.',
      en: 'Crafted to follow the full progression of the Omakase Selection, from white fish to richer cuts.',
    },
    sensoryNotes: [
      { pt: 'Defumado sutil', en: 'Subtle smoke' },
      { pt: 'Seco', en: 'Dry' },
      { pt: 'Umami', en: 'Umami' },
    ],
  },
  {
    id: 'matcha-whisky-highball',
    pillar: 'mixology',
    category: 'classicos',
    featured: true,
    name: {
      pt: 'Matcha Whisky Highball',
      en: 'Matcha Whisky Highball',
    },
    shortTag: {
      pt: 'Clássico Japonês',
      en: 'Japanese Classic',
    },
    summary: {
      pt: 'Whisky japonês, chá verde matcha cerimonial clarificado e água com gás ultra-carbonatada sobre lança de gelo.',
      en: 'Japanese whisky, clarified ceremonial matcha, and crisp sparkling water over a crystal ice spear.',
    },
    description: {
      pt: 'Uma homenagem à tradição do highball japonês elevada com precisão técnica: gelo cristalino em lança, diluição controlada e o frescor herbáceo do matcha equilibrando as notas amadeiradas do whisky.',
      en: 'A tribute to the Japanese highball ritual executed with technical poise: a hand-cut ice spear, controlled dilution, and ceremonial matcha lifting the whisky’s gentle oak warmth.',
    },
    image: '/images/drink-matcha-highball.jpg',
    imageAlt: {
      pt: 'Matcha Whisky Highball em copo alto de cristal com lança de gelo translúcida e folha de bambu',
      en: 'Matcha Whisky Highball in a tall cut-crystal glass with a clear ice spear and bamboo garnish',
    },
    pairedItemId: 'gyoza-wagyu',
    pairingNote: {
      pt: 'A alta carbonatação e o final limpo fazem par perfeito com entradas quentes e crocantes.',
      en: 'Crisp carbonation and a clean herbal finish pair effortlessly with warm, crispy starters.',
    },
    sensoryNotes: [
      { pt: 'Refrescante', en: 'Refreshing' },
      { pt: 'Herbáceo', en: 'Herbal' },
      { pt: 'Efervescente', en: 'Crisp fizz' },
    ],
  },
  {
    id: 'yuzu-shiso-tonic',
    pillar: 'mixology',
    category: 'sem-alcool',
    featured: false,
    name: {
      pt: 'Yuzu & Shiso Botanical Tonic',
      en: 'Yuzu & Shiso Botanical Tonic',
    },
    shortTag: {
      pt: 'Zero Álcool',
      en: 'Zero-Proof',
    },
    summary: {
      pt: 'Elixir botânico sem álcool com cordial artesanal de yuzu, folhas frescas de shisô e água tônica seca.',
      en: 'Zero-proof botanical elixir with house yuzu cordial, fresh green shiso leaves, and dry tonic.',
    },
    description: {
      pt: 'A mesma complexidade aromática da nossa carta alcoólica em versão zero álcool. Frescor cítrico intenso, toque herbal de shisô e final seco e revigorante para aproveitar toda a experiência gastronômica.',
      en: 'The same aromatic depth as our spirited list, completely zero-proof. Bright Eastern citrus, fresh herbal shiso, and a crisp dry finish crafted to pair seamlessly with the menu.',
    },
    image: '/images/drink-matcha-highball.jpg',
    imageAlt: {
      pt: 'Drink botânico sem álcool servido em copo alto de cristal com gelo translúcido e folha verde sobre pedra escura',
      en: 'Zero-proof botanical drink served in a tall crystal glass over clear ice with green garnish on dark stone',
    },
    pairedItemId: 'carpaccio-salmao-ponzu',
    pairingNote: {
      pt: 'Realça entradas frias e cortes leves com acidez elegante e aroma herbal.',
      en: 'Highlights cold starters and delicate cuts with elegant acidity and herbal aroma.',
    },
    sensoryNotes: [
      { pt: 'Cítrico', en: 'Citrusy' },
      { pt: 'Refrescante', en: 'Refreshing' },
      { pt: 'Zero álcool', en: 'Zero-proof' },
    ],
  },
];
