import { Link } from 'react-router-dom'
import ErrorState from '@/components/ErrorState'
import ItemCard from '@/components/ItemCard'
import Loading from '@/components/Loading'
import { useItems } from '@/hooks/useItems'
import { useFavorites } from '@/store/favorites'

export default function Favorites() {
  const ids = useFavorites((s) => s.ids)
  const { data, isPending, isError, error, refetch } = useItems()

  const favorites = data?.filter((item) => ids.includes(item.id)) ?? []

  return (
    <section>
      <h1 className="mb-4 text-lg">Favoritos</h1>
      {isPending && <Loading />}
      {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}
      {data &&
        (favorites.length === 0 ? (
          <div className="panel space-y-3 p-6 text-center">
            <p className="text-slate-300">Ainda não tens favoritos. Marca um item com a estrela ☆ para o guardares aqui.</p>
            <Link to="/items" className="btn btn-primary">
              Explorar itens
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {favorites.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </ul>
        ))}
    </section>
  )
}
