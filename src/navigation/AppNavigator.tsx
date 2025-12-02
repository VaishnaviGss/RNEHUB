import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";

const Stack = createNativeStackNavigator({
  screens: {
    Home: HomeScreen,
  },
});
const RootLayout = createStaticNavigation(Stack);
const AppNavigator = () => {
  return <RootLayout />;
};

export default AppNavigator;
