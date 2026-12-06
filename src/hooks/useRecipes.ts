import { useQuery } from '@tanstack/react-query'
import { fetchRecipes } from '@/api/minecraft'

export const useRecipes = () =>
  useQuery({ queryKey: ['recipes'], queryFn: fetchRecipes, staleTime: Infinity })
