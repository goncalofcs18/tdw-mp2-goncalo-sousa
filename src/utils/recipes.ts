import type { Recipe, RecipesByResult } from '@/types/minecraft'

export const recipeIngredients = (recipe: Recipe): number[] =>
  (recipe.inShape?.flat() ?? recipe.ingredients ?? []).filter((id): id is number => id !== null)

export const recipesFor = (recipes: RecipesByResult, itemId: number): Recipe[] =>
  recipes[itemId] ?? []

// Ids únicos dos itens que usam este item como ingrediente
export function itemsUsing(recipes: RecipesByResult, itemId: number): number[] {
  const result = new Set<number>()
  for (const list of Object.values(recipes)) {
    for (const recipe of list) {
      if (recipeIngredients(recipe).includes(itemId)) result.add(recipe.result.id)
    }
  }
  return [...result]
}
