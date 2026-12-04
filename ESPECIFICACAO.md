# Especificação do Projeto – Golden Raspberry Awards (Pior Filme)

> Fonte: `Avaliacao-Front-End.pdf`. Este arquivo é a **fonte de verdade operacional** do projeto.
> Em caso de dúvida, o PDF prevalece. Regras de código: ver `AGENTS.md`.
> Contrato real da API (OpenAPI + respostas de exemplo): `api-docs.md` — prevalece sobre o PDF em detalhes de API.

## 1. Objetivo

SPA Angular para consultar indicados e vencedores da categoria **Pior Filme** do Golden Raspberry Awards,
consumindo a API `https://challenge.outsera.tech/api/movies`.

- OpenAPI: https://challenge.outsera.tech/v3/api-docs
- Swagger UI: https://challenge.outsera.tech/swagger-ui/index.html

## 2. Stack (já existente no repositório)

- Angular 22 (standalone, signals, OnPush por padrão, controle de fluxo nativo)
- Testes: Vitest + jsdom (`npm test`)
- Estilos: SCSS; formatação: Prettier
- **Bootstrap 5.3.9** (somente SCSS, importando só os módulos usados em `src/styles.scss`; **sem** JS do Bootstrap e **sem** ng-bootstrap)
  - Motivo: o CSS completo estourava o budget de 500 kB do bundle inicial. Os avisos de depreciação do Sass
    vindos do Bootstrap são silenciados em `angular.json` (`stylePreprocessorOptions.sass.silenceDeprecations`)
  - Tema: `$primary: #0a58ca` (contraste AA)
  - Classes a usar: `card`, `table table-bordered table-striped table-sm`, `table-responsive`, `form-control`, `form-select`, `btn btn-primary`, `pagination`/`page-item`/`page-link`
- Nenhuma outra biblioteca de UI externa, a não ser que seja aprovada

## 3. Layout geral (Anexos 1 e 2)

- **Header** fixo no topo, fundo escuro, texto claro: `Frontend Filmes Test`.
- **Menu lateral** à esquerda (fundo claro) com links: `Dashboard` e `List`. O link ativo fica destacado.
- **Área de conteúdo** à direita.
- Rotas:
  - `/dashboard` → Dashboard (rota padrão; `''` redireciona para `/dashboard`)
  - `/list` → Lista de filmes
  - Ambas com **lazy loading** (`loadComponent`).

## 4. View 1 – Dashboard (Anexo 1)

Grade de painéis (cards Bootstrap), cada um com título e tabela. Em telas largas fica 2x2, como no anexo.

**Grade adaptativa (CSS Grid, não o grid do Bootstrap):** o card tem largura mínima fixa e a grade decide
quantos cabem por linha, com **no máximo 2 colunas**:

```scss
.dashboard-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(max(28rem, calc(50% - 0.5rem)), 1fr));
}
```

- `28rem` (~450px) é o mínimo para a tabela de produtores (4 colunas) não quebrar.
- O `max(..., 50%)` impede 3 ou 4 cards por linha em monitores largos.
- Em 768px (menos o menu lateral, ~600px úteis) → 1 coluna.

| # | Painel (título)                                         | Endpoint                                         | Colunas                                                    |
|---|---------------------------------------------------------|--------------------------------------------------|------------------------------------------------------------|
| 1 | `List years with multiple winners`                      | `GET /api/movies/yearsWithMultipleWinners`       | Year, Win Count                                            |
| 2 | `Top 3 studios with winners`                            | `GET /api/movies/studiosWithWinCount`            | Name, Win Count (**apenas os 3 primeiros** por `winCount` desc) |
| 3 | `Producers with longest and shortest interval between wins` | `GET /api/movies/maxMinWinIntervalForProducers` | Duas tabelas: **Maximum** e **Minimum** – Producer, Interval, Previous Year, Following Year |
| 4 | `List movie winners by year`                            | `GET /api/movies/winnersByYear?year={ano}`       | Id, Year, Title                                            |

Painel 2: a API devolve **todos** os estúdios (28 no exemplo). O front ordena por `winCount` desc e pega os 3 primeiros
(não confiar na ordem da resposta). `min`/`max` do painel 3 são arrays e podem ter mais de um produtor → renderizar todas as linhas.

Painel 4: campo numérico `Search by year` + botão de busca (ícone de lupa, com `aria-label`).
A busca só é disparada ao clicar no botão / pressionar Enter. Antes da busca a tabela mostra só o cabeçalho.

Dados reais atuais da API (ver `api-docs.md`; úteis como fixtures de teste):
- Anos: 1986 → 2, 1990 → 2, 2015 → 2
- Estúdios (top 3): Columbia Pictures 7, Paramount Pictures 6, Warner Bros. 5 (o anexo mostra Columbia 6 — dados mudaram)
- Máximo: Matthew Vaughn, 13, 2002, 2015 · Mínimo: Joel Silver, 1, 1990, 1991
- `winnersByYear?year=2018` → `[{ id: 197, year: 2018, title: "Holmes & Watson", ... }]`

## 5. View 2 – Lista de filmes (Anexo 2)

Título: `List movies`. Tabela com colunas: **ID | Year | Title | Winner?**

- **Filtro por ano**: input `Filter by year` no cabeçalho da coluna Year.
- **Filtro por vencedor**: select no cabeçalho da coluna Winner? com as opções `Yes/No` (todos), `Yes`, `No`.
- Coluna Winner? exibe `Yes` / `No`.
- **Paginação** no rodapé, centralizada: `«` (primeira), `‹` (anterior), números das páginas (atual destacada), `›` (próxima), `»` (última).
- Paginação feita **no servidor** (`page`, `size`). Tamanho de página: 15 (conforme anexo).
- Alterar um filtro volta para a página 0.

Endpoint: `GET /api/movies?page={n}&size={n}&winner={true|false}&year={ano}`
- `page` (0-based) e `size` são **obrigatórios**; `winner` e `year` são opcionais (omitir o parâmetro quando o filtro estiver vazio/"Yes/No").
- Página fora do intervalo retorna `content: []` e `empty: true` → tratar como estado vazio.

Outro endpoint disponível (não exigido pelo teste): `GET /api/movies/{id}` → `Movie` (404 se não existir).

## 6. Contratos da API (modelos TypeScript)

```ts
interface Movie { id: number; year: number; title: string; studios: string[]; producers: string[]; winner: boolean; }

interface Page<T> {
  content: T[];
  totalElements: number; totalPages: number;
  number: number; size: number; numberOfElements: number;
  first: boolean; last: boolean; empty: boolean;
  pageable: { pageNumber: number; pageSize: number; offset: number; paged: boolean; unpaged: boolean; sort: Sort };
  sort: Sort;
}
interface Sort { empty: boolean; sorted: boolean; unsorted: boolean; }

interface YearsWithMultipleWinners { years: { year: number; winnerCount: number }[]; }
interface StudiosWithWinCount     { studios: { name: string; winCount: number }[]; }
interface ProducerInterval { producer: string; interval: number; previousWin: number; followingWin: number; }
interface MaxMinWinInterval { min: ProducerInterval[]; max: ProducerInterval[]; }
// GET /api/movies/winnersByYear?year=X → Movie[] (array, confirmado no OpenAPI; o PDF mostrava objeto único)

interface ApiError { status: string; timestamp: string; message: string; } // corpo de 400/404/500
```

Base URL: `https://challenge.outsera.tech/api/movies` — definir em um único lugar (ex.: token/const no service).
Usar só os campos que a UI precisa nos models; não é obrigatório tipar `pageable`/`sort` se não forem usados.

## 7. Requisitos funcionais (checklist)

- [x] RF01 – Menu com links para Dashboard e List
- [x] RF02 – Painel: anos com mais de um vencedor
- [x] RF03 – Painel: top 3 estúdios com mais vitórias
- [x] RF04 – Painel: produtores com maior e menor intervalo entre vitórias (2 tabelas)
- [x] RF05 – Painel: vencedores por ano via campo de busca
- [x] RF06 – Lista de filmes paginada
- [x] RF07 – Filtro por ano na lista
- [x] RF08 – Filtro por vencedor na lista
- [x] RF09 – Testes unitários de **todas** as funcionalidades (services, componentes, filtros, paginação, busca)

## 8. Requisitos não funcionais (checklist)

- [ ] RNF01 – Responsivo, mínimo **768x1280** (implementado; **falta validar no navegador** em 768px):
  - [x] Dashboard com grade `auto-fit` (seção 4): máx. 2 colunas, card com mín. ~28rem; em 768px fica 1 coluna
  - [x] Todas as tabelas dentro de `.table-responsive` (rolagem horizontal em vez de quebrar o layout)
  - [x] Cor primária escurecida para `#0a58ca` via `$primary` no SCSS (contraste ~6.4:1 em branco)
- [x] RNF02 – Qualidade de código: legibilidade, lógica, indentação (Prettier)
- [ ] RNF03 – Boas práticas (ver `AGENTS.md`: standalone, signals, `inject()`, `input()/output()`, sem `any`, acessibilidade WCAG AA / AXE) — **falta rodar AXE** no navegador
- [x] RNF04 – Documentação: `README.md` com instruções para instalar, rodar, testar e buildar
- [ ] RNF05 – Código em repositório git público (GitHub/GitLab/Bitbucket)

## 9. Uso de IA (obrigatório e avaliado)

- [x] O repositório deve conter **registro das interações com o agente** (logs, lista de prompts/skills ou histórico).
  - `docs/ai/PROMPTS.md` (prompts usados em ordem, com resumo do resultado de cada um). Manter atualizado.
- O código gerado é avaliado como numa revisão de código comum.

## 10. Estados de UI (boas práticas)

Todos os painéis e a lista devem tratar: **carregando**, **erro** (mensagem amigável) e **vazio** (ex.: "No results").

## 11. Estrutura de pastas

```
src/app/
  app.component.*      # header + menu lateral + router-outlet
  core/
    models/            # interfaces da API
    services/          # MoviesService (HttpClient)
  features/
    dashboard/         # página + components/ (4 painéis + tabela de intervalos)
    movie-list/        # página com filtros + paginação
  shared/
    components/
      panel/           # card com título + estados carregando/erro
      pagination/      # paginação reutilizável
src/testing/           # mocks de teste (fora do build da aplicação)
```

### Convenção de nomes de arquivos (convenção antiga do Angular, com sufixo de tipo)

| Tipo        | Arquivo                                   | Classe / símbolo         |
|-------------|-------------------------------------------|--------------------------|
| Componente  | `movie-list.component.ts` / `.html` / `.scss` / `.spec.ts` | `MovieListComponent` |
| Service     | `movies.service.ts`                       | `MoviesService`          |
| Model       | `movie.model.ts`                          | `Movie`                  |
| Pipe        | `yes-no.pipe.ts`                          | `YesNoPipe`              |
| Directive   | `foo.directive.ts`                        | `FooDirective`           |
| Guard / Interceptor / Resolver | `auth.guard.ts`, `api.interceptor.ts`, `x.resolver.ts` | função `authGuard` etc. |
| Rotas       | `dashboard.routes.ts`                     | `DASHBOARD_ROUTES`       |

Os schematics do `angular.json` já estão configurados para gerar com esses sufixos (`ng g c`, `ng g s` etc.).
O componente raiz segue a mesma regra: `app.component.ts` → `AppComponent`.

## 12. Pendências / pontos a confirmar

- ~~Paths dos endpoints~~ → resolvido: todos sob `/api/movies/...` (ver `api-docs.md`).
- ~~Formato de `/winnersByYear`~~ → resolvido: retorna array.
- A rede local bloqueia `challenge.outsera.tech` (proxy corporativo). Testes unitários devem usar
  `HttpTestingController` com as fixtures de `api-docs.md`; validar em navegador numa rede liberada.

## 13. Definição de pronto

`npm test` passa · `npm run build` sem erros/avisos · checklists das seções 7, 8 e 9 completos · layout conforme anexos 1 e 2.
