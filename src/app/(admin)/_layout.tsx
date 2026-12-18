import { getSession } from "@/lib/auth";
import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

const AdminLayout = () => {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    getSession().then((session) => {
      if (!session) router.replace("/(tabs)/login");
      else setChecking(false);
    });
  }, []);

  if (checking) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
    </Stack>
  );
};

export default AdminLayout;
