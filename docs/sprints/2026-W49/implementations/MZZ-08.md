# Relatório de Implementação — MZZ-08 (Indicador de Rolagem nos Modais)

## 1. Identificação
- **Task ID:** `MZZ-08`
- **Sprint:** `2026-W49`
- **Branch:** `feat/modal-scroll-indicator` (criada a partir de `feat/landing-page-v1` / `1b7b7d5`, sem commit/push automático)
- **Investigação de referência:** `docs/sprints/2026-W49/investigations/MZZ-08.md`
- **Status:** Implementada e validada — pronta para revisão/commit

---

## 2. Resumo das Alterações
- `src/utils/scrollIndicator.ts` (criado): funções puras `hasMoreContentBelow` (tolerância de subpixel `8px`) e `getNextScrollTop` (avanço suave de ~65% da altura visível sem ultrapassar o limite).
- `src/utils/scrollIndicator.test.ts` (criado): 4 testes unitários cobrindo ausência de overflow, overflow, limite de tolerância e cálculo de passo.
- `src/components/ModalDialog.tsx` (alterado):
  - Centralizou o container rolável (`max-h-[88dvh] overflow-y-auto`) com detecção reativa via `scroll` (passive), `window.resize` e `ResizeObserver` no wrapper interno.
  - Adicionou `scrollResetKey` para resetar `scrollTop = 0` e recalcular o indicador em trocas de conteúdo (como harmonização cruzada prato ↔ drink).
  - Adicionou overlay inferior exclusivo na base com degradê suave (`pointer-events-none`) e ícone `ChevronDown` flutuante em dourado `kintsugi` clicável (`pointer-events-auto` apenas enquanto há conteúdo abaixo, com `aria-label` bilíngue e `tabIndex` gerenciado).
- `src/components/ModalDialog.test.tsx` (criado): 2 testes de componente validando exibição com overflow, clique para rolagem suave, ocultação ao atingir o fim e ocultação quando não há overflow.
- `src/components/ItemDetailModal.tsx` e `src/components/ReservationModal.tsx` (alterados): removidos containers de rolagem duplicados e conectado `scrollMoreLabel` (e `scrollResetKey={item?.id}` no modal de detalhes).
- `src/i18n/translations.ts` (alterado): adicionada chave bilíngue `modal.scrollMoreAria`.
- `src/index.css` (alterado): adicionada animação sutil `@keyframes mozza-float-down` desativada em `prefers-reduced-motion: reduce`.

---

## 3. Evidências de Validação Observadas
- `npm test`: **PASS** — 4 arquivos de teste, **17/17 testes passando**.
- `npm run lint`: **PASS** — 0 erros, 0 warnings.
- `npm run build`: **PASS** — build limpo em 2.31s.
- **Auditoria visual e interativa no `/browser` (`390×844` e `1440×900`):**
  - `ReservationModal` e `ItemDetailModal`: degradê inferior e seta dourada flutuante exibidos quando há overflow; clique na seta rola suavemente para baixo; indicador some ao atingir o fim sem obstruir cliques no botão de envio nem no card de harmonização; troca de item na harmonização cruzada reseta o scroll ao topo e reexibe o indicador; **0 erros de console**.

---

## 4. Desvios e Limitações
- Nenhum desvio em relação à investigação `MZZ-08.md` e às decisões do Grill-Me curto.
