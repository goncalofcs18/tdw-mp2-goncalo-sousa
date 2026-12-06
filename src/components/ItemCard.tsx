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
        className="block rounded border-2 border-stone/40 bg-obsidian p-3 text-center hover:border-grass"
      >
        <ItemImage name={item.name} className="mx-auto h-12 w-12" />
        <p className="mt-2 text-sm">{item.displayName}</p>
        <p className="text-xs text-stone">Stack: {item.stackSize}</p>
      </Link>
    </li>
  )
}
