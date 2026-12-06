import { Link } from 'react-router-dom'
import type { Item, Recipe } from '@/types/minecraft'
import ItemImage from './ItemImage'

interface Props {
  recipe: Recipe
  itemsById: Map<number, Item>
}

function Slot({ id, itemsById }: { id: number | null; itemsById: Map<number, Item> }) {
  const item = id === null ? undefined : itemsById.get(id)
  return (
    <div className="flex h-14 w-14 items-center justify-center border-2 border-stone/40 bg-night">
      {item && (
        <Link to={`/items/${item.id}`} title={item.displayName}>
          <ItemImage name={item.name} className="h-10 w-10" />
        </Link>
      )}
    </div>
  )
}

export default function RecipeView({ recipe, itemsById }: Props) {
  const result = itemsById.get(recipe.result.id)
  // Receitas sem forma mostram-se numa grelha 3x3 preenchida por ordem
  const grid: (number | null)[][] = recipe.inShape ?? chunk(recipe.ingredients ?? [])

  return (
    <div className="flex items-center gap-4 rounded border-2 border-stone/40 bg-obsidian p-3">
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${Math.max(...grid.map((r) => r.length))}, auto)` }}>
        {grid.flat().map((id, i) => (
          <Slot key={i} id={id} itemsById={itemsById} />
        ))}
      </div>
      <span aria-hidden className="text-2xl text-stone">→</span>
      <div className="flex flex-col items-center">
        {result && <ItemImage name={result.name} className="h-12 w-12" />}
        <span className="text-sm">× {recipe.result.count}</span>
      </div>
    </div>
  )
}

function chunk(ids: (number | null)[]): (number | null)[][] {
  const width = ids.length > 4 ? 3 : 2
  const rows: (number | null)[][] = []
  for (let i = 0; i < ids.length; i += width) rows.push(ids.slice(i, i + width))
  return rows
}
