# Guia da apresentação — Minecraft Codex

> Ficheiro pessoal, **não está commitado**. Lê-o com calma antes de amanhã (7 dez) e depois abre o código ao lado para confirmares cada ponto.

## 0. O que o guião diz que interessa

- **Avaliação:** 20% produto · **50% desafios técnicos** · 10% apresentação e defesa · 20% relatório.
- A apresentação faz-se **a partir da última versão do repositório**. Antes de apresentar: `git pull`, `npm install`, `npm run dev` a funcionar, e o site do Netlify aberto.
- **"Código que não saibas explicar é penalizado."** "Foi a IA que escreveu" é a resposta errada. Vão-te pedir para explicar qualquer parte e justificar qualquer decisão.
- **Um bug na apresentação é da tua responsabilidade.** O que conta é saberes explicar porque acontece e como o corrigirias (há uma lista de bugs conhecidos na secção 7).
- Tens de ter entregue: repositório partilhado com os docentes, URL público, relatório (máx. 1500 palavras).

### Checklist antes de apresentar
- [ ] `git status` limpo e `git push` feito (o repo no GitHub é a versão oficial).
- [ ] O Netlify publicou o último commit (abre o site numa janela anónima).
- [ ] Testaste num link direto, por exemplo `/items?q=sword&sort=name-desc`.
- [ ] Sabes abrir os ficheiros principais no editor sem procurar.
- [ ] Relatório entregue e repositório partilhado.

## 1. A app em 30 segundos (para começares)

"O Minecraft Codex é uma enciclopédia de crafting do Minecraft. Vai buscar os itens e as receitas a uma API pública, permite pesquisar, filtrar e ordenar, mostra o detalhe de cada item com as receitas e onde é usado, e guarda favoritos. Os filtros ficam no URL, por isso qualquer pesquisa é um link partilhável. Está publicada no Netlify."

Números úteis: **1254 itens** (versão 1.20.2) · **729 itens com receita** · **24 itens por página** · cerca de **2000 linhas** de código em `src/`.

## 2. Roteiro da demo (5 a 7 minutos)

1. **Home** (`/`): hero e itens em destaque. Mostra que os dados vêm da API.
2. **Listagem** (`/items`): escreve "sword" na pesquisa → o **URL muda** para `?q=sword`. Muda a ordenação e o filtro de stack. Copia o link e abre-o noutro separador: o resultado é igual (requisito do guião: interação guardada no URL).
3. **Paginação:** limpa a pesquisa, vai para a página 2 e mostra `?page=2`.
4. **Detalhe** (`/items/797`, a Diamond Sword): textura, receita em grelha, "Usado em". Clica num ingrediente (diamante) → navega para o detalhe dele. Usa o "← Voltar aos itens": volta à listagem **com os filtros que tinhas**.
5. **Favoritos:** marca uma estrela, mostra o contador na navbar, abre `/favorites`, recarrega a página (continuam lá).
6. **Estados:** abre `/items/99999` ("Item não encontrado") e `/qualquer-coisa` (404). Se quiseres mostrar o erro: no DevTools → Network → Offline, recarrega `/items` → aparece o ecrã de erro com "Tentar de novo".
7. **Sobre** e fecha com o `git log --oneline` para mostrar o histórico de commits incremental.

## 3. Como a app funciona (mapa mental)

```
index.html → src/main.tsx
   QueryClientProvider (TanStack Query)
     BrowserRouter (React Router)
       Routes → Layout (navbar + ErrorBoundary + <Outlet/>)
                 ├─ /            Home
                 ├─ /items       Items
                 ├─ /items/:id   ItemDetail
                 ├─ /favorites   Favorites
                 ├─ /about       About
                 └─ *            NotFound
```

**Três tipos de estado, cada um no seu sítio** (o guião valoriza isto):

| Tipo | Onde vive | Exemplo |
|---|---|---|
| Dados do servidor | TanStack Query (cache) | itens, receitas, mapa de texturas |
| Estado partilhável da vista | URL (`useSearchParams`) | pesquisa, stack, ordenação, página |
| Estado do browser | Zustand + `localStorage` | favoritos |

**Fluxo da listagem:** o URL é a fonte da verdade. `parseItemQuery(params)` lê e valida o URL → `useItems()` dá a lista completa → `queryItems(data, query)` filtra, ordena e pagina → a página desenha. Quando o utilizador mexe num filtro, `update()` constrói um **URL novo** e o React Router volta a renderizar tudo com base nele.

## 4. Ficheiro a ficheiro

### Arranque e configuração
| Ficheiro | O que faz |
|---|---|
| `src/main.tsx` | Monta os providers (Query + Router) e define as rotas. As páginas são rotas filhas do `Layout`. |
| `vite.config.ts` | Plugins do React e do Tailwind; alias `@` → `src/`. |
| `tsconfig.app.json` | `paths: { "@/*": ["./src/*"] }` para os imports `@/...`. |
| `public/_redirects` | `/* /index.html 200`: o Netlify serve a app em qualquer rota (senão um link direto dá 404). |
| `src/index.css` | `@import 'tailwindcss'`, `@theme` (cores e fonte), fundo da floresta e classes reutilizáveis (`panel`, `btn`, `btn-primary`, `field`, `sky`, `ground`). |

### Dados
| Ficheiro | O que faz |
|---|---|
| `src/api/minecraft.ts` | `getJson(url)` (faz `fetch`, lança erro se `!res.ok`), `fetchItems`, `fetchRecipes` e `fetchTextureMap`. O mapa de texturas converte `items_textures.json` num objeto `{ nome → URL da imagem }`. |
| `src/hooks/useItems.ts`, `useRecipes.ts`, `useTextureMap.ts` | Cada um é um `useQuery` com `queryKey` próprio e `staleTime: Infinity`. |
| `src/types/minecraft.ts` | Tipos `Item`, `Recipe` e `RecipesByResult`. |

### Lógica pura
| Ficheiro | O que faz |
|---|---|
| `src/utils/items.ts` | `parseItemQuery` (lê e valida o URL) e `queryItems` (filtra → ordena → pagina). Sem React, fácil de testar. |
| `src/utils/recipes.ts` | `recipeIngredients` (ids dos ingredientes), `recipesFor` (receitas de um item) e `itemsUsing` (itens que usam um ingrediente). |

### Páginas
| Ficheiro | O que faz |
|---|---|
| `pages/Home.tsx` | Hero + 6 itens em destaque (por nome). |
| `pages/Items.tsx` | Listagem. Lê o URL, calcula o resultado e mostra loading/erro/lista/paginação. `update()` escreve o estado no URL. |
| `pages/ItemDetail.tsx` | Detalhe. `useParams` dá o `id`; mostra receitas e "Usado em"; trata "item não encontrado". |
| `pages/Favorites.tsx` | Filtra os itens pelos ids guardados na store. |
| `pages/About.tsx`, `NotFound.tsx` | Estáticas. |

### Componentes
| Ficheiro | O que faz |
|---|---|
| `Layout.tsx` | Navbar fixa, `NavLink` com estado ativo, contador de favoritos, `ErrorBoundary` com `key={pathname}` à volta do `<Outlet/>`. |
| `ItemCard.tsx` | Cartão-link para o detalhe; passa o URL atual em `state` para o botão "Voltar". |
| `ItemFilters.tsx` | Pesquisa, filtro de stack e ordenação (controlados pelo URL). |
| `Pagination.tsx` | Anterior/Seguinte (só apresentação, recebe `onPageChange`). |
| `ItemImage.tsx` | Mostra a textura pelo mapa; placeholder enquanto carrega; "?" se falhar. |
| `RecipeView.tsx` | Desenha a receita (grelha com forma, ou lista sem forma). |
| `FavoriteButton.tsx` | Estrela ligada à store (`aria-pressed`). |
| `Loading.tsx`, `ErrorState.tsx` | Estados reutilizáveis de carregamento e erro. |
| `ErrorBoundary.tsx` | Componente de classe que apanha erros de renderização. |

### Estado do browser
| Ficheiro | O que faz |
|---|---|
| `store/favorites.ts` | Store Zustand com `ids: number[]` e `toggle(id)`. O middleware `persist` guarda em `localStorage` (chave `minecraft-codex-favorites`). |

## 5. Conceitos que tens de saber explicar

- **TanStack Query.** `useQuery({ queryKey, queryFn })` faz o pedido e guarda o resultado em cache pela `queryKey`. Vários componentes que chamam `useItems()` partilham o mesmo pedido (só há **um** download). `isPending` = ainda sem dados; `isError`/`error` = falhou; `refetch()` = tentar de novo (o botão "Tentar de novo"). `staleTime: Infinity` = os dados nunca ficam "velhos", por isso não há novos pedidos (os dados do jogo não mudam).
- **`useSearchParams`.** É como um `useState`, mas guardado no URL. O estado sobrevive a recarregar a página e pode ser partilhado por link. Por isso `Items.tsx` **não** tem `useState` para os filtros.
- **`replace: 'q' in changes`.** Ao escrever na pesquisa o URL muda a cada letra; com `replace` não enche o histórico (o botão "Voltar" do browser não fica preso em 10 letras).
- **Só guardar no URL o que difere do defeito.** Mantém o link limpo (`/items` em vez de `/items?q=&sort=name-asc&page=1`).
- **Voltar à página 1 ao mudar um filtro.** Senão podias ficar na página 5 de um resultado que só tem 2 páginas.
- **Funções puras (`utils/`).** Recebem dados e devolvem dados, sem React. Separam a lógica da interface e podiam ser testadas isoladamente.
- **Layout route + `<Outlet/>`.** O `Layout` é uma rota sem caminho que envolve as outras; o `<Outlet/>` é onde a página da rota atual aparece. Assim a navbar não se repete em cada página.
- **`NavLink`.** Como `Link`, mas sabe se está ativo (`isActive`) para dar estilo. O `end` na rota `/` evita que "Início" fique sempre ativo.
- **Zustand `persist`.** Cria uma store global simples (sem Provider) e guarda-a em `localStorage`. Cada componente subscreve só o que precisa com um *selector* (`useFavorites(s => s.ids.includes(id))`), por isso só re-renderiza quando essa parte muda.
- **Error boundary.** Só pode ser um componente de **classe** (`getDerivedStateFromError` + `componentDidCatch`). Apanha erros **de renderização**. **Não** apanha erros em eventos (`onClick`), em código assíncrono nem erros de pedidos (esses tratam-se com o `isError` do Query). O `key={pathname}` faz o boundary recomeçar ao mudar de página.
- **`key` num componente.** Mudar a `key` obriga o React a destruir e recriar o componente (e o seu estado). Uso-o no `ItemImage` (`key={name}`) e no `ErrorBoundary` (`key={pathname}`).
- **Tailwind v4 e `@theme`.** Em `@theme` defino variáveis (`--color-grass`…) e o Tailwind gera as classes (`text-grass`, `bg-ink`…). As classes `panel`, `btn`… estão em `@layer components` com `@apply` para não repetir listas enormes de classes.
- **SPA e `_redirects`.** A app só tem um `index.html`; as rotas são feitas no browser. Se abres `/items` diretamente, o servidor procura esse ficheiro e não existe → 404. O `_redirects` diz "devolve sempre o `index.html`" e o React Router trata do resto.
- **CORS.** O browser só deixa a página ler respostas de outro domínio se esse domínio o permitir. `raw.githubusercontent.com` permite (`access-control-allow-origin: *`).

## 6. Decisões e porquê

| Decisão | Porquê | Alternativa |
|---|---|---|
| Vite + React (e não Next.js) | Simples, rápido; o guião sugere-o. | Next.js daria renderização no servidor. |
| Tudo no cliente | Os dados são ficheiros JSON estáticos; não há servidor meu. | Um backend/BFF. |
| Filtrar no cliente | Os 1254 itens já estão em memória; a pesquisa é instantânea. | Filtrar no servidor (só valeria com muitos mais dados). |
| URL para filtros | Link partilhável, sobrevive a recarregar, botão "Voltar" natural. | `useState` (perde-se ao recarregar). |
| Zustand para favoritos | Estado global pequeno com persistência pronta. | Context + `useReducer` (mais código). |
| `raw.githubusercontent` | O jsDelivr recusava o `recipes.json` (403, ficheiro grande). | Copiar os JSON para o meu repo. |
| Mapa de texturas | O nome da imagem nem sempre é o nome do item (438 casos). | Tentar vários nomes (foi a primeira versão e falhava). |
| Fonte de dados `minecraft-data` | Sem chave, CORS aberto, estável e completa. | A PokéAPI, etc. |
| Sem CI nem Vitest | Decisão minha por falta de tempo/prioridade (extras opcionais do guião). | GitHub Actions + Vitest. |

## 7. Limitações e bugs que conheço (e como corrigir)

Sê tu a dizê-los antes de alguém os encontrar. Mostra que sabes o código.

1. **`?stack=abc` não é validado.** `parseItemQuery` valida `sort` e `page`, mas aceita qualquer `stack`. Com `abc`, `Number('abc')` dá `NaN` e a lista fica vazia. *Correção:* aceitar só valores de `STACK_OPTIONS`, como já se faz com o `sort`.
2. **Página fora de intervalo.** Com `?page=99`, a lista mostra a última página mas o URL continua `page=99`. *Correção:* redirecionar/normalizar o URL.
3. **Sem *debounce* na pesquisa.** Cada letra volta a filtrar e ordenar 1254 itens. Funciona bem, mas num conjunto maior seria lento. *Correção:* `useDeferredValue` ou um debounce.
4. **Favoritos guardados por `id`.** Os ids mudam entre versões do jogo; se mudasse a versão, os favoritos apontariam para itens errados. *Correção:* guardar o `name` técnico (`diamond_sword`).
5. **URLs apontam para a branch `master` do GitHub.** Se o repositório mudar, os dados mudam sem eu fazer nada. *Correção:* fixar num commit ou *tag*.
6. **Imagens demoram a aparecer.** Todas esperam pelo mapa de texturas e depois vêm do GitHub. *Correção:* servir as texturas de uma CDN ou copiar as que preciso para `public/`.
7. **Algumas texturas pouco representativas** (a TNT mostra a face de baixo): é o que o mapa indica. *Correção:* escolher a face lateral.
8. **`GAME_VERSION` fixa** (`1.20.2`). *Correção:* torná-la uma opção na interface.
9. **Cálculo de `itemsUsing` e do mapa `itemsById` em cada render** do detalhe. *Correção:* `useMemo`.
10. **Sem testes automáticos nem CI.** Testei tudo à mão.
11. **O error boundary não apanha erros assíncronos nem de eventos.**

## 8. Perguntas prováveis (com respostas curtas)

**Porque é que o URL guarda os filtros?** Para o resultado ser partilhável por link, sobreviver a recarregar e o botão "Voltar" do browser funcionar. É um requisito do guião.

**Onde está o estado da pesquisa?** No URL. `Items.tsx` lê-o com `useSearchParams` e `parseItemQuery`, e escreve-o com `update()`. Não há `useState` para isso.

**Porque usaste TanStack Query em vez de `useEffect` + `fetch`?** Dá cache, estados de loading/erro prontos, partilha o mesmo pedido entre componentes e permite tentar de novo. Com `useEffect` teria de fazer tudo isso à mão.

**O que é `staleTime: Infinity`?** Diz que os dados nunca ficam desatualizados, por isso não volta a pedir. Faz sentido porque os dados do jogo são estáticos.

**O que acontece se a API falhar?** O `useQuery` devolve `isError`; a página mostra `ErrorState` com o erro e o botão "Tentar de novo", que chama `refetch()`.

**Qual a diferença entre o ErrorState e o ErrorBoundary?** O `ErrorState` trata de erros de pedidos (assíncronos). O `ErrorBoundary` apanha erros de renderização (bugs no código dos componentes).

**Como funcionam os favoritos?** Uma store Zustand com a lista de ids. O `persist` guarda-a em `localStorage`. O botão chama `toggle(id)`; o contador da navbar e a página `/favorites` leem a mesma store.

**Porque Zustand e não Context?** Menos código, sem Provider, e os componentes só re-renderizam quando muda a parte que usam. Já tem persistência pronta.

**Porque é que a estrela não está dentro do `Link` do cartão?** Um botão dentro de uma ligação não é HTML válido e clicar nele navegaria. Por isso é irmão do `Link`, posicionado por cima.

**Como sabes qual é a imagem de cada item?** Com um mapa nome → textura (`items_textures.json` do repositório `minecraft-assets`), carregado uma vez pelo `useTextureMap`.

**Como calculas "Usado em"?** `itemsUsing` percorre todas as receitas e guarda os itens cujas receitas têm esse ingrediente.

**Como funciona o "Voltar" com filtros?** O `ItemCard` passa `location.search` em `state` ao navegar; o detalhe lê-o de `location.state` e monta o link `/items` + essa query.

**Porque é que um link direto dava 404 no Netlify?** Porque é uma SPA e o servidor não conhece `/items`. O `_redirects` devolve sempre o `index.html`.

**Como foi o teu uso de git?** Commits pequenos, um por funcionalidade ou correção, com mensagens `tipo: descrição`. Mostra o `git log --oneline`.

**O que farias com mais tempo?** Autenticação, lista de mobs, validar `stack`, debounce na pesquisa, guardar favoritos pelo nome e testes automáticos.

## 9. Sobre a IA (o que dizer)

Diz a verdade, de forma curta e segura:

- "Usei o Claude Code ao longo do projeto. Escreveu a maior parte do código, e eu defini o tema, as funcionalidades e as prioridades, e aprovei cada commit." **(Ajusta ao que realmente fizeste.)**
- Cita **um erro concreto**: a primeira versão das imagens falhava em 438 itens e só foi corrigida quando reparei.
- Mostra que **percebes o código**: usa a secção 4 e 5 deste guia para explicar ficheiro a ficheiro.
- Se te perguntarem algo que não sabes: "não tenho a certeza, mas pelo que vejo aqui o código faz X, e testava Y para confirmar." É melhor do que inventar.

## 10. Comandos úteis na apresentação

```bash
npm install        # instalar dependências
npm run dev        # servidor local em http://localhost:5173
npm run build      # build de produção (verifica os tipos)
npm run lint       # análise estática
git log --oneline  # histórico de commits
```

Se te pedirem para mudar algo ao vivo, os sítios mais fáceis são: `PAGE_SIZE` em `src/utils/items.ts` (itens por página), `FEATURED` em `src/pages/Home.tsx` (itens em destaque), `SORT_OPTIONS` em `src/utils/items.ts` (opções de ordenação) e as cores em `@theme` no `src/index.css`.
