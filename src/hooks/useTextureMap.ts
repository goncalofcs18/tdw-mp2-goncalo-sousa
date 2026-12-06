import { useQuery } from '@tanstack/react-query'
import { fetchTextureMap } from '@/api/minecraft'

export const useTextureMap = () =>
  useQuery({ queryKey: ['textures'], queryFn: fetchTextureMap, staleTime: Infinity })
