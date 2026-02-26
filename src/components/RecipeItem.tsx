import { memo } from "react"
import { Recipe } from "../modal/Recipe"
import { Image, Pressable, Text } from "react-native";

type Props = {
    recipe: Recipe,
    onPress: () => void;
}
const RecipeItemList = ({ recipe, onPress }: Props) => {
        const { name, imageUrl } = recipe;
        return(
            <Pressable onPress={onPress}
            style={{marginBottom:10}}>
                <Text >{name}</Text>
                <Text>{recipe.description}</Text>
                <Image source={{ uri: imageUrl }} style={{ width: 100, height: 100 }} />
            </Pressable>
        )
}

export const RecipeItem = memo(
    RecipeItemList,
    (prev,next) => prev.recipe.id === next.recipe.id

)