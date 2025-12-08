import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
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
    <ScrollView>
      {[1, 2, 3, 4, 5, 6, 7].map((_, index) => (
        <TouchableOpacity
          key={index}
          className="bg-[#6366F1] p-10 rounded-lg mx-8  mt-5"
        >
          <Text className="text-white font-bold text-2xl">
            The Battery Level is :{powerState.batteryLevel}
          </Text>
          <Text className="text-white font-bold text-xl">
            The Battery State is :{BatteryState[powerState.batteryState]}
          </Text>
          <Text className="text-white font-bold text-lg">
            Is battery power low :{powerState.lowPowerMode ? "Yes" : "No"}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
