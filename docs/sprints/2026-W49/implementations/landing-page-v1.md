# Relatório de Implementação — Landing Page Mozza Sushi v1

## 1. Identificação
- **Sprint:** `2026-W49`
- **Escopo / Tarefas:** `MZZ-01` a `MZZ-07`
- **Branch:** `feat/landing-page-v1` (criada a partir de `main`, sem commit/push automático)
- **Plano de referência:** `docs/sprints/2026-W49/planning.md`
- **Status de revisão:** Pronto para alinhamento final (**Grill-Me #3**)

---

## 2. Resumo da Implementação e Arquivos Criados
- **Fundação & Deploy (MZZ-01):**
  - `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `vercel.json`, `.gitignore`, `src/vite-env.d.ts`
  - `src/index.css` (design tokens do minimalismo oriental noturno, contenção de scroll nativa para `<dialog>` e validação `:user-invalid`)
  - `src/types/index.ts` e `src/i18n/translations.ts` (tipagem bilíngue estrita `PT-BR` / `EN`)
- **Dados Centralizados & Assets (MZZ-02):**
  - `src/data/siteConfig.ts` (Mozza Sushi, Atalaia Nova / Barra dos Coqueiros – SE, sócios Igor e Paulo Victor Melo Bomfim, WhatsApp `+55 79 9192-8390`, Instagram `@mozza.sushi`, Qui–Dom 17h–22h, fechamento Seg–Qua, slots de 50 min)
  - `src/data/catalog.ts` (curadoria enxuta de 9 criações — 5 Gastronomia + 4 Coquetelaria — sem preços, bilíngue, com harmonização cruzada e notas sensoriais)
  - `public/images/*.jpg` (11 imagens locais autorais com direção de arte escura/noturna) e `public/favicon.svg`
- **Seções & Interações (MZZ-03 a MZZ-06):**
  - `src/components/Hero.tsx` (topo estático sem sticky bar, seletor `PT | EN`, localização clicável abrindo Google Maps direto, `fetchPriority="high"` na imagem LCP, CTA Reservar + âncora para o catálogo)
  - `src/components/AboutFounders.tsx` (proposta da casa + 2 blocos/retratos separados pareados)
  - `src/components/CatalogSection.tsx` (seletor principal `Destaques` intercalando pratos e drinks + `Gastronomia` e `Coquetelaria` com subfiltros)
  - `src/components/ModalDialog.tsx` (`<dialog>` nativo com `showModal()`, `closedby="any"` e fallback para Safari)
  - `src/components/ItemDetailModal.tsx` (foto ampliada, storytelling, notas sensoriais para drinks e navegação cruzada clicável prato ↔ drink com botão de retorno)
  - `src/components/PreFooterCta.tsx` (convite de reserva antes do rodapé)
  - `src/components/ReservationModal.tsx` (bloqueio de datas passadas e dias fechados Seg–Qua, slots de 50 min configuráveis, controle numérico `-`/`+` com aviso > 8 pessoas, aviso explícito de solicitação sujeita à confirmação e geração de URL `wa.me` sempre em português)
  - `src/components/Footer.tsx` (endereço completo + links Google Maps e Waze sem iframe, horários, Instagram em destaque e WhatsApp para dúvidas rápidas)
  - `index.html` (Open Graph, Twitter Card, favicon e `JSON-LD Restaurant`)
- **Regras de Negócio & Testes (MZZ-04, MZZ-05):**
  - `src/utils/reservation.ts` e `src/utils/reservation.test.ts` (7 testes)
  - `src/utils/catalog.ts` e `src/utils/catalog.test.ts` (4 testes)

---

## 3. Decisões Técnicas e Trade-offs
- **Modais nativos `<dialog>` + fallback Safari:** evita mutação de `overflow: hidden` no `<body>` (sem layout shift) e garante acessibilidade de foco, `Esc`, clique no backdrop e botão `X`.
- **Calendário local (`parseLocalDate`):** evita bugs de fuso horário UTC ao validar dias fechados (Seg–Qua).
- **Mensagem WhatsApp sempre em PT-BR:** garante padronização operacional para a equipe da casa mesmo quando um turista navega em `EN`, com abertura segura compatível com navegador interno do Instagram.

---

## 4. Desvios Documentados em Relação ao Plano
- Durante a geração de imagens locais, a API de geração atingiu limite de cota (`429 RESOURCE_EXHAUSTED`) após produzir **11 imagens únicas** (Hero, 2 fundadores, 5 pratos e 3 drinks). Para preservar o ritmo e zero links quebrados, a curadoria da v1 foi estruturada com **9 criações** (5 Gastronomia + 4 Coquetelaria, cobrindo todas as subcategorias), com `Yuzu & Shiso Botanical Tonic` reutilizando temporariamente `/images/drink-matcha-highball.jpg` até a substituição pelas fotos reais do Mozza Sushi.

---

## 5. Evidências de Validação Observadas
- `npm test` (Vitest v3.2.7): **PASS** — 2 arquivos de teste, **11/11 testes passando** (validação de datas passadas, dias fechados Seg–Qua, slots, alerta > 8 pessoas, URL WhatsApp PT-BR, integridade referencial das harmonizações cruzadas, notas sensoriais, cópia PT/EN e filtros).
- `npm run lint` (ESLint): **PASS** — 0 erros, 0 warnings.
- `npm run build` (`tsc -b && vite build`): **PASS** — build de produção limpo pronto para Vercel.
- **Validação em navegador real (`/browser`) em `1440×900` e `390×844`:**
  - 0 erros de console, 0 requisições de imagem/rede com falha, 0 overflow horizontal no mobile.
  - Fluxos validados: alternância `PT | EN`, ausência de sticky header, 2 retratos separados dos fundadores, filtros e subfiltros sem preços, abertura e navegação cruzada prato ↔ drink no Modal de Detalhes, validação de dia fechado (`2026-12-07`) e alerta > 8 pessoas no Modal de Reserva, rodapé sem iframe.
  - Ajustes de polimento aplicados após a auditoria mobile: espaçamento mais confortável nas abas primárias em `390px` e cabeçalho fixo interno no Modal de Reserva para evitar sobreposição do botão `×` durante rolagem.

---

## 6. Limitações Conhecidas e Próximos Passos
- Substituir em `src/data/siteConfig.ts` e `public/images/`: rua/número exato + link do pin oficial no Google Maps, sobrenome completo do Igor (sushiman), logomarca oficial (se desejado em substituição ao monograma `M`) e fotos reais dos pratos/drinks/sócios.
- Itens planejados para v2: painel admin / CMS, mapa interativo embutido (iframe), preços e analytics (caso desejado).
