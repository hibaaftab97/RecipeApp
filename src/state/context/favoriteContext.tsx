import React, { createContext, useEffect, useMemo, useReducer } from "react";
import { getJson, setJson } from "../storage/storage";
import { favoriteReducer, initialFavoriteState } from "../reducer/favoriteReducer";
import { FavoriteAction, FavoriteState } from "../type/favoriteType";


type FavoritesContextValue = {
  state: FavoriteState;
  dispatch: React.Dispatch<FavoriteAction>;
};

export const FavoritesContext = createContext<FavoritesContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "favorites:v1";

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(favoriteReducer, initialFavoriteState);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await getJson<Record<string, true>>(STORAGE_KEY);
      if (mounted && saved) {
        dispatch({ type: "LOAD_FAVORITE", payload: saved });
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    void setJson(STORAGE_KEY, state.favoriteIds);
  }, [state.favoriteIds]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}