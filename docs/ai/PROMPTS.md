# Registro de interações com IA

Ferramenta: **Devin** (agente de código da Cognition, rodando no Devin Desktop/IDE).
Modelo: Claude (Anthropic). Regras do agente: `AGENTS.md`. Especificação usada pelo agente: `ESPECIFICACAO.md`.

Cada entrada traz o prompt (como foi enviado), o que o agente fez e as decisões tomadas.

---

## 1. Transformar o PDF da avaliação em especificação

**Prompt:**
> Analise o arquivo `Avaliacao-Front-End.pdf` disponível nesta pasta e utilize-o como referência principal para orientar o desenvolvimento do projeto. Como primeira etapa, extraia e organize os requisitos funcionais e não funcionais, as regras de negócio, as orientações de interface e os critérios de aceitação. Em seguida, crie um arquivo Markdown com uma especificação técnica clara, objetiva e estruturada, adequada para servir como referência nas próximas etapas de implementação.

**Simulação de utilização de IA:**
- Modelo selecionado: **Claude Opus 5.5** — análise de documentos e consolidação de requisitos complexos.
- Tokens estimados: 28.000 de entrada e 9.000 de saída.
- Preço de referência: US$ 4,00 / milhão de tokens de entrada; US$ 20,00 / milhão de tokens de saída.
- Custo estimado: **US$ 0,292**.
- Referência: [preços oficiais da Anthropic](https://platform.claude.com/docs/en/about-claude/pricing).

**Resultado:**
- Extraiu o texto do PDF (`pdftotext`) e as imagens dos anexos 1 e 2 (`pypdf`) para entender o layout.
- Criou `ESPECIFICACAO.md` com: layout, painéis do dashboard, lista de filmes, contratos da API em TypeScript,
  checklists de requisitos funcionais/não funcionais e definição de pronto.
- Adicionou em `AGENTS.md` a referência à especificação e os comandos do projeto.
- Tentou validar a API, mas a rede local (proxy corporativo) bloqueia `challenge.outsera.tech` → registrado como pendência.

## 2. Bootstrap e responsividade

**Prompt:**
> Avalie a adoção do Bootstrap neste projeto para padronizar os componentes visuais e facilitar a implementação responsiva. Para os cards do dashboard, considere dimensões consistentes e um layout que ajuste automaticamente a quantidade de colunas conforme o espaço disponível. Analise se uma grade baseada em CSS Grid, com dimensionamento automático dos cards, seria mais adequada do que utilizar exclusivamente o sistema de breakpoints do Bootstrap. Apresente uma recomendação considerando também a necessidade de preservar a organização visual do layout de referência.

**Simulação de utilização de IA:**
- Modelo selecionado: **GPT-6 Sol** — avaliação técnica e comparação de alternativas de implementação.
- Tokens estimados: 12.000 de entrada e 2.500 de saída.
- Preço de referência: US$ 2,00 / milhão de tokens de entrada; US$ 10,00 / milhão de tokens de saída.
- Custo estimado: **US$ 0,049**.
- Referência: [preços oficiais da API OpenAI](https://developers.openai.com/api/docs/pricing).

**Resultado (discussão):** o agente concordou e sugeriu um ajuste: usar Bootstrap para os componentes visuais e
**CSS Grid com `auto-fit`** para os cards, porque o grid do Bootstrap é baseado em breakpoints e não em
"quantos cabem". Também sugeriu limitar a 2 colunas para manter o 2x2 do anexo.

**Prompt:**
> Implemente a abordagem recomendada: mantenha o Bootstrap como base dos componentes e estilos responsivos e utilize CSS Grid com dimensionamento automático (`auto-fit`) para organizar os cards do dashboard. Preserve o limite de duas colunas para manter a composição 2x2 apresentada no layout de referência. Atualize a implementação e a documentação técnica correspondente.

**Simulação de utilização de IA:**
- Modelo selecionado: **Gemini 3.8 Flash** — execução de uma instrução objetiva de implementação e atualização pontual.
- Tokens estimados: 9.000 de entrada e 1.000 de saída.
- Preço de referência: US$ 0,75 / milhão de tokens de entrada; US$ 3,75 / milhão de tokens de saída (tarifa padrão até 31/12/2026).
- Custo estimado: **US$ 0,0105**.
- Referência: [preços oficiais da API Gemini](https://ai.google.dev/gemini-api/docs/pricing).

**Resultado:**
- Instalou `bootstrap@5.3.9` com versão exata (publicada havia mais de 7 dias).
- Usou o CSS compilado em `angular.json` em vez do SCSS, para evitar os avisos de depreciação do Sass (`@import`).
- Atualizou a especificação (stack, grade do dashboard, RNF01).

## 3. Convenção de nomes de arquivos

**Prompt:**
> Padronize os nomes dos arquivos Angular utilizando a convenção tradicional do framework, com o tipo do artefato indicado no nome do arquivo. Por exemplo, utilize os sufixos `.component.ts`, `.service.ts` e `.directive.ts`, mantendo a mesma convenção para os arquivos HTML, SCSS e de testes relacionados. Ajuste também os nomes das classes e as configurações necessárias para que a geração de novos componentes e serviços siga esse padrão.

**Simulação de utilização de IA:**
- Modelo selecionado: **Gemini 3.8 Flash** — alteração de convenções e configuração de baixo risco, com validações automatizadas.
- Tokens estimados: 14.000 de entrada e 4.000 de saída.
- Preço de referência: US$ 0,75 / milhão de tokens de entrada; US$ 3,75 / milhão de tokens de saída (tarifa padrão até 31/12/2026).
- Custo estimado: **US$ 0,0255**.
- Referência: [preços oficiais da API Gemini](https://ai.google.dev/gemini-api/docs/pricing).

**Resultado:**
- Configurou os schematics em `angular.json` (`type: component/service/directive`, `typeSeparator: "."`).
- Renomeou `app.ts` → `app.component.ts` (e html/scss/spec) com `git mv`; classe `App` → `AppComponent`.
- Validou com `ng g c/s --dry-run`, build e testes.

## 4. Contrato real da API

**Prompt:**
> Consulte o arquivo `api-docs.md`, que contém o mapeamento dos endpoints da API e exemplos dos respectivos corpos JSON de resposta. Compare essa documentação com a especificação atual do projeto e atualize `ESPECIFICACAO.md` para refletir fielmente o contrato real da API. Registre os endpoints, parâmetros obrigatórios, estruturas de resposta e eventuais diferenças em relação aos dados ou exemplos apresentados no documento de avaliação. Não presuma formatos que não estejam documentados; sinalize qualquer inconsistência ou informação ausente.

**Simulação de utilização de IA:**
- Modelo selecionado: **Claude Sonnet 5.5** — leitura técnica, interpretação de contratos e atualização de documentação de desenvolvimento.
- Tokens estimados: 20.000 de entrada e 5.000 de saída.
- Preço de referência: US$ 2,00 / milhão de tokens de entrada; US$ 10,00 / milhão de tokens de saída.
- Custo estimado: **US$ 0,090**.
- Referência: [preços oficiais da Anthropic](https://platform.claude.com/docs/en/about-claude/pricing).

**Resultado:** atualizou a especificação com o contrato real e resolveu as pendências:
endpoints sob `/api/movies/...`, `winnersByYear` retorna **array**, `page`/`size` obrigatórios,
a API devolve todos os estúdios (top 3 calculado no front), dados atuais diferentes do anexo (Columbia 7).

## 5. Implementação

**Resultado:**
- `tsconfig.json`: ativou `strict` e `strictTemplates`.
- Camada de API (`core/models`, `core/services/movies.service.ts`) + testes com `HttpTestingController`.
- Layout no `AppComponent` (header, menu lateral, skip link) e rotas com lazy loading.
- Dashboard com 4 painéis e lista de filmes com filtros e paginação, todos com testes.
- O bundle inicial passou do budget de 500 kB por causa do CSS completo do Bootstrap. O agente trocou para
  importar só os módulos SCSS usados (438 kB) e silenciou os avisos de depreciação do Sass vindos do Bootstrap.
- Problemas encontrados nos testes e corrigidos: o `select` com Signal Forms escuta o evento `input`
  (o teste disparava só `change`); aviso NG0956 do `@for` da paginação (trocado para `track $index`);
  aviso NG0912 de stubs sem selector no teste do `AppComponent`.
- Resultado final: 45 testes passando, build sem avisos.

Ver também a seção "Decisões de implementação" abaixo.

---

## Decisões de implementação

- **Dados com `rxResource`** (Angular 22): cada painel/página controla seus estados de carregando/erro via signals,
  e a troca de parâmetros cancela a requisição anterior.
- **`MoviesService` com `@Service()`** (Angular 22) e URL base em um `InjectionToken` (fácil de trocar em teste).
- **Signal Forms** (`@angular/forms/signals`) para a busca por ano e para os filtros da lista.
- **Reutilizáveis apenas onde há repetição real:**
  - `PanelComponent` (shared): card com título + estados de carregando/erro, usado pelos 4 painéis.
  - `PaginationComponent` (shared): paginação genérica com `model()` para a página atual.
  - `ProducerIntervalTableComponent` (dashboard): a mesma tabela é usada para *Maximum* e *Minimum*.
- **Não extraídos de propósito:** header e menu lateral (ficam no `AppComponent`, são pequenos e únicos),
  tabelas de cada painel (cada uma tem colunas próprias).

---

## Estimativa geral

- **Escopo produzido:** aproximadamente 2.000 linhas distribuídas em 30 arquivos, em um projeto Angular.
- **Tempo total:** aproximadamente 30 minutos, considerando a elaboração dos prompts e a execução das tarefas pela IA.
- **Custo total de API:** **US$ 4,23** como valor de referência, com uma faixa indicativa de **US$ 2,80 a US$ 10,80** para uma execução equivalente com modelos de API.

> A estimativa considera não apenas os prompts registrados, mas também o processamento provável do agente durante a análise do projeto, geração e revisão do código, execução de testes e correções. O valor de US$ 2,00 é uma estimativa central, não um consumo medido. O custo real depende do volume de contexto enviado em cada chamada, das respostas, do uso de cache e de eventuais chamadas adicionais de ferramentas. A soma dos custos simulados nas interações individuais é uma estimativa parcial e não representa, isoladamente, todo o trabalho de implementação.
