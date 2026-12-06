import type { Item } from '@/types/minecraft'

export const PAGE_SIZE = 24

export const SORT_OPTIONS = {
  'name-asc': 'Nome (A–Z)',
  'name-desc': 'Nome (Z–A)',
  'stack-desc': 'Stack (maior primeiro)',
  'stack-asc': 'Stack (menor primeiro)',
} as const

export type SortKey = keyof typeof SORT_OPTIONS

export const STACK_OPTIONS = ['64', '16', '1'] as const

export interface ItemQuery {
  q: string
  sort: SortKey
  stack: string
  page: number
}

export function parseItemQuery(params: URLSearchParams): ItemQuery {
  const sort = params.get('sort') ?? ''
  const page = Number(params.get('page'))
  return {
    q: params.get('q') ?? '',
    sort: sort in SORT_OPTIONS ? (sort as SortKey) : 'name-asc',
    stack: params.get('stack') ?? '',
    page: Number.isInteger(page) && page > 0 ? page : 1,
  }
}

const sorters: Record<SortKey, (a: Item, b: Item) => number> = {
  'name-asc': (a, b) => a.displayName.localeCompare(b.displayName),
  'name-desc': (a, b) => b.displayName.localeCompare(a.displayName),
  'stack-desc': (a, b) => b.stackSize - a.stackSize || a.displayName.localeCompare(b.displayName),
  'stack-asc': (a, b) => a.stackSize - b.stackSize || a.displayName.localeCompare(b.displayName),
}

export function queryItems(items: Item[], { q, sort, stack, page }: ItemQuery) {
  const term = q.trim().toLowerCase()
  const filtered = items
    .filter((i) => i.name !== 'air')
    .filter((i) => !term || i.displayName.toLowerCase().includes(term))
    .filter((i) => !stack || i.stackSize === Number(stack))
    .sort(sorters[sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  return {
    total: filtered.length,
    totalPages,
    page: current,
    items: filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
  }
}
