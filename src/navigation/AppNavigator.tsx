import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import React from "react";
import AddRecipeScreen from "../screens/recipe/add-recipe";
import DetailRecipe from "../screens/DetailRecipe/[id]";
import TestPaper from "../screens/paper/TestPaper";
import PagerViewScreen from "../screens/pager/PagerView";
import SQLiteTest from "../screens/SQLiteTest";
const Stack = createNativeStackNavigator({
  screens: {
    SQLiteTest: SQLiteTest,
    PagerView: PagerViewScreen,
    TestPaper: TestPaper,
    AddRecipe: AddRecipeScreen,
    Home: HomeScreen,
    DetailScreen: DetailRecipe,
  },
});
const RootLayout = createStaticNavigation(Stack);
const AppNavigator = () => {
  return <RootLayout />;
};

export default AppNavigator;
