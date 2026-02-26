import { useCallback, useContext, useMemo } from "react";
import { FavoriteScreen } from "../screens/FavoritesScreen/Favorite";
import { FavoritesContext } from "../state/context/favoriteContext";

export function useFavorite(){
    const ctx = useContext(FavoritesContext);
    if (!ctx) {
        throw new Error("useFavorite must be used within a FavoritesProvider");
    }
    const { state, dispatch } = ctx;

    const isFavorite = useCallback(
        (recipeId: number) => state.favoriteIds[recipeId] === true,
        [state.favoriteIds]
    );

    const toggleFavorite = useCallback(
        (recipeId: number) => dispatch({ type: "TOGGLE_FAVORITE", payload: { recipeId } }),
        [dispatch]
    );

    return useMemo(() => ({ isFavorite, toggleFavorite, favoriteIds: state.favoriteIds }), [isFavorite, toggleFavorite, state.favoriteIds]);
}