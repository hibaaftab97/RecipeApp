import React, { useEffect, useState } from "react";
import { Recipe } from "../modal/Recipe";
import {recipeApi} from "../services/ApiService";

type useRecipeResult = {
    recipes: Recipe[] | [];
    loading: Boolean;
    error: string;
}

export function useRecipe() : useRecipeResult {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [mounted, setMounted] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setMounted(true);
        recipeApi.getRecipes().then((data)=> 
        {
            setRecipes(data)
            setLoading(false);
        }
    ).
        catch((error) => {
            console.error("Failed to fetch recipes", error);
            setError("Failed to fetch recipes");
            setLoading(false);
        });
        return () => {
            setMounted(false);
        }}, []);
    return { recipes,loading,error };
}