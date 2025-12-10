import { useState } from "react";
import { StyleSheet, Text, Button, View } from "react-native";
import * as FileSystem from "expo-file-system/legacy"; // $ expo install expo-file-system
export default function HomeScreen() {
  const [txt, setTxt] = useState("");
  const handleSave = async () => {
    const fileUri = FileSystem.documentDirectory + "text.txt";
    const contents =
      "Welcome everyone this is vaishnavi and this is just a number N=" +
      Math.random();
    await FileSystem.writeAsStringAsync(fileUri, contents);

    setTxt("Saved: " + contents);
  };
  const handleRead = async () => {
    const fileUri = FileSystem.documentDirectory + "text.txt";
    const contents = await FileSystem.readAsStringAsync(fileUri);
    setTxt("Read:" + contents);
  };
  const downloadVideo = async () => {};
  const testFileSystem = async () => {
    console.log(FileSystem.documentDirectory);
    if (FileSystem.documentDirectory) {
      const data = await FileSystem.readDirectoryAsync(
        FileSystem.documentDirectory
      );
      const content = await FileSystem.readAsStringAsync(
        FileSystem.documentDirectory + "BridgeReactNativeDevBundle.js"
      );
      console.log("data: ", data);
      console.log("content: ", content);
    }
  };
  return (
    <View style={styles.container}>
      <Text>{txt}</Text>
      <Button onPress={handleSave} title="Save" />
      <Button onPress={handleRead} title="Read" />
      <Button title="Test" onPress={testFileSystem} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
