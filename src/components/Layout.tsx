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
      <header className="sticky top-0 z-10 border-b border-white/10 bg-ink/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-2 px-4 py-3">
          <NavLink to="/" className="mr-4 flex items-center gap-3 font-pixel text-sm text-grass">
            <ItemImage name="diamond_pickaxe" className="h-8 w-8" />
            Minecraft Codex
          </NavLink>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm transition ${
                  isActive ? 'bg-white/10 text-gold' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-white/10 py-5 text-center text-xs text-stone">
        Projeto académico · Não afiliado à Mojang ou à Microsoft
      </footer>
    </div>
  )
}
