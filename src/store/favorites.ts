import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoritesState {
  ids: number[]
  toggle: (id: number) => void
}

// Estado que pertence ao browser (não vem da API), guardado em localStorage
export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id) ? state.ids.filter((i) => i !== id) : [...state.ids, id],
        })),
    }),
    { name: 'minecraft-codex-favorites' },
  ),
)
