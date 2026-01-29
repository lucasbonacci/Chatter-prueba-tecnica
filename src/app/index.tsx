import { useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { AuthService } from "../api/domain/auth/auth.service";
import Login from "../features/Login/Login";

export default function HomeScreen() {
  const router = useRouter();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const isValid = await AuthService.validateToken();
        if (isValid) {
          router.replace("/chat");
          setTimeout(() => {
            SplashScreen.hideAsync();
          }, 300);
        } else {
          setIsReady(true);
          await SplashScreen.hideAsync();
        }
      } catch (error) {
        console.error("Error checking token property:", error);
        setIsReady(true);
        await SplashScreen.hideAsync();
      }
    };

    checkToken();
  }, []);

  if (!isReady) {
    return null;
  }

  return <Login />;
}
