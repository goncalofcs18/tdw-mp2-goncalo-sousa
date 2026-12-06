import { Link, useLocation } from 'react-router-dom'
import type { Item } from '@/types/minecraft'
import ItemImage from './ItemImage'

export default function ItemCard({ item }: { item: Item }) {
  const { search } = useLocation()

  return (
    <li>
      <Link
        to={`/items/${item.id}`}
        state={{ from: search }}
        className="panel group block p-3 text-center transition hover:-translate-y-1 hover:border-grass/60 hover:shadow-grass/20"
      >
        <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-lg bg-black/30 transition group-hover:bg-grass/10">
          <ItemImage name={item.name} className="h-12 w-12" />
        </div>
        <p className="text-sm font-medium">{item.displayName}</p>
        <p className="text-xs text-stone" title="Quantidade máxima por slot do inventário">
          {item.stackSize === 1 ? 'Não empilha' : `Empilha até ${item.stackSize}`}
        </p>
      </Link>
    </li>
  )
}
