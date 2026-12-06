import { SORT_OPTIONS, STACK_OPTIONS, type ItemQuery } from '@/utils/items'

interface Props {
  query: ItemQuery
  onChange: (changes: Partial<ItemQuery>) => void
}

const field = 'rounded border-2 border-stone/40 bg-night px-2 py-1 text-stone-100'

export default function ItemFilters({ query, onChange }: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-3">
      <input
        type="search"
        value={query.q}
        onChange={(e) => onChange({ q: e.target.value })}
        placeholder="Pesquisar item…"
        aria-label="Pesquisar item"
        className={`${field} flex-1 min-w-48`}
      />
      <select
        value={query.stack}
        onChange={(e) => onChange({ stack: e.target.value })}
        aria-label="Filtrar por tamanho de stack"
        className={field}
      >
        <option value="">Qualquer stack</option>
        {STACK_OPTIONS.map((s) => (
          <option key={s} value={s}>Stack {s}</option>
        ))}
      </select>
      <select
        value={query.sort}
        onChange={(e) => onChange({ sort: e.target.value as ItemQuery['sort'] })}
        aria-label="Ordenar"
        className={field}
      >
        {Object.entries(SORT_OPTIONS).map(([key, label]) => (
          <option key={key} value={key}>{label}</option>
        ))}
      </select>
    </div>
  )
}
