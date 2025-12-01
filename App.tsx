import { StatusBar } from "expo-status-bar";
import "./src/styles/global.css";
import {
  ActivityIndicator,
  DefaultTheme,
  Provider as PaperProvider,
} from "react-native-paper";
import AppNavigator from "./src/navigation/AppNavigator";
import { SQLiteProvider } from "expo-sqlite";
import { Suspense, useEffect } from "react";
import migrateDB from "./src/utils/migration";
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "red",
    accent: "blue",
    background: "white",
  },
};

export default function App() {
  useEffect(() => {
    console.log(DefaultTheme);
  }, []);
  return (
    <Suspense fallback={<ActivityIndicator />}>
      <PaperProvider theme={theme}>
        <SQLiteProvider
          databaseName="test.users"
          onInit={migrateDB}
          useSuspense
        >
          <AppNavigator />
        </SQLiteProvider>
      </PaperProvider>
    </Suspense>
  );
}
