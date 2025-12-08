import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import AuthSession from "../screens/AuthSession";
import * as Linking from "expo-linking";
const linking = {
  prefixes: [Linking.createURL("/")],
  screens: {
    AuthSession: "",
    Home: "home",
  },
};
const Stack = createNativeStackNavigator({
  screens: {
    AuthSession: AuthSession,
    Home: HomeScreen,
  },
});
const RootLayout = createStaticNavigation(Stack);
const AppNavigator = () => {
  return <RootLayout linking={linking} />;
};

export default AppNavigator;
