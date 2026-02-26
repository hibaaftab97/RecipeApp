import { Recipe } from "../modal/Recipe";
import { httpGet } from "../navigation/httpclient";

export const recipeApi={
    getRecipes: async (): Promise<Recipe[]> => httpGet<Recipe[]>('/recipes')
}