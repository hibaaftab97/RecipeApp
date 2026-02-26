import { FavoriteAction, FavoriteState } from "../type/favoriteType";

export function favoriteReducer(state: FavoriteState, action: FavoriteAction): FavoriteState {
    switch (action.type) {
        case "LOAD_FAVORITE":
            return { ...state, favoriteIds: action.payload };     
        case "TOGGLE_FAVORITE":
            const { recipeId } = action.payload;
            const isFavorite = !!state.favoriteIds[recipeId];
            const updatedFavorites = { ...state.favoriteIds };
            if (isFavorite) {
                delete updatedFavorites[recipeId];      
            } else {
                updatedFavorites[recipeId] = true;     
            }
            return { ...state, favoriteIds: updatedFavorites };
        default:
            return state;
    }
}

export const initialFavoriteState: FavoriteState = {
    favoriteIds: {},
};