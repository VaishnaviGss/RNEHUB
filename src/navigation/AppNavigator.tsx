import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ExpoApplication from "../screens/ExpoApplication";
import ExpoAsset from "../screens/ExpoAsset";
import ExpoClipboard from "../screens/ExpoClipboard";
import * as Linking from "expo-linking";
import ExpoBarometer from "../screens/ExpoBarometer";
const linking = {
  prefixes: [Linking.createURL("/")],
  screens: {
    AuthSession: "",
    Home: "home",
  },
};
const Stack = createNativeStackNavigator({
  screens: {
    ExpoBarometer,
    ExpoApplication,
    ExpoAsset,
    ExpoClipboard,
  },
});
const RootLayout = createStaticNavigation(Stack);
const AppNavigator = () => {
  return <RootLayout linking={linking} />;
};

export default AppNavigator;
