import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { Provider } from "react-redux";
import { HttpStatusCode } from "../api/baseRepositories/api/http/constants";
import { BaseError } from "../api/errors/BaseError";
import { NotificationToast } from "../components/Notification/NotificationToast";
import { useColorScheme } from "../hooks/useColorSchemeWeb";
import { store } from "../redux/store";
import { NotificationService } from "../utils/notificationRef";
import SocketProvider from "./socketProvider";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const clearStorage = async () => {
    // NOTE: Clear any stored data, e.g., AsyncStorage, Redux store, etc.
  };

  const defaultOnError = (error: BaseError) => {
    if (error) {
      const { status, message } = error;
      if (status === HttpStatusCode.UNAUTHORIZED) {
        return clearStorage();
      }

      NotificationService.show(message || "An unexpected error occurred");
    }
  };

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        enabled: false,
      },
      mutations: {
        onError: (e) => {
          defaultOnError(e as BaseError);
        },
      },
    },
  });

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <SocketProvider>
            <GestureHandlerRootView>
              <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
              </Stack>

              <StatusBar style="light" />
              <NotificationToast />
            </GestureHandlerRootView>
          </SocketProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
}
