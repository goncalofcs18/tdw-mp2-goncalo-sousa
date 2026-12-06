interface Props {
  message: string
  onRetry?: () => void
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div role="alert" className="border-4 border-red-900 bg-red-950/60 p-4">
      <p className="font-pixel text-xs text-red-300">Algo correu mal</p>
      <p className="text-sm text-stone-300">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mc-btn mc-btn-green mt-3">
          Tentar de novo
        </button>
      )}
    </div>
  )
}
