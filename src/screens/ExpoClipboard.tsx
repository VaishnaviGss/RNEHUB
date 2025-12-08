import { Button, Image, Platform, Text, View } from "react-native";
import React, { useState } from "react";
import * as Clipboard from "expo-clipboard";
import * as ImagePicker from "expo-image-picker";
const ExpoClipboard = () => {
  const [copiedText, setCopiedText] = useState("");
  const [copiedImage, setCopiedImage] =
    useState<Clipboard.ClipboardImage | null>();
  const copyToClipboard = async () => {
    await Clipboard.setStringAsync("Welcome everyone");
  };
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 1,
    });
    if (result.canceled) {
      console.log("Is user Cancelled: Yes");
      return;
    }
    const asset = result.assets?.[0];
    const base64 = asset?.base64;
    // console.log("Clipboard image supported:", {
    //   platform: Platform.OS,
    //   setImageSupported: Platform.OS === "ios",
    //   hasImageSupported: Platform.OS === "ios",
    // });

    if (!base64) {
      console.warn("No base64 available from ImagePicker. Check base64:true.");
      return;
    }

    try {
      console.log("Base 64: ", base64);
      await Clipboard.setImageAsync(base64);
    } catch (e) {
      console.error("Failed to set image to clipboard:", e);
    }
  };
  const fetchcopiedTest = async () => {
    const text = await Clipboard.getStringAsync();
    setCopiedText(text);
    Clipboard.ClipboardPasteButton;
  };
  const handleClipboardPasteButton = async () => {};
  const handleCopyImage = async () => {};
  const fetchCopiedImage = async () => {
    console.log("Pressed");
    const hasImage = await Clipboard.hasImageAsync();
    console.log("Clipboard has Image: ", hasImage);
    const data = await Clipboard.getImageAsync({ format: "png" });
    console.log("Copied Image:", data);
  };
  return (
    <View className="flex-1 justify-center items-center">
      <Button
        onPress={copyToClipboard}
        title="Click here to copy to clipboard"
      ></Button>
      <Button title="View copied text" onPress={fetchcopiedTest} />
      <Text>{copiedText}</Text>
      <Text>
        {Clipboard.isPasteButtonAvailable ? "Available" : "Not Available"}
      </Text>
      {/* <Clipboard.ClipboardPasteButton
        acceptedContentTypes={["html"]}
        onPress={handleClipboardPasteButton}
        style={{ width: 100, height: 1000 }}
      >
        <Text>Click me</Text>
      </Clipboard.ClipboardPasteButton> */}
      <Button title="Pick the Image to copy" onPress={pickImage}></Button>
      <Button title="Paste the image" onPress={fetchCopiedImage} />
    </View>
  );
};
export default ExpoClipboard;
