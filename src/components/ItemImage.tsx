import { useState } from 'react'
import { imageCandidates } from '@/api/minecraft'

interface Props {
  name: string
  className?: string
}

// Tenta cada textura candidata por ordem; se nenhuma existir mostra "?"
function Texture({ name, className = 'h-12 w-12' }: Props) {
  const candidates = imageCandidates(name)
  const [attempt, setAttempt] = useState(0)

  if (attempt >= candidates.length) {
    return <div className={`flex items-center justify-center text-2xl text-stone ${className}`}>?</div>
  }
  return (
    <img
      src={candidates[attempt]}
      alt=""
      loading="lazy"
      onError={() => setAttempt(attempt + 1)}
      className={`[image-rendering:pixelated] ${className}`}
    />
  )
}

// key={name} reinicia as tentativas quando o mesmo componente passa a mostrar outro item
export default function ItemImage(props: Props) {
  return <Texture key={props.name} {...props} />
}
