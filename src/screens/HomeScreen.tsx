import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import {
  useNavigation,
  NavigationProp,
  useRoute,
  RouteProp,
} from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
    <View>
      <Text>Hello World</Text>
      <Button title="click me" onPress={() => navigation.navigate("Tasks")} />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
