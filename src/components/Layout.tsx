import { NavLink, Outlet } from 'react-router-dom'
import ItemImage from './ItemImage'

const links = [
  { to: '/', label: 'Início' },
  { to: '/items', label: 'Itens' },
  { to: '/about', label: 'Sobre' },
]

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b-8 border-dirt bg-obsidian">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <NavLink to="/" className="mr-4 flex items-center gap-3 font-pixel text-sm text-grass">
            <ItemImage name="grass_block" className="h-8 w-8" />
            Minecraft Codex
          </NavLink>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `font-pixel text-xs ${isActive ? 'text-gold' : 'text-stone-300 hover:text-white'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t-4 border-black bg-obsidian py-4 text-center text-xs text-stone">
        Projeto académico · Não afiliado à Mojang ou à Microsoft
      </footer>
    </div>
  )
}
