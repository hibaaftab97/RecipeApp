import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { FavoriteTabParamList, RecipeParamList, RootTabParamList } from "./types";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { RecipeListScreen } from "../screens/RecipeListScreen/RecipeList";
import { RecipeDetailScreen } from "../screens/RecipeDetailscreen/RecipeDetail";
import { FavoriteScreen } from "../screens/FavoritesScreen/Favorite";
import { Platform } from "react-native";


const RecipeStack = createNativeStackNavigator<RecipeParamList>();
const Tabs = createBottomTabNavigator<RootTabParamList>();
const FavoritesStack = createNativeStackNavigator<FavoriteTabParamList>();


function RecipeStackNavigator() {

return(
    <RecipeStack.Navigator>
        <RecipeStack.Screen name="RecipeList" component={RecipeListScreen} />
        <RecipeStack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </RecipeStack.Navigator>
)

}

function FavoritesStackNavigator() {
    return(
    <FavoritesStack.Navigator>
        <FavoritesStack.Screen name="FavoritesTab" component={FavoriteScreen} />
    </FavoritesStack.Navigator>
)
}
export default function RootNavigator() {

    return (
        <NavigationContainer>
            <Tabs.Navigator 
            screenOptions={{
                headerShown:false,
                tabBarLabelPosition : Platform.OS ==='android'? "below-icon" :"beside-icon",
                tabBarStyle: {
                    height: Platform.OS === 'android' ? 60 : 80,
                    paddingBottom: Platform.OS === 'android' ? 5 : 20,
                },
        }}>
            <Tabs.Screen name="RecipeTab" component={RecipeStackNavigator} />
            <Tabs.Screen name="FavoriteTab" component={FavoritesStackNavigator} />
        </Tabs.Navigator>
    </NavigationContainer>
    );
}