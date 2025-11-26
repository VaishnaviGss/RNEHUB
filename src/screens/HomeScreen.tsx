import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
    <View>
      <Button title="click me" onPress={() => navigation.navigate("Tabs")} />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
