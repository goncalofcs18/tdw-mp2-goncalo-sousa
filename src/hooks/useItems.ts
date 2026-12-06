import { useQuery } from '@tanstack/react-query'
import { fetchItems } from '@/api/minecraft'

export const useItems = () =>
  useQuery({ queryKey: ['items'], queryFn: fetchItems, staleTime: Infinity })
