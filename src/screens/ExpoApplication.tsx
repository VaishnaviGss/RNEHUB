import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import * as Application from "expo-application";
const ExpoApplication = () => {
  useEffect(() => {
    console.log("Application ID: ", Application.applicationId);
    console.log("Application name: ", Application.applicationName);
    console.log(Application.nativeApplicationVersion);
    console.log(Application.nativeBuildVersion);
    console.log(Application.getAndroidId());
    (async () => {
      console.log(await Application.getInstallationTimeAsync());
      //   const data = await Application.getInstallReferrerAsync();
      console.log("data:", Date.now());
    })();
  }, []);
  return (
    <View>
      <Text>ExpoApplication</Text>
    </View>
  );
};

export default ExpoApplication;

const styles = StyleSheet.create({});
