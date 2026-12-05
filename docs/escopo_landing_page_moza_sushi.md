# Escopo de Projeto: Landing Page — Moza Sushi

## 1. Visão Geral
Criação de uma landing page (página única) com função de **vitrine gastronômica / catálogo digital** para o **Moza Sushi**. O objetivo é apresentar a proposta da casa, os fundadores e o portfólio de pratos e drinks de forma elegante, sem exibição de preços nesta primeira versão, convertendo visitantes em solicitações de reserva via WhatsApp.

---

## 2. Direção Visual e Experiência (UI/UX)
* **Estilo:** Minimalismo oriental (muito respiro visual, tipografia limpa, paleta sóbria e foco total na fotografia).
* **Mobile-First:** Experiência otimizada para acessos vindos do Instagram e WhatsApp.
* **Padrão de Interação (Modais):** Uso consistente de modais centralizados com fundo escurecido (*backdrop*) para detalhes de itens e para o formulário de reserva, mantendo a página principal limpa. Todos os modais devem permitir fechamento tanto pelo botão **"X"** quanto clicando fora da área do card.
* **Protagonismo Duplo:** A coquetelaria (mixologia) deve ter o mesmo peso visual e destaque que a culinária japonesa.

---

## 3. Estrutura da Página (Seções)

### 3.1. Cabeçalho / Hero (Topo)
* **Identidade:** Logotipo/nome **Moza Sushi** e frase curta resumindo a proposta da casa.
* **Localização em Destaque (Discreta):** Indicação clara da localização logo no topo (posicionando o restaurante como uma *experiência de destino*). Deve ser clicável — redirecionando para o Google Maps ou rolando suavemente até o rodapé com o endereço completo.
* **Ações (CTAs):**
  * Botão principal: **"Reservar"** (abre o Modal de Reserva).
  * Atalho discreto: Link/âncora para descer direto ao catálogo.

### 3.2. Sobre & Fundadores
* Breve apresentação da proposta gastronômica do Moza Sushi.
* Destaque para os dois sócios, evidenciando a união entre a **culinária japonesa** e a **mixologia autoral**.

### 3.3. Catálogo (Vitrine Gastronômica)
* **Navegação:** Abas ou filtros rápidos no topo da seção para evitar rolagem excessiva (ex: *Todos, Entradas, Combinados, Autorais, Drinks*).
* **Cards dos Itens:**
  * Visual limpo: foto em alta qualidade e nome do prato/drink (e opcionalmente uma tag curta).
  * **Sem exibição de preços** nesta versão.
  * Todos os cards são clicáveis e abrem o **Modal de Detalhes**.

### 3.4. Rodapé (Informações & Contato)
* **Localização:** Endereço completo com link direto para o Google Maps.
* **Funcionamento:** Dias da semana e horários de atendimento.
* **Redes Sociais:** Link em destaque para o **Instagram**.
* **Contato Direto:** Botão/link direto para o **WhatsApp** (focado em dúvidas rápidas, deixando o topo exclusivo para o fluxo de reserva).

---

## 4. Funcionalidades e Modais

### 4.1. Modal de Detalhes (Pratos e Drinks)
Ao clicar em qualquer card do catálogo, abre-se um modal contendo:
* Foto ampliada do item.
* Nome e categoria.
* Descrição detalhada e proposta/storytelling do prato ou drink.
* **Diferenciais de Harmonização:**
  * *Nos pratos:* Sugestão de drink para harmonizar.
  * *Nos drinks:* Notas sensoriais rápidas (ex: cítrico, seco, defumado, refrescante).

### 4.2. Modal de Reserva (Integração WhatsApp)
Acionado pelo botão **"Reservar"** no topo da página. Não exige backend na v1.
* **Campos do Formulário:**
  * Nome completo
  * Data desejada
  * Horário
  * Quantidade de pessoas
  * Observações (opcional — ex: restrições alimentares, comemoração)
* **Comportamento ao Enviar:**
  * O sistema gera automaticamente um link `https://wa.me/...` com a mensagem preenchida e redireciona o cliente para o WhatsApp do restaurante.
  * *Exemplo de mensagem gerada:*
    > *"Olá! Gostaria de solicitar uma reserva no Moza Sushi. Nome: [Nome] | Data: [Data] | Horário: [Horário] | Pessoas: [Qtd] | Obs: [Observação]"*

---

## 5. Checklist de Pendências para Desenvolvimento
- [ ] Definir paleta de cores e tipografia da marca (ou manual de identidade visual).
- [ ] Coletar fotos em alta resolução dos pratos, drinks e dos fundadores.
- [ ] Redigir os textos da seção "Sobre" e as descrições/harmonizações de cada item.
- [ ] Confirmar endereço exato, link do Google Maps, dias e horários de funcionamento.
- [ ] Confirmar link do Instagram e número oficial do WhatsApp para receber as reservas.