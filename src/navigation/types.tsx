import { NavigatorScreenParams } from "@react-navigation/native";
import { Recipe } from "../modal/Recipe";

export type RecipeParamList={
    RecipeList : undefined;
    RecipeDetail: { recipe: Recipe };
}

export type RecipeTabParamList={
    RecipeTab : undefined;
    FavoriteTab: undefined;
}

export type FavoriteTabParamList={
    FavoritesTab : undefined;
    RecipeDetail: { recipe: Recipe };
}

export type RootTabParamList={
    RecipeTab: NavigatorScreenParams<RecipeParamList>;
    FavoriteTab: NavigatorScreenParams<FavoriteTabParamList>;
}