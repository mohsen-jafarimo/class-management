import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();
const RootLayout = () => {
  const [loaded, error] = useFonts({
    Vazirmatn: require("@/assets/fonts/Vazir.ttf"),
    VazirmatnThin: require("@/assets/fonts/Vazir-Thin.ttf"),
  });
  useEffect(() => {
    if (loaded || error) {
      // مخفی کردن اسپلش اسکرین پس از لود شدن فونت یا بروز خطا
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(admin)" />
    </Stack>
  );
};

export default RootLayout;
