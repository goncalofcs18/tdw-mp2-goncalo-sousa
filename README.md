# Minecraft Codex

Enciclopédia de crafting do Minecraft (versão 1.20.2). Pesquisa os 1254 itens do jogo, vê como se fazem e descobre onde são usados.

**Aplicação publicada:** https://tdw-mp2-goncalo-sousa.netlify.app/

Projeto desenvolvido no Mini Projeto 2 (Módulo 2A) de Tecnologias e Desenvolvimento Web, por Gonçalo Sousa.

## Funcionalidades

- **Listagem de itens** com pesquisa por nome, filtro por tamanho de stack, ordenação e paginação. Todos os filtros ficam guardados no URL, por isso qualquer pesquisa pode ser partilhada como link (por exemplo, `/items?q=sword&sort=name-desc`).
- **Detalhe do item** com as propriedades, as receitas de crafting que o produzem (em grelha) e os itens onde é usado como ingrediente.
- **Favoritos** guardados no browser (`localStorage`), com página própria e contador na navbar.
- **Estados de loading e de erro** em todas as páginas que obtêm dados, e um error boundary para erros inesperados.
- **Navegação** com React Router, página 404 e página estática "Sobre".
- **Tema Minecraft:** fundo ilustrado, fonte pixel e painéis translúcidos.

## Tecnologias

- React 19 + TypeScript, com Vite
- React Router (navegação)
- TanStack Query (dados da API)
- Zustand (estado do browser: favoritos)
- Tailwind CSS v4 (estilos e tokens do tema)
- Netlify (deploy automático a cada push para `main`)

## Fontes de dados

- [PrismarineJS/minecraft-data](https://github.com/PrismarineJS/minecraft-data): itens e receitas.
- [PrismarineJS/minecraft-assets](https://github.com/PrismarineJS/minecraft-assets): texturas dos itens.

Não é necessária nenhuma chave de API.

## Como correr localmente

Requer Node.js 20.19 ou superior (ou 22.12 ou superior).

```bash
npm install
npm run dev
```

A aplicação fica disponível em http://localhost:5173.

Outros comandos:

```bash
npm run build     # build de produção (verifica os tipos e gera dist/)
npm run preview   # serve o build de produção localmente
npm run lint      # análise estática com oxlint
```

## Estrutura do projeto

```
src/
├── api/          acesso aos dados (fetch dos JSON)
├── components/   componentes reutilizáveis (cartões, filtros, paginação, layout…)
├── hooks/        hooks do TanStack Query (itens, receitas, texturas)
├── pages/        uma página por rota
├── store/        estado do browser com Zustand (favoritos)
├── types/        tipos TypeScript
└── utils/        lógica pura (filtro, ordenação e paginação; receitas)
```

## Decisões de arquitetura

O estado está separado por tipo:

- **Dados do servidor** → TanStack Query (`staleTime` infinito, porque os dados são estáticos).
- **Filtros, ordenação e página** → URL (`useSearchParams`).
- **Estado do browser** → Zustand com persistência.

O ficheiro `public/_redirects` faz com que o Netlify sirva a aplicação em qualquer rota, o que é necessário para os links partilháveis funcionarem quando abertos diretamente.
