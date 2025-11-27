import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "../../types/navigation";

const HomeScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, "Tabs">>();

  return (
    <View>
      <Text>{route.params.userId}</Text>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
