import { useState } from 'react'
import { useTextureMap } from '@/hooks/useTextureMap'

interface Props {
  name: string
  className?: string
}

function Texture({ name, className = 'h-12 w-12' }: Props) {
  const { data } = useTextureMap()
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const src = data?.[name]

  if (!data) return <div className={`animate-pulse rounded bg-white/10 ${className}`} />
  if (!src || failed) {
    return <div className={`flex items-center justify-center text-2xl text-stone ${className}`}>?</div>
  }
  return (
    // O fundo pulsa até a imagem chegar, para a grelha não parecer vazia
    <div className={`${className} ${loaded ? '' : 'animate-pulse rounded bg-white/10'}`}>
      <img
        src={src}
        alt=""
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full [image-rendering:pixelated] transition-opacity ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}

// key={name} reinicia o estado de erro quando o mesmo componente passa a mostrar outro item
export default function ItemImage(props: Props) {
  return <Texture key={props.name} {...props} />
}
