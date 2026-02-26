export type FavoriteState = {
    favoriteIds: Record<string,true>;
}

export type FavoriteAction = 
| { type: "LOAD_FAVORITE"; payload: Record<string,true> }
| { type: "TOGGLE_FAVORITE"; payload: {recipeId:number} };