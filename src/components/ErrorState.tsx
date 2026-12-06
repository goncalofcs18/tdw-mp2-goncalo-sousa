interface Props {
  message: string
  onRetry?: () => void
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div role="alert" className="rounded-xl border border-red-500/40 bg-red-950/50 p-4">
      <p className="font-pixel text-xs text-red-300">Algo correu mal</p>
      <p className="text-sm text-stone-300">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-primary mt-3">
          Tentar de novo
        </button>
      )}
    </div>
  )
}
