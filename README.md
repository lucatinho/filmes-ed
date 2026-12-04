# Golden Raspberry Awards – Pior Filme

Interface em Angular para consultar os indicados e vencedores da categoria **Pior Filme** do
Golden Raspberry Awards, usando a API `https://challenge.outsera.tech/api/movies`.

- **Dashboard** (`/dashboard`): anos com mais de um vencedor, top 3 estúdios, produtores com maior e
  menor intervalo entre vitórias e busca de vencedores por ano.
- **Lista de filmes** (`/list`): tabela paginada no servidor, com filtros por ano e por vencedor.

## Requisitos

- Node.js 20.19+ (ou 22.12+ / 24+)
- npm 10+

## Como rodar

```bash
npm install
npm start
```

Acesse `http://localhost:4200/`.

## Testes

```bash
npm test                  # modo watch
npx ng test --watch=false # execução única (CI)
```

Os testes usam Vitest + jsdom. Nenhum teste acessa a API real: o service é testado com
`HttpTestingController` e os componentes com um mock do `MoviesService` (`src/testing/`).

## Build

```bash
npm run build
```

Os arquivos são gerados em `dist/filmes-ed/`.

## Tecnologias e decisões

- **Angular 22**: componentes standalone, signals, `rxResource` para carregar dados,
  Signal Forms (`@angular/forms/signals`) nos campos de busca e filtros, rotas com lazy loading.
- **Bootstrap 5.3** (só SCSS, sem o JS): apenas os módulos usados são importados em `src/styles.scss`.
  A cor primária foi escurecida (`#0a58ca`) para atender o contraste WCAG AA.
- **Responsividade**: os cards do dashboard usam CSS Grid com `auto-fit` (máximo de 2 colunas,
  largura mínima de ~28rem). Em 768px eles ficam empilhados. As tabelas usam `.table-responsive`.
- **Acessibilidade**: link "Skip to main content", `aria-current` no menu e na paginação, labels em
  todos os campos, mensagens de carregando/erro com `role="status"`/`role="alert"`.

## Estrutura

```
src/app/
  core/
    models/       # tipos da API
    services/     # MoviesService (HttpClient)
  features/
    dashboard/    # página + 4 painéis
    movie-list/   # lista com filtros e paginação
  shared/
    components/   # PanelComponent e PaginationComponent (reutilizáveis)
src/testing/      # mocks usados nos testes
```

## Documentação do projeto

- `ESPECIFICACAO.md`: requisitos do teste e checklists.
- `api-docs.md`: contrato da API (OpenAPI e exemplos de resposta).
- `docs/ai/PROMPTS.md`: registro das interações com o agente de IA.
