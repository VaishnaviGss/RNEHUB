import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import {
  BatteryState,
  useBatteryLevel,
  useBatteryState,
  useLowPowerMode,
  usePowerState,
} from "expo-battery";
const HomeScreen = () => {
  const batteryLevel = useBatteryLevel();
  const batteryState = useBatteryState();
  const lowPowerMode = useLowPowerMode();
  const powerState = usePowerState();
  return (
    <View className="flex-1 justify-center items-center">
      <Text>The Battery Level is :{powerState.batteryLevel}</Text>
      <Text>The Battery State is :{BatteryState[powerState.batteryState]}</Text>
      <Text>
        Is battery power low :{powerState.lowPowerMode ? "Yes" : "No"}
      </Text>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
