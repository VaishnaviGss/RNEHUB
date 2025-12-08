import * as React from "react";
import { View, Button, Text } from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as AuthSessions from "expo-auth-session";
import * as SecureStore from "expo-secure-store";
import * as Google from "expo-auth-session/providers/google";
import { Platform } from "react-native";

WebBrowser.maybeCompleteAuthSession();

export default function AuthSession() {
  // Use app scheme redirect for native flows.
  const redirectUri = AuthSessions.makeRedirectUri({ scheme: "auth-app" });

  // Select the right native clientId created in Google Cloud Console
  // Type: OAuth client IDs -> Android and iOS (NOT Web).
  const clientId = Platform.select({
    android: "672928640486-android-client-id.apps.googleusercontent.com",
    ios: "672928640486-ios-client-id.apps.googleusercontent.com",
    default: "672928640486-android-client-id.apps.googleusercontent.com",
  });

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: clientId!,
    redirectUri,
  });

  React.useEffect(() => {
    (async () => {
      if (response?.type === "success") {
        const accessToken = response.authentication?.accessToken;
        if (accessToken) {
          await SecureStore.setItemAsync("access_token", accessToken);
          console.log("Access token stored:", accessToken);
        } else {
          console.log("Response received:", response);
        }
      }
    })();
  }, [response]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
      }}
    >
      <Text style={{ fontSize: 18 }}>Login demo</Text>
      <Button
        title="Login with Google"
        disabled={!request}
        onPress={() => promptAsync()}
      />
    </View>
  );
}
``;
