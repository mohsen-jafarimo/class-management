import { logout } from "@/lib/auth";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const AdminHeader = () => {
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.replace("/(tabs)/login");
  }
  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={() => router.push("/(tabs)")}
        style={styles.sideBtn}
      >
        <Text style={styles.sideText}>صفحه اصلی</Text>
      </TouchableOpacity>
      <Text style={styles.title}>پنل ادمین </Text>

      <TouchableOpacity onPress={handleLogout} style={styles.sideBtn}>
        <Text style={styles.logoutText}>خروج</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AdminHeader;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 15,
  },
  sideBtn: { minWidth: 80 },
  sideText: {
    fontSize: 13,
    fontFamily: "Vazirmatn",
    color: "#2563eb",
    writingDirection: "rtl",
    textAlign: "center",
  },
  title: {
    fontFamily: "Vazirmatn",
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    writingDirection: "rtl",
  },
  logoutText: {
    fontFamily: "Vazirmatn",
    fontSize: 13,
    color: "#dc2626",
    textAlign: "left",
  },
});
