import { Pressable, Text, View } from "react-native";
import React, { use, useCallback, useMemo } from "react";
import { Recipe } from "../../modal/Recipe";
import { useFavorite } from "../../hooks/useFavorite";
import styles from "../RecipeListScreen/styles";

type Props= {
    route:{
        params:{
            recipe:Recipe
        }
    }
}



export const RecipeDetailScreen = ({ route }: Props) => {
    const { recipe } = route.params;

    const { isFavorite, toggleFavorite } = useFavorite();
    const favoriteRecipe = isFavorite(recipe.id);
    const onToggle = useCallback(() => toggleFavorite(recipe.id), [recipe.id, toggleFavorite]);
    const favText = useMemo(()=>favoriteRecipe ? "Unfavorite" : "Favorite",[favoriteRecipe]);

    return (
        <View   style={{padding:10}}>
            <Text>{recipe.name}</Text>
            <View style={{ padding:10, marginVertical:10}}>
          <Pressable
          onPress={onToggle}
          style={[styles.favBtn, favoriteRecipe && styles.favBtnOn]}
        >
          <Text style={[styles.favText, favoriteRecipe && styles.favTextOn]}>
            {favText}
          </Text>
        </Pressable>

            </View>
                        <Text style={{fontSize:18, color:"black",marginBottom:5,marginTop:10}}>Ingredients</Text>

            {recipe.ingredients.map((ingredient, index) => (
                <Text key={index}>{ingredient}</Text>
            ))}
            <Text style={{fontSize:18, color:"black",marginBottom:5,marginTop:10}}>Instructions</Text>
           {recipe.instructions.map((step, index) => (
  <Text key={`${recipe.id}-step-${index}`} >
    {index + 1}. {step}
  </Text>
))}
        </View>
    );
}