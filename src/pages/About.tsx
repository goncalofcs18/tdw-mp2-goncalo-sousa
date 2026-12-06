import { GAME_VERSION } from '@/api/minecraft'

const stack = ['React 19 + TypeScript', 'Vite', 'React Router', 'TanStack Query', 'Zustand', 'Tailwind CSS']

export default function About() {
  return (
    <article className="panel max-w-3xl space-y-6 p-6">
      <h1 className="text-lg text-grass">Sobre o projeto</h1>

      <section className="space-y-2">
        <h2 className="text-sm text-gold">O que é</h2>
        <p className="text-stone-300">
          O Minecraft Codex é uma aplicação web para consultar os itens do Minecraft (versão {GAME_VERSION}): pesquisar,
          filtrar, ordenar e ver as receitas de crafting. Foi desenvolvido no Mini Projeto 2 de Tecnologias e
          Desenvolvimento Web.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-sm text-gold">Fontes de dados</h2>
        <ul className="list-inside list-disc space-y-1 text-stone-300">
          <li>
            <a className="text-grass underline" href="https://github.com/PrismarineJS/minecraft-data">
              PrismarineJS/minecraft-data
            </a>{' '}
            — itens e receitas.
          </li>
          <li>
            <a className="text-grass underline" href="https://github.com/PrismarineJS/minecraft-assets">
              PrismarineJS/minecraft-assets
            </a>{' '}
            — texturas dos itens.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-sm text-gold">Tecnologias</h2>
        <ul className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <li key={s} className="rounded-md border border-white/10 bg-black/30 px-2 py-1 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <p className="text-xs text-stone">
        Minecraft é uma marca da Mojang Studios. A ilustração de fundo é arte do Minecraft © Mojang Studios. Este projeto
        é académico e não é afiliado à Mojang nem à Microsoft.
      </p>
    </article>
  )
}
