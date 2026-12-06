import { useSearchParams } from 'react-router-dom'
import ErrorState from '@/components/ErrorState'
import ItemCard from '@/components/ItemCard'
import ItemFilters from '@/components/ItemFilters'
import Loading from '@/components/Loading'
import Pagination from '@/components/Pagination'
import { useItems } from '@/hooks/useItems'
import { parseItemQuery, queryItems, type ItemQuery } from '@/utils/items'

export default function Items() {
  const [params, setParams] = useSearchParams()
  const query = parseItemQuery(params)
  const { data, isPending, isError, error, refetch } = useItems()

  const result = data ? queryItems(data, query) : null

  // Só guarda no URL o que difere do default; mudar filtros volta à página 1
  const update = (changes: Partial<ItemQuery>) => {
    const next = { ...query, ...changes }
    if (!('page' in changes)) next.page = 1
    const out = new URLSearchParams()
    if (next.q) out.set('q', next.q)
    if (next.stack) out.set('stack', next.stack)
    if (next.sort !== 'name-asc') out.set('sort', next.sort)
    if (next.page > 1) out.set('page', String(next.page))
    setParams(out, { replace: 'q' in changes })
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Itens</h1>
      <ItemFilters query={query} onChange={update} />

      {isPending && <Loading />}
      {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}
      {result && (
        <>
          <p className="mb-3 text-sm text-stone">{result.total} itens</p>
          {result.total === 0 ? (
            <p>Nenhum item encontrado.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {result.items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </ul>
          )}
          <Pagination page={result.page} totalPages={result.totalPages} onPageChange={(page) => update({ page })} />
        </>
      )}
    </section>
  )
}
