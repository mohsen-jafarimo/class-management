import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

const RootLayout = () => {
  const [loaded] = useFonts({
    Vazirmatn: require("@/assets/fonts/Vazir.ttf"),
    VazirmatnThin: require("@/assets/fonts/Vazir-Thin.ttf"),
  });

  if (!loaded) {
    return <View />;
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

const styles = StyleSheet.create({});
