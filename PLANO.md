# Plano de trabalho – MP2 (Minecraft)

Prazo de entrega: **6 dez, 23:59** (repo + relatório ≤ 1500 palavras). Apresentação: 7 dez.
Avaliação: 20% produto · 50% desafios técnicos · 10% apresentação · 20% relatório.

## 0. Decisões a fechar primeiro
- **Fonte de dados** (validar CORS e formato com um `fetch` antes de avançar):
  - *PrismarineJS `minecraft-data`* (JSON estático via jsDelivr/GitHub: items, blocks, entities, recipes, biomes) – principal candidata: estável, sem chave, CORS ok.
  - *Crafatar / mc-heads.net* – imagens (skins, avatares) para uma secção extra de jogadores.
  - *Minecraft Wiki (MediaWiki API)* – opcional, texto/descrição de blocos e mobs.
  - Evitar APIs que exijam chave (Hypixel) ou sem CORS (Mojang direto).
- **Tema da app**: "Enciclopédia/Crafting guide" – listagem de blocos/itens/mobs, detalhe com receitas.
- **Stack**: Vite + React + TypeScript, React Router, TanStack Query, Zustand, Tailwind (ou CSS Modules), deploy Vercel/Netlify/GitHub Pages.

## 1. Setup do projeto
- `npm create vite@latest` (react-ts) no repo `tdw-mp2-goncalo-sousa`; `.gitignore`, ESLint, Prettier.
- Instalar dependências; configurar Tailwind, alias de imports, `QueryClientProvider`, `RouterProvider`.
- Estrutura de pastas: `src/{api,components,features,hooks,pages,routes,store,styles,types,utils}`.
- Primeiro commit + README inicial. **Commits pequenos e incrementais** (é critério de avaliação).

## 2. Camada de dados
- `src/api/`: funções de fetch tipadas + tipos TS (Item, Block, Entity, Recipe).
- Hooks TanStack Query: `useItems`, `useItem(id)`, `useEntities`, `useRecipes`… com `staleTime` alto (dados estáticos).
- Seleção de versão do jogo (ex.: 1.20) como constante/estado.

## 3. Requisitos mínimos (obrigatórios)
| Requisito | Implementação |
|---|---|
| Dados dinâmicos externos | Hooks sobre minecraft-data |
| Aspeto temático | Estética voxel: fonte pixel (Press Start 2P / Minecraftia), paleta terra/pedra/relva, ícones/texturas dos itens, bordas "blocky" |
| Página de listagem | `/items` (grelha de cartões) e `/mobs` |
| Página(s) de detalhe | `/items/:id` (propriedades + receitas + usado em), `/mobs/:id` |
| Página estática | `/about` (projeto, fontes, créditos, aviso Mojang) |
| Navegação com URL | React Router, layout com navbar, 404 |
| Interação guardada no URL | Pesquisa, filtro (categoria/stack size), ordenação e página via `useSearchParams` (`?q=&sort=&cat=&page=`) |
| Loading + erro em todas as páginas com dados | Componentes `<Loading/>` (skeletons) e `<ErrorState retry/>` |
| Publicação pública | Deploy + URL no README e relatório |

## 4. Extras técnicos (50% da nota – escolher por prioridade)
1. **Paginação ou infinite scroll** (`useInfiniteQuery`) na listagem.
2. **Error Boundary** global + por rota.
3. **Estado do browser com Zustand**: favoritos, tema claro/escuro, lista de "craftados recentemente" (com `persist` em localStorage).
4. **Página de favoritos** e comparador de itens.
5. **Mini design system**: tokens (cores, espaçamento, tipografia) + componentes base (Button, Card, Badge, Input, Skeleton), opcionalmente Storybook.
6. **Autenticação** (se houver tempo): Firebase/Supabase Auth com página protegida (ex.: "A minha coleção"), rotas protegidas com React Router.
7. Acessibilidade e responsividade (mobile first), `prefetch` no hover, lazy loading de rotas (`React.lazy`).

## 5. Ordem de execução sugerida (do essencial ao opcional)
1. Setup + deploy "hello world" (cedo, para não ficar para o fim).
2. API + listagem com loading/erro.
3. Detalhe + navegação + 404.
4. Pesquisa/filtros/ordenação no URL.
5. Página About + tema visual completo.
6. Zustand (favoritos/tema) + paginação/infinite scroll + error boundary.
7. Extras restantes conforme o tempo (design system, auth, Storybook).
8. Revisão final: README, limpeza, Lighthouse, partilhar repo com os docentes.

## 6. Relatório (≤ 1500 palavras)
Estrutura: identificação + URL do repo · projeto e temática · design/estrutura · estratégia técnica · decisões/desafios/soluções · **uso de IA (o que produziu, o que alteraste, onde errou)** · obstáculos não resolvidos · conclusões.
Ir anotando decisões e problemas ao longo do desenvolvimento para não escrever tudo no fim.

## 7. Preparação da apresentação (7 dez)
- Conseguir explicar **qualquer ficheiro e decisão** (código que não se sabe explicar é penalizado).
- Preparar demo a partir da última versão do repo; ensaiar o fluxo: listagem → filtro via URL → detalhe → favoritos.
- Saber explicar bugs conhecidos e como os corrigir.

## 8. Checklist de entrega
- [ ] Repo `tdw-mp2-goncalo-sousa` partilhado com os docentes
- [ ] App publicada e URL no README
- [ ] Credenciais/URLs adicionais partilhados (se houver auth/chaves)
- [ ] Relatório entregue
- [ ] Último commit = versão a apresentar
