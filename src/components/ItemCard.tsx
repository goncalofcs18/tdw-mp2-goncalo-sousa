import { useState } from 'react'
import { blockImageUrl, itemImageUrl } from '@/api/minecraft'
import type { Item } from '@/types/minecraft'

// Alguns itens só têm textura na pasta de blocos
export default function ItemCard({ item }: { item: Item }) {
  const [src, setSrc] = useState(itemImageUrl(item.name))
  const [failed, setFailed] = useState(false)

  const handleError = () => {
    if (src === itemImageUrl(item.name)) setSrc(blockImageUrl(item.name))
    else setFailed(true)
  }

  return (
    <li className="rounded border-2 border-stone/40 bg-obsidian p-3 text-center">
      {failed ? (
        <div className="mx-auto flex h-12 w-12 items-center justify-center text-2xl text-stone">?</div>
      ) : (
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={handleError}
          className="mx-auto h-12 w-12 [image-rendering:pixelated]"
        />
      )}
      <p className="mt-2 text-sm">{item.displayName}</p>
      <p className="text-xs text-stone">Stack: {item.stackSize}</p>
    </li>
  )
}
