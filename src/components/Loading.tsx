export default function Loading({ label = 'A carregar…' }: { label?: string }) {
  return (
    <div role="status" className="flex items-center gap-3 py-10 text-stone-300">
      <span className="h-5 w-5 animate-spin rounded-sm border-4 border-grass border-t-transparent" />
      {label}
    </div>
  )
}
