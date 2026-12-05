# Sprint Planning — 2026-W49 (Mozza Sushi Landing Page v1)

## 1. Identificação da Sprint
- **Sprint ID:** `2026-W49` (padrão ISO-week; ajustável caso o projeto adote outra convenção)
- **Data de início do planejamento:** `2026-12-04`
- **Repositório:** `mozza-landing-page` (branch base `main`, commit `eb15d1d` — projeto *greenfield*)
- **Status de aprovação:** **Aprovado pelo usuário no Grill-Me #2 (2026-12-04)** — branch `feat/landing-page-v1`
- **Decisões fechadas no Grill-Me #2:**
  - Imagens locais autorais otimizadas em `public/images/` (direção de arte escura/noturna coerente, fáceis de substituir).
  - Dados reais incorporados em `siteConfig.ts`: Atalaia Nova, Barra dos Coqueiros – SE; sócios **Paulo Victor Melo Bomfim** (Mixologista) e **Igor** (Sushiman); WhatsApp `+55 79 9192-8390`; Instagram `@mozza.sushi`; funcionamento Qui–Dom 17h–22h (fechado Seg–Qua) com slots de 50 min intervalados por 10 min (`17:00–17:50` a `21:00–21:50`).
  - Branch de desenvolvimento: `feat/landing-page-v1` (sem commit/push automático).
- **Referências:**
  - Escopo original: `docs/escopo_landing_page_moza_sushi.md`
  - Decisões consolidadas no Grill-Me #1 (sessão de alinhamento de 2026-12-04)

---

## 2. Sprint Goal
Entregar a **v1 da landing page bilíngue (PT-BR / EN) do Mozza Sushi** — pronta para deploy na Vercel — combinando minimalismo oriental noturno, protagonismo visual equivalente entre culinária japonesa e mixologia autoral, catálogo interativo com harmonização cruzada entre modais e fluxo de solicitação de reserva via WhatsApp validado por regras configuráveis, comprovada por build limpo, testes automatizados de regras de negócio e validação visual/interativa em navegador real (mobile e desktop).

---

## 3. Capacidade, Premissas e Incertezas

### Capacidade e alocação
- **Execução:** sessão dedicada de desenvolvimento assistido com reserva explícita de esforço (~25%) para testes unitários das regras de negócio, validação visual/interativa no `/browser` (mobile e desktop), revisão de código e rodada final de `grill-me` (alinhamento pós-implementação).
- **Ambiente verificado:** Linux, Node `v24.20.0`, npm `12.2.0`, Git limpo na `main` (sem código de aplicação ainda).

### Premissas acordadas (Grill-Me #1)
- **Marca:** **Mozza Sushi** (2 "z").
- **Direção visual:** minimalismo oriental com paleta escura, noturna e intimista (carvão/preto fosco, off-white, acento quente discreto), mobile-first (otimizado para tráfego vindo de Instagram e WhatsApp).
- **Stack & Deploy:** Vite + React + TypeScript + Tailwind CSS, hospedagem inicial na **Vercel** (subdomínio padrão, preparado para domínio próprio futuro).
- **Dados na v1:** centralizados em arquivos locais tipados (`src/data/siteConfig.ts`, `src/data/catalog.ts`, `src/i18n/`), estruturados para facilitar migração futura para CMS/Admin na v2.
- **Idiomas:** bilíngue **PT-BR** (padrão) e **EN**, com seletor estático `PT | EN` no topo do Hero (sem barra fixa/sticky header ao rolar). Mensagem pré-preenchida do WhatsApp **sempre em português**.
- **SEO & Compartilhamento:** Open Graph, favicon e `JSON-LD (Restaurant)` incluídos; **sem** scripts de analytics/pixels na v1.

### Incertezas marcadas (`Unknown`)
- **Insumos reais da marca (`Unknown`):** logo oficial, fotos reais dos pratos/drinks/fundadores, nomes dos fundadores, endereço exato, link do Google Maps/Waze, horários reais e número oficial do WhatsApp não foram fornecidos ainda (a coleta via Instagram foi interrompida pelo usuário). **Decisão adotada:** construir a v1 com placeholders fotográficos de alta qualidade + camada de configuração centralizada (`siteConfig.ts` / `catalog.ts`) pronta para substituição em minutos.
- **Branch de desenvolvimento (`Unknown`):** confirmar no Grill-Me #2 se o desenvolvimento será feito em `feat/landing-page-v1` (seguindo convenção `feat/<slug>`).
- **Imagens placeholder (`Unknown`):** confirmar no Grill-Me #2 se podemos gerar/usar imagens locais otimizadas (via ferramenta de geração de imagens ou SVGs/assets locais) vs. URLs curadas — recomendação: gerar/armazenar assets locais otimizados para não depender de links externos quebráveis e garantir performance/LCP na Vercel.

---

## 4. Tarefas Selecionadas

| ID | Tarefa / Entrega | Área | Nível de Investigação | Esforço Relativo (base) | Dependências | Sinal de Aceite |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `MZZ-01` | **Fundação do projeto, design system e i18n** — inicializar Vite + React + TS + Tailwind CSS, configurar tokens de cor/tipografia (minimalismo oriental noturno), Vitest + Testing Library, ESLint, `vercel.json` e camada bilíngue `PT-BR`/`EN`. | Infra / Arquitetura | **Level 2** (decisões estruturais e contratos base) | Médio (setup + tipagem + testes + tokens) | Nenhuma | `npm run build`, `npm run lint` e `npm test` executam com saída 0; alternância de idioma troca textos sem reload. |
| `MZZ-02` | **Camada de dados centralizada e assets visuais** — criar contratos TS (`SiteConfig`, `Founder`, `CatalogItem`, `ReservationConfig`) e popular `siteConfig.ts` e `catalog.ts` (curadoria enxuta ~14–16 itens equilibrados entre Gastronomia e Coquetelaria, com vínculos de harmonização cruzada e notas sensoriais, bilíngues) + assets fotográficos de alta qualidade. | Dados / Conteúdo | **Level 1** (schema isolado, sem backend) | Médio (modelagem + curadoria bilíngue + imagens) | `MZZ-01` | Todos os `pairedItemId` referenciam itens existentes (validado por teste unitário); trocar dados em `siteConfig.ts` atualiza toda a página. |
| `MZZ-03` | **Hero editorial, seletor PT/EN e seção Sobre & Fundadores** — implementar topo sem barra fixa, seletor `PT \| EN`, identidade Mozza Sushi, localização clicável (abre Google Maps direto), CTAs ("Reservar" + âncora para catálogo) e seção Sobre & Fundadores com 2 retratos/blocos separados (Cozinha × Mixologia). | UI / Seções | **Level 1** (componentes de apresentação) | Médio (layout responsivo + direção de arte) | `MZZ-01`, `MZZ-02` | Mobile (`390px`) e desktop (`1440px`) sem overflow horizontal; link de localização abre Google Maps; ambos fundadores com peso visual equivalente. |
| `MZZ-04` | **Vitrine Gastronômica (Catálogo) e Modal de Detalhes com Harmonização Cruzada** — seletor principal (`Destaques / Todos`, `Gastronomia`, `Coquetelaria`), subfiltros (`Entradas`, `Combinados`, `Autorais` / `Autorais`, `Clássicos`, `Sem Álcool`), cards limpos sem preço com tags opcionais e Modal de Detalhes acessível (`X`, backdrop, `Esc`, foco) com links clicáveis de harmonização entre prato ↔ drink e notas sensoriais. | UI / Regras de Catálogo | **Level 2** (estado de filtros, transição entre modais e acessibilidade) | Alto (interação + acessibilidade + testes) | `MZZ-02` | Filtros combinados retornam itens corretos; clique na harmonização navega diretamente ao modal do item pareado; fechamento por `X`, backdrop e `Esc` validado. |
| `MZZ-05` | **Modal de Reserva via WhatsApp e Bloco CTA pré-rodapé** — formulário validado com bloqueio de datas passadas e dias fechados (`siteConfig`), seletor de horários pré-definidos configuráveis, campo numérico de pessoas com controle `-`/`+` (aviso discreto > 8 pessoas), observações opcionais, aviso explícito de solicitação sujeita à confirmação e geração de link `https://wa.me/...` sempre em PT-BR (compatível com in-app browser do Instagram). | UI / Regras de Negócio | **Level 2** (regras de data/fuso, validação, encoding URL WhatsApp) | Alto (edge cases de data/validação + testes unitários) | `MZZ-01`, `MZZ-02` | Testes unitários cobrindo datas passadas, dias fechados, slots, alerta > 8 pessoas e encoding da mensagem PT-BR mesmo com UI em EN; CTA presente no Hero e pré-rodapé. |
| `MZZ-06` | **Rodapé, SEO (Open Graph + JSON-LD) e acessibilidade/performance** — rodapé com endereço completo, links Google Maps e Waze, horários, Instagram e botão WhatsApp para dúvidas rápidas; meta tags Open Graph, favicon SVG/PNG, `JSON-LD (Restaurant)` e otimização de carregamento de imagens (`loading="lazy"`, `fetchpriority="high"` no hero). | UI / SEO / Perf | **Level 1** (metadados e rodapé) | Baixo-Médio | `MZZ-02`, `MZZ-03` | Metadados OG e JSON-LD válidos no HTML final; rodapé limpo sem iframe; links externos com `rel="noopener noreferrer"`. |
| `MZZ-07` | **Validação ponta a ponta no `/browser` e documentação de implementação** — auditar visual e interativamente em mobile (`390x844`) e desktop (`1440x900`), verificar ausência de erros de console, executar bateria final (`lint`, `test`, `build`) e registrar evidências em `docs/sprints/2026-W49/implementations/`. | QA / Evidências | **Level 1** (verificação) | Médio | `MZZ-03`..`MZZ-06` | Zero erros de console/build; evidências de comandos e inspeção visual registradas; pronto para Grill-Me #3. |
| `MZZ-08` | **Indicador de rolagem (degradê inferior + seta minimalista clicável) em todos os modais** — centralizar o container rolável no `ModalDialog` com detecção reativa (`scroll` + `ResizeObserver`), degradê suave exclusivo na base (`pointer-events-none`) e ícone `ChevronDown` flutuante em `kintsugi` clicável para rolar suavemente para baixo, sumindo no fim da rolagem ou quando não há overflow (desktop e mobile). Investigação: `docs/sprints/2026-W49/investigations/MZZ-08.md`. Branch: `feat/modal-scroll-indicator`. | UI / UX / Acessibilidade | **Level 2** (altera shell compartilhado de modais) | Baixo-Médio | `MZZ-04`, `MZZ-05` | Degradê + seta visíveis quando há overflow em ambos os modais; clique rola suavemente; somem no fim da rolagem; testes unitários + validação `/browser` em mobile e desktop. |

*Responsável pela implementação:* Agente (com revisão e aprovação humana nos marcos Grill-Me #2 e Grill-Me #3).

---

## 5. Tarefas Adiadas (Explicitamente Fora da v1)

| Item | Motivo do adiamento | Sprint / Versão alvo |
| :--- | :--- | :--- |
| Painel administrativo / CMS externo para gestão do catálogo | Escopo acordado da v1 prioriza arquivos locais centralizados e velocidade de lançamento | `v2` |
| Mapa interativo embutido (`iframe` Google Maps) no rodapé | Evitar peso, cookies e quebra estética no navegador interno do Instagram na v1 | `v2` |
| Exibição de preços nos cards/modais | Decisão de posicionamento do documento de escopo para a v1 | `v2` (a confirmar) |
| Fluxo de delivery / carrinho / backend de reservas | Fora da proposta de vitrine gastronômica + conversão via WhatsApp da v1 | `v2+` |
| Analytics / Meta Pixel / GA4 | Decisão explícita do Grill-Me #1 de manter v1 sem scripts externos de tracking | `v2` (se necessário) |
| Substituição pelos ativos finais reais (logo, fotos reais, WhatsApp/endereço oficiais) | Aguardando disponibilização dos insumos finais da marca (camada centralizada já ficará pronta) | Pós-v1 / entrega de assets |

---

## 6. Prioridades, Sequenciamento e Dependências

```text
MZZ-01 (Fundação, Design System, i18n, Testes)
   │
   ▼
MZZ-02 (Contratos TS, Dados Centralizados, Assets)
   │
   ├──► MZZ-03 (Hero sem sticky bar + Sobre & Fundadores)
   │       └──► MZZ-06 (Rodapé, OG, Favicon, JSON-LD)
   ├──► MZZ-04 (Catálogo Dual-Pillar + Modal com Harmonização Cruzada)
   └──► MZZ-05 (Modal de Reserva WhatsApp + CTA pré-rodapé)
           │
           ▼
        MZZ-07 (Validação /browser Mobile+Desktop + Lint/Test/Build + Relatório)
```

---

## 7. Riscos e Mitigações

| Risco | Impacto | Mitigação |
| :--- | :--- | :--- |
| **Navegador interno (in-app browser) do Instagram** bloqueando `window.open` ou distorcendo `100vh` | Cliente não consegue abrir o WhatsApp ou modal corta botões no mobile | Usar `100dvh` (`min-h-dvh`), rolagem interna segura nos modais e navegação direta compatível com `https://wa.me/...` (além de fallback visível com link direto caso necessário). |
| **Bugs de fuso horário em validação de datas** (`new Date('YYYY-MM-DD')` interpretado em UTC) | Bloquear o dia errado da semana (ex: bloquear domingo em vez de segunda) | Parsear datas exclusivamente em calendário local (`YYYY-MM-DD` → ano/mês/dia inteiros) e cobrir com testes unitários explícitos. |
| **Falta de fotos/dados reais do Mozza Sushi** durante o desenvolvimento | Risco de layout bonito apenas com mock, difícil de atualizar depois | Centralizar 100% dos textos, contatos, horários, dias fechados e catálogo em `src/data/` com comentários claros e guia de substituição. |
| **Peso visual desigual entre Gastronomia e Coquetelaria** | Quebrar o requisito central de protagonismo duplo | Equilibrar quantidade de itens, destaque no modo `Destaques / Todos`, retratos pareados nos fundadores e navegação cruzada prato ↔ drink nos modais. |
| **Desalinhamento entre textos PT-BR e EN** | Chaves faltando ou textos misturados | Tipagem estrita em TypeScript obrigando ambos os idiomas (`{ pt: string; en: string }`) em todos os conteúdos do catálogo e UI. |

---

## 8. Entregáveis Esperados e Evidências de Validação
Ao final da sprint (`MZZ-07`), serão entregues e comprovados:
1. Aplicação completa em Vite + React + TypeScript + Tailwind CSS pronta para deploy na Vercel.
2. Evidência de execução real dos comandos:
   - `npm test` (testes unitários de validação de reserva, dias fechados, slots, geração de URL WhatsApp em PT-BR e integridade/filtros do catálogo)
   - `npm run lint`
   - `npm run build`
3. Validação visual e funcional no `/browser` em viewport mobile (`390×844`) e desktop (`1440×900`):
   - Hero + seletor `PT | EN` + link Google Maps
   - Sobre & Fundadores (2 blocos separados)
   - Filtros do catálogo + abertura de modal + navegação de harmonização cruzada prato ↔ drink + fechamento via `X`, backdrop e `Esc`
   - Fluxo de reserva (bloqueio de data passada/dia fechado, slots, aviso > 8 pessoas, geração correta da URL `wa.me`)
4. Documento de implementação em `docs/sprints/2026-W49/implementations/landing-page-v1.md`.

---

## 9. Handoff para Grill-Me #2 (Decisões Necessárias Antes de Codificar)
1. Aprovação do escopo e da sequência de tarefas (`MZZ-01` a `MZZ-07`).
2. Confirmação sobre o **nome da branch** (`feat/landing-page-v1` vs. trabalhar direto na `main`).
3. Confirmação sobre a **estratégia de imagens placeholder** (gerar imagens locais autorais coerentes com o mood escuro minimalista oriental vs. usar fotos de banco/placeholders externos).
4. Confirmação se deseja fornecer agora algum dado real (ex: cidade/bairro, horários aproximados, dias fechados, nomes dos fundadores) ou seguir 100% com placeholders editáveis em `siteConfig.ts`.
