import { useState } from 'react'
import { blockImageUrl, itemImageUrl } from '@/api/minecraft'

interface Props {
  name: string
  className?: string
}

// Alguns itens só têm textura na pasta de blocos; se nenhuma existir mostra "?"
export default function ItemImage({ name, className = 'h-12 w-12' }: Props) {
  const [src, setSrc] = useState(itemImageUrl(name))
  const [failed, setFailed] = useState(false)

  const handleError = () => {
    if (src === itemImageUrl(name)) setSrc(blockImageUrl(name))
    else setFailed(true)
  }

  if (failed) {
    return <div className={`flex items-center justify-center text-2xl text-stone ${className}`}>?</div>
  }
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={handleError}
      className={`[image-rendering:pixelated] ${className}`}
    />
  )
}
