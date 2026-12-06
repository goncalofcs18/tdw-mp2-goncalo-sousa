import { SORT_OPTIONS, STACK_OPTIONS, type ItemQuery } from '@/utils/items'

interface Props {
  query: ItemQuery
  onChange: (changes: Partial<ItemQuery>) => void
}

const stackLabel = (s: string) => (s === '1' ? 'Não empilha (1)' : `Empilha até ${s}`)

export default function ItemFilters({ query, onChange }: Props) {
  return (
    <div className="mb-4 space-y-2">
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={query.q}
          onChange={(e) => onChange({ q: e.target.value })}
          placeholder="Pesquisar item…"
          aria-label="Pesquisar item"
          className="field min-w-48 flex-1"
        />
        <select
          value={query.stack}
          onChange={(e) => onChange({ stack: e.target.value })}
          aria-label="Filtrar por tamanho de stack"
          className="field"
        >
          <option value="">Qualquer stack</option>
          {STACK_OPTIONS.map((s) => (
            <option key={s} value={s}>{stackLabel(s)}</option>
          ))}
        </select>
        <select
          value={query.sort}
          onChange={(e) => onChange({ sort: e.target.value as ItemQuery['sort'] })}
          aria-label="Ordenar"
          className="field"
        >
          {Object.entries(SORT_OPTIONS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>
      <p className="text-xs text-stone">
        Stack = quantas unidades do item cabem num único slot do inventário (64, 16 ou 1 se não empilhar).
      </p>
    </div>
  )
}
