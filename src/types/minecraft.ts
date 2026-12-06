export interface Item {
  id: number
  name: string
  displayName: string
  stackSize: number
}

export type Slot = number | null

export interface Recipe {
  result: { id: number; count: number }
  // Receita com forma (grelha) ou sem forma (lista de ingredientes)
  inShape?: Slot[][]
  ingredients?: Slot[]
}

// Receitas indexadas pelo id do item que produzem
export type RecipesByResult = Record<string, Recipe[]>
