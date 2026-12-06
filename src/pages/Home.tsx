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
      <section className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40">
        <div className="sky px-6 pb-24 pt-14 text-center sm:pt-20">
          <div className="absolute right-8 top-8 h-12 w-12 bg-yellow-100 shadow-[0_0_60px_10px_rgb(254_249_195/0.35)]" aria-hidden />
          <h1 className="bg-gradient-to-r from-green-300 to-yellow-200 bg-clip-text text-2xl text-transparent sm:text-4xl">
            Minecraft Codex
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-slate-200">
            A enciclopédia de crafting do Minecraft. Pesquisa qualquer item, vê como se faz e descobre onde é usado.
          </p>
          <Link to="/items" className="btn btn-primary mt-7 px-6 py-3">
            Explorar itens
          </Link>
        </div>
        <div className="ground absolute inset-x-0 bottom-0" aria-hidden />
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
