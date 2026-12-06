import { useFavorites } from '@/store/favorites'

interface Props {
  itemId: number
  showLabel?: boolean
  className?: string
}

export default function FavoriteButton({ itemId, showLabel = false, className = '' }: Props) {
  const isFavorite = useFavorites((s) => s.ids.includes(itemId))
  const toggle = useFavorites((s) => s.toggle)

  return (
    <button
      type="button"
      onClick={() => toggle(itemId)}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      className={`transition hover:scale-110 ${isFavorite ? 'text-gold' : 'text-slate-400 hover:text-gold'} ${className}`}
    >
      <span className="text-xl leading-none">{isFavorite ? '★' : '☆'}</span>
      {showLabel && <span className="ml-2 text-sm">{isFavorite ? 'Nos favoritos' : 'Adicionar aos favoritos'}</span>}
    </button>
  )
}
