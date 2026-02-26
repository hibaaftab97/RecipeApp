import { FlatList, View } from "react-native";
import React from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RecipeParamList } from "../../navigation/types";
import { useRecipe } from "../../hooks/useRecipe";
import { RecipeItem } from "../../components/RecipeItem";
import SearchBar from "../../components/SearchBar";
import { useRecipeSearch } from "../../hooks/useRecipeSearch";
import styles from "./styles";

type Props= NativeStackScreenProps <RecipeParamList,'RecipeList'>;
export const RecipeListScreen = ({ navigation }: Props) => {

    const {recipes,loading,error} =useRecipe();
    const {query, setQueryImmediate, filtered} = useRecipeSearch(recipes);
    return (
        <View>
            <SearchBar value={query} onChangeText={setQueryImmediate}/>
            <FlatList data={filtered}
            contentContainerStyle={styles.content}
            renderItem={({ item }) => {
                return (
                    <RecipeItem recipe={item} onPress={() => navigation.navigate('RecipeDetail', { recipe: item })}/>
                )
            }}/>
        </View>
    );
}