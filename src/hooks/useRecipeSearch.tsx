import { useMemo, useRef, useState } from "react";
import { Recipe } from "../modal/Recipe";
import { debounce } from "../core/debounce";

type RecipeSearchResult = {
    query :string;
    setQueryImmediate: (value:string) => void;
    filtered : Recipe[];
}
export function useRecipeSearch(recipes: Recipe[],delay =300) : RecipeSearchResult {

    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState<string>("");

    const setQueryImmediate = (value: string) => {
       setQuery(value);
       debounceSetter.current(value);
    };
    const debounceSetter = useRef(
        debounce((value: string) => {
            setDebouncedQuery(value);
        }, delay)
    )

    const filtered = useMemo(() =>{
        const lowerQuery = debouncedQuery.toLowerCase();
        return recipes.filter(recipe => recipe.name.toLowerCase().includes(lowerQuery));
     }, [debouncedQuery, recipes]    
    )   


    return { query, setQueryImmediate, filtered };
}