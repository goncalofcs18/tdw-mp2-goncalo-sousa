import type { Item, RecipesByResult } from '@/types/minecraft'

export const GAME_VERSION = '1.20.2'

// raw.githubusercontent: jsDelivr recusa ficheiros grandes (recipes.json) e alguns PNG; este tem CORS aberto
const DATA_URL = `https://raw.githubusercontent.com/PrismarineJS/minecraft-data/master/data/pc/${GAME_VERSION}`
const ASSETS_URL = `https://raw.githubusercontent.com/PrismarineJS/minecraft-assets/master/data/${GAME_VERSION}`

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Falha ao carregar ${url} (${res.status})`)
  return res.json()
}

export const fetchItems = () => getJson<Item[]>(`${DATA_URL}/items.json`)
export const fetchRecipes = () => getJson<RecipesByResult>(`${DATA_URL}/recipes.json`)

interface TextureEntry {
  name: string
  texture: string | null
}

// O nome do ficheiro da textura nem sempre é o nome do item (ex.: oak_slab usa oak_planks),
// por isso o minecraft-assets traz um mapa nome do item → textura
export async function fetchTextureMap(): Promise<Record<string, string>> {
  const entries = await getJson<TextureEntry[]>(`${ASSETS_URL}/items_textures.json`)
  const map: Record<string, string> = {}
  for (const { name, texture } of entries) {
    if (!texture) continue
    const path = texture
      .replace('minecraft:', '')
      .replace(/^block\//, 'blocks/')
      .replace(/^item\//, 'items/')
    map[name] = `${ASSETS_URL}/${path}.png`
  }
  return map
}
