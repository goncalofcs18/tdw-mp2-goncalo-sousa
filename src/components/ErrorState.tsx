interface Props {
  message: string
  onRetry?: () => void
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div role="alert" className="rounded border-2 border-red-500/60 bg-red-950/40 p-4">
      <p className="font-bold text-red-300">Algo correu mal</p>
      <p className="text-sm text-stone-300">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-3 rounded bg-grass px-3 py-1 font-bold text-night">
          Tentar de novo
        </button>
      )}
    </div>
  )
}
