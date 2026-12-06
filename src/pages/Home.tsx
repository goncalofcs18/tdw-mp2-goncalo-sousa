import { Link } from 'react-router-dom'
import ErrorState from '@/components/ErrorState'
import ItemCard from '@/components/ItemCard'
import Loading from '@/components/Loading'
import { useItems } from '@/hooks/useItems'

const FEATURED = ['diamond_sword', 'golden_apple', 'ender_pearl', 'netherite_ingot', 'tnt', 'elytra']

export default function Home() {
  const { data, isPending, isError, error, refetch } = useItems()
  const featured = data?.filter((i) => FEATURED.includes(i.name)) ?? []

  return (
    <div className="space-y-10">
      <section className="mc-panel space-y-4 p-6 text-center sm:p-10">
        <h1 className="text-xl text-grass sm:text-2xl">Minecraft Codex</h1>
        <p className="mx-auto max-w-xl text-stone-300">
          A enciclopédia de crafting do Minecraft. Pesquisa qualquer item, vê como se faz e descobre onde é usado.
        </p>
        <Link to="/items" className="mc-btn mc-btn-green font-pixel text-xs">
          Explorar itens
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-sm text-gold">Em destaque</h2>
        {isPending && <Loading />}
        {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}
        {data && (
          <>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {featured.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </ul>
            <p className="mt-4 text-sm text-stone">{data.length - 1} itens disponíveis na versão 1.20.2.</p>
          </>
        )}
      </section>
    </div>
  )
}
