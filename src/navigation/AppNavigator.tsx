import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import HomeScreen from "../screens/HomeScreen";
import HomeScreen2 from "../screens/Tab/HomeScreen";
import { createNativeBottomTabNavigator } from "@react-navigation/bottom-tabs/unstable";
import { RootStackParamList } from "../types/navigation";
import BackgroundTaskScreen from "../tasks/TestTask";
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createNativeBottomTabNavigator();
const TabLayout = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Tab" component={HomeScreen2} />
    </Tab.Navigator>
  );
};
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Tasks" component={BackgroundTaskScreen} />
        <Stack.Screen name="Tabs" component={TabLayout} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({});
