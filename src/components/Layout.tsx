import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Início' },
  { to: '/items', label: 'Itens' },
  { to: '/about', label: 'Sobre' },
]

export default function Layout() {
  return (
    <div className="min-h-screen">
      <header className="border-b-4 border-dirt bg-obsidian">
        <nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
          <span className="font-bold text-grass">Minecraft Codex</span>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? 'text-grass' : 'text-stone-300 hover:text-white')}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
