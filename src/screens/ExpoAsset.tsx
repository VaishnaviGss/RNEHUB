import { Image, StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import * as Assets from "expo-asset";
import { Asset } from "expo-asset";
const ExpoAsset = () => {
  const [assets, errors] = Assets.useAssets([
    require("../../assets/adaptive-icon.png"),
    require("../../assets/favicon.png"),
  ]);

  useEffect(() => {}, []);
  return (
    <View>
      <Text>ExpoAsset</Text>
      {assets && assets[0] && (
        <Image
          source={{ uri: assets[1].uri || assets[0].uri }}
          style={{ width: assets[1].width, height: assets[1].height }}
        />
      )}
    </View>
  );
};

export default ExpoAsset;

const styles = StyleSheet.create({});
