import { Link, useLocation, useParams } from 'react-router-dom'
import ErrorState from '@/components/ErrorState'
import FavoriteButton from '@/components/FavoriteButton'
import ItemImage from '@/components/ItemImage'
import Loading from '@/components/Loading'
import RecipeView from '@/components/RecipeView'
import { useItems } from '@/hooks/useItems'
import { useRecipes } from '@/hooks/useRecipes'
import type { Item, RecipesByResult } from '@/types/minecraft'
import { itemsUsing, recipesFor } from '@/utils/recipes'

export default function ItemDetail() {
  const { id } = useParams()
  const location = useLocation()
  const items = useItems()
  const recipes = useRecipes()

  // Volta à listagem com os filtros que o utilizador tinha
  const backTo = `/items${(location.state as { from?: string } | null)?.from ?? ''}`
  const back = <Link to={backTo} className="text-grass underline">← Voltar aos itens</Link>

  if (items.isPending) return <Loading />
  if (items.isError) return <ErrorState message={items.error.message} onRetry={() => items.refetch()} />

  const itemsById = new Map<number, Item>(items.data.map((i) => [i.id, i]))
  const item = itemsById.get(Number(id))

  if (!item) {
    return (
      <div className="space-y-3">
        <h1 className="text-lg">Item não encontrado</h1>
        {back}
      </div>
    )
  }

  return (
    <article className="space-y-6">
      {back}
      <header className="flex items-center gap-4">
        <ItemImage name={item.name} className="h-24 w-24" />
        <div>
          <h1 className="text-xl">{item.displayName}</h1>
          <p className="text-stone">ID: {item.id} · Nome técnico: {item.name} · Stack máx.: {item.stackSize} (unidades por slot)</p>
          <FavoriteButton itemId={item.id} showLabel className="mt-2 flex items-center" />
        </div>
      </header>

      {recipes.isPending && <Loading label="A carregar receitas…" />}
      {recipes.isError && <ErrorState message={recipes.error.message} onRetry={() => recipes.refetch()} />}
      {recipes.data && (
        <>
          <section>
            <h2 className="mb-3 text-sm text-grass">Como fazer</h2>
            {recipesFor(recipes.data, item.id).length === 0 ? (
              <p className="text-stone">Este item não tem receita de crafting.</p>
            ) : (
              <div className="flex flex-wrap gap-3">
                {recipesFor(recipes.data, item.id).map((recipe, i) => (
                  <RecipeView key={i} recipe={recipe} itemsById={itemsById} />
                ))}
              </div>
            )}
          </section>

          <UsedIn itemId={item.id} data={recipes.data} itemsById={itemsById} />
        </>
      )}
    </article>
  )
}

function UsedIn({ itemId, data, itemsById }: { itemId: number; data: RecipesByResult; itemsById: Map<number, Item> }) {
  const used = itemsUsing(data, itemId)
    .map((id) => itemsById.get(id))
    .filter((i): i is Item => !!i)

  return (
    <section>
      <h2 className="mb-3 text-sm text-grass">Usado em</h2>
      {used.length === 0 ? (
        <p className="text-stone">Não é ingrediente de nenhuma receita.</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {used.map((i) => (
            <li key={i.id}>
              <Link to={`/items/${i.id}`} className="panel flex items-center gap-2 px-2 py-1 hover:border-grass">
                <ItemImage name={i.name} className="h-6 w-6" />
                <span className="text-sm">{i.displayName}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
