# Technical Investigation — MZZ-08: Indicador de Rolagem (Degradê + Seta Minimalista) em Todos os Modais

## 1. Identificação
- **Task ID:** `MZZ-08`
- **Sprint:** `2026-W49`
- **Branch / Commit base:** `feat/landing-page-v1` (`1b7b7d5` — working tree limpo)
- **Nível de Investigação:** **Level 2** (altera o container compartilhado `ModalDialog` e todos os modais consumidores, com requisitos de UX/acessibilidade e compatibilidade mobile/in-app browser)
- **Status:** Aprovada no Grill-Me curto — pronta para implementação na branch `feat/modal-scroll-indicator`

---

## 2. Problema, Comportamento Atual e Comportamento Esperado

### Problema
Nos modais da landing page (especialmente em telas mobile `390×844` ou viewports menores), o conteúdo interno ultrapassa `88dvh`, mas não há um sinal visual imediato na base indicando que existe mais conteúdo abaixo (por exemplo: o card de harmonização cruzada no `ItemDetailModal` ou o botão de envio ao WhatsApp no `ReservationModal`).

### Comportamento Atual (`Verified`)
- `src/components/ModalDialog.tsx` (linhas 90–110): fornece o shell `<dialog>` com `closedby="any"`, fallback Safari, botão `X` fixo no canto superior direito e card arredondado (`overflow-hidden rounded-2xl bg-basalt`). **Não** controla a rolagem interna nem renderiza indicador de overflow.
- `src/components/ItemDetailModal.tsx` (linhas 27–34, 49–52): declara seu próprio container rolável `<div ref={scrollContainerRef} className="mozza-scroll max-h-[88dvh] overflow-y-auto">` e reseta `scrollTop = 0` quando `item` muda na navegação cruzada prato ↔ drink.
- `src/components/ReservationModal.tsx` (linhas 109–122): declara outro container rolável `<div className="mozza-scroll max-h-[88dvh] overflow-y-auto">` com cabeçalho `sticky top-0 z-10` e formulário cuja altura varia dinamicamente (mensagens de erro e aviso de grupos `> 8` pessoas).
- `src/index.css` (linhas 29–46): define `dialog:modal { overscroll-behavior: contain; }` e `dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }`.

### Comportamento Esperado
- Em **todos os modais** (atuais e futuros que usem `ModalDialog`), sempre que houver conteúdo restante abaixo da área visível do container rolável:
  - Exibir um **degradê suave próximo à base do modal** (fundindo-se com a superfície `bg-basalt` sem corte brusco) e uma **setinha minimalista para baixo** indicando continuidade.
- Quando o conteúdo couber inteiro sem rolagem, ou quando o usuário atingir o final da rolagem (dentro de uma tolerância de subpixel, ex: `<= 8px`), o degradê e a setinha devem **desaparecer suavemente** (`opacity-0`).
- O indicador **nunca** pode bloquear cliques nos elementos subjacentes (ex: botão de envio da reserva ou card de harmonização).

---

## 3. Arquivos e Módulos Afetados
- `src/components/ModalDialog.tsx` — centralizar o viewport rolável, a lógica de detecção de overflow/fim de rolagem (`scroll` + `ResizeObserver`), suporte opcional a `scrollResetKey` e o overlay inferior (degradê + seta minimalista).
- `src/components/ItemDetailModal.tsx` — remover o wrapper `max-h-[88dvh] overflow-y-auto` duplicado e passar `scrollResetKey={item?.id}` para o `ModalDialog` preservar o reset ao topo na harmonização cruzada.
- `src/components/ReservationModal.tsx` — remover o wrapper `max-h-[88dvh] overflow-y-auto` duplicado mantendo o `sticky top-0` funcionando diretamente no scroller do `ModalDialog`.
- `src/utils/scrollIndicator.ts` (novo, opcional/recomendado) — função pura testável para cálculo de `hasMoreContentBelow(scrollTop, clientHeight, scrollHeight, threshold)` isolada de JSDOM.
- `src/utils/scrollIndicator.test.ts` e/ou `src/components/ModalDialog.test.tsx` — cobertura de testes unitários e de componente.

---

## 4. Análise Técnica e Alternativas Avaliadas

### Alternativa A (Recomendada): Scroller centralizado no `ModalDialog` + detecção reativa (`scroll` + `ResizeObserver`)
- **Como funciona:** `ModalDialog` passa a renderizar o container rolável (`max-h-[88dvh] overflow-y-auto`) com um wrapper interno observado por `ResizeObserver` e listener `scroll` (passive). Quando `scrollHeight - scrollTop - clientHeight > 8`, exibe um overlay inferior absoluto (`inset-x-0 bottom-0`) com degradê (`from-basalt via-basalt/80 to-transparent`) e seta minimalista (`ChevronDown` da `lucide-react`).
- **Prós:**
  - Garante comportamento idêntico em **100% dos modais** (atuais e futuros) sem duplicação.
  - Funciona em todos os navegadores (Chrome, Firefox, Safari iOS e navegador interno do Instagram/WhatsApp), diferente de `container-type: scroll-state` (restrito a Chrome/Edge 144+).
  - Reage imediatamente a mudanças dinâmicas de altura (erros de formulário, aviso `> 8` pessoas, carregamento de imagem ou troca de item na harmonização cruzada).
  - Permite facilmente tornar a seta clicável para rolar suavemente caso desejado no Grill-Me.
- **Contras:** adiciona ~30 linhas de lógica de observação no `ModalDialog`.

### Alternativa B: CSS puro (`container-type: scroll-state` / `animation-timeline: scroll()`)
- **Como funciona:** pseudo-elementos `::after` controlados por `@container scroll-state(scrollable: block-end)` com fallback `animation-timeline: scroll()`.
- **Prós:** zero JavaScript para sombras simples.
- **Contras:** `container-type: scroll-state` não é suportado no Safari/Firefox; difícil renderizar e controlar uma seta minimalista (especialmente se interativa ou com animação sutil) de forma uniforme no WebView do Instagram.

### Recomendação
Adotar a **Alternativa A** (centralização no `ModalDialog` com detecção `scroll` + `ResizeObserver` + função pura testável), respeitando `prefers-reduced-motion` e `pointer-events-none` no degradê.

---

## 5. Riscos, Regressões e Compatibilidade
1. **Sobreposição de clique na base do modal:** se o overlay do degradê capturar eventos de ponteiro, o usuário não consegue clicar no botão final do formulário ou card de harmonização. **Mitigação:** `pointer-events-none` em todo o degradê (e `pointer-events-auto` apenas no botão da seta, se interativa).
2. **Cabeçalho `sticky` no `ReservationModal`:** ao mover `overflow-y-auto` para `ModalDialog`, verificar que nenhum ancestor intermediário receba `overflow-hidden` quebrando o `position: sticky` do título. **Mitigação:** o wrapper interno do scroller não terá `overflow-hidden`.
3. **Subpixel em telas mobile HiDPI (`devicePixelRatio` 2x/3x):** `scrollTop + clientHeight` pode ficar `0.5px–1px` abaixo de `scrollHeight` no fim da rolagem. **Mitigação:** tolerância de `8px` (`scrollHeight - scrollTop - clientHeight > 8`).
4. **Reset de scroll na harmonização cruzada (`ItemDetailModal`):** ao trocar de prato para drink, `scrollTop` precisa voltar para `0` e recalcular o indicador. **Mitigação:** prop `scrollResetKey` no `ModalDialog`.
5. **Carregamento tardio de imagem no `ItemDetailModal`:** embora a imagem use `aspect-[4/3]` / `aspect-[16/10]` (evitando CLS), `ResizeObserver` garante recálculo caso qualquer conteúdo interno altere altura.

---

## 6. Critérios de Aceite (Observáveis e Testáveis)
1. **Exibição condicional:** ao abrir qualquer modal (`ItemDetailModal` ou `ReservationModal`) cujo conteúdo exceda a altura visível, o degradê inferior e a seta minimalista ficam visíveis imediatamente.
2. **Ocultação no fim da rolagem:** ao rolar até o final do modal, o degradê e a seta desaparecem suavemente.
3. **Sem rolagem desnecessária:** quando o conteúdo cabe integralmente no modal (ex: viewport alta), o indicador não aparece.
4. **Conteúdo dinâmico:** na navegação cruzada prato ↔ drink (`ItemDetailModal`) e ao exibir erros/aviso `> 8` pessoas (`ReservationModal`), o estado do indicador atualiza corretamente sem travar.
5. **Sem bloqueio de interação:** todos os botões próximos à base continuam clicáveis normalmente; fechamento via `X`, backdrop e `Esc` permanece intacto.
6. **Acessibilidade & movimento reduzido:** respeita `prefers-reduced-motion` e mantém contraste elegante com a paleta escura (`bg-basalt` / `text-kintsugi` ou `text-washi`).

---

## 7. Estratégia de Testes e Comandos
- **Testes unitários (`npm test`):**
  - Testar função pura `hasMoreContentBelow` (sem overflow, com overflow, exatamente no fim, dentro da tolerância de subpixel `<= 8px`, altura 0).
  - Testar renderização/estado do indicador no `ModalDialog` (oculto quando não há overflow, visível quando há overflow, desaparece ao atingir o fim).
- **Lint & Build (`npm run lint`, `npm run build`):** validar zero erros de TypeScript/ESLint.
- **Validação visual e interativa (`/browser`):** verificar `ItemDetailModal` e `ReservationModal` em mobile (`390×844`) e desktop (`1440×900`) — topo, meio e fim da rolagem + troca de item na harmonização cruzada.

---

## 8. Sequência de Implementação Recomendada
1. Criar helper puro `src/utils/scrollIndicator.ts` + testes em `src/utils/scrollIndicator.test.ts`.
2. Evoluir `src/components/ModalDialog.tsx` para centralizar o scroller, observação (`scroll` + `ResizeObserver`), prop `scrollResetKey` e o overlay de degradê + seta minimalista.
3. Simplificar `src/components/ItemDetailModal.tsx` e `src/components/ReservationModal.tsx` para usar o scroller do `ModalDialog` (removendo duplicação).
4. Executar `npm test`, `npm run lint`, `npm run build` e validar visualmente no `/browser`.

---

## 9. Incertezas em Aberto (`Unknown` — para o Grill-Me curto)
1. **Interatividade da seta:** a setinha minimalista deve ser **puramente visual/decorativa** (`pointer-events-none`) ou **clicável** (ao tocar/clicar, rola suavemente um bloco para baixo)?
2. **Estilo visual e animação da seta:** prefere apenas a **seta minimalista flutuando sobre o degradê** (em dourado `kintsugi` ou off-white discreto, com ou sem pulso/movimento sutil para baixo) ou dentro de uma **pílula/círculo bem fino**?
3. **Visibilidade em desktop e mobile:** aplicar em **ambos (mobile e desktop)** sempre que houver overflow — e também quer algum degradê sutil no topo quando já rolou para baixo, ou **exclusivamente na base** como pedido?
