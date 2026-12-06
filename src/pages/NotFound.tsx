import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div>
      <h1 className="text-2xl font-bold">404 — Página não encontrada</h1>
      <Link to="/" className="text-grass underline">Voltar ao início</Link>
    </div>
  )
}
