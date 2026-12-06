interface Props {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

const btn = 'rounded border-2 border-stone/40 px-3 py-1 enabled:hover:border-grass disabled:opacity-40'

export default function Pagination({ page, totalPages, onPageChange }: Props) {
  return (
    <nav aria-label="Paginação" className="mt-6 flex items-center justify-center gap-4">
      <button className={btn} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Anterior
      </button>
      <span className="text-sm">Página {page} de {totalPages}</span>
      <button className={btn} disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Seguinte
      </button>
    </nav>
  )
}
