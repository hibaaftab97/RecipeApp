import { FlatList, View ,Text} from "react-native";
import React, { useMemo } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootTabParamList } from "../../navigation/types";
import { useRecipe } from "../../hooks/useRecipe";
import { useFavorite } from "../../hooks/useFavorite";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";

type Props = NativeStackScreenProps<RootTabParamList>;

export function FavoriteScreen  ({ navigation }: Props) {
   
     const {recipes}=useRecipe();
     const { favoriteIds}=useFavorite();

     type TabNav = BottomTabNavigationProp<RootTabParamList>;

     const nav = useNavigation<TabNav>();
     const favoriteList= useMemo(
        ()=>{
                return recipes.filter((r)=> Boolean(favoriteIds[r.id]))
     },[recipes,favoriteIds])

    return (
        <View>
            <FlatList data={favoriteList} renderItem={({ item }) => {
                return (
                    <View>
                        <Text>{item.name}</Text>
                    </View>
                )
            }} />
        </View>
    );
}