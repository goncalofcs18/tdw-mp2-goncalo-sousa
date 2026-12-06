import type { Item, RecipesByResult } from '@/types/minecraft'

export const GAME_VERSION = '1.20.2'

// raw.githubusercontent: jsDelivr recusa ficheiros grandes (recipes.json) e este tem CORS aberto
const DATA_URL = `https://raw.githubusercontent.com/PrismarineJS/minecraft-data/master/data/pc/${GAME_VERSION}`

export const itemImageUrl = (name: string) =>
  `https://cdn.jsdelivr.net/gh/PrismarineJS/minecraft-assets@master/data/${GAME_VERSION}/items/${name}.png`

async function getJson<T>(file: string): Promise<T> {
  const res = await fetch(`${DATA_URL}/${file}.json`)
  if (!res.ok) throw new Error(`Falha ao carregar ${file} (${res.status})`)
  return res.json()
}

export const fetchItems = () => getJson<Item[]>('items')

const blockImageUrl = (file: string) =>
  `https://cdn.jsdelivr.net/gh/PrismarineJS/minecraft-assets@master/data/${GAME_VERSION}/blocks/${file}.png`

// Texturas por ordem de preferência: item, bloco e variantes de bloco com sufixo
export const imageCandidates = (name: string) => [
  itemImageUrl(name),
  blockImageUrl(name),
  ...['front', 'side', 'top'].map((suffix) => blockImageUrl(`${name}_${suffix}`)),
]

export const fetchRecipes = () => getJson<RecipesByResult>('recipes')
