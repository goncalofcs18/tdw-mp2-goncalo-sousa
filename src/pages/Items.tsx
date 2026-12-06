import { itemImageUrl } from '@/api/minecraft'
import { useItems } from '@/hooks/useItems'

export default function Items() {
  const { data, isPending, isError, error } = useItems()

  if (isPending) return <p>A carregar…</p>
  if (isError) return <p>Erro: {error.message}</p>

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {data.slice(0, 24).map((item) => (
        <li key={item.id} className="rounded border border-stone/40 p-3 text-center">
          <img src={itemImageUrl(item.name)} alt="" className="mx-auto h-12 w-12 [image-rendering:pixelated]" />
          <span className="text-sm">{item.displayName}</span>
        </li>
      ))}
    </ul>
  )
}
