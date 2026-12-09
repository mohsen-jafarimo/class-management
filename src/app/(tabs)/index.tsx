import ClassCard from "@/components/module/ClassCard";
import FilterCard from "@/components/module/FilterCard";
import TodayCard from "@/components/module/TodayCard";
import { getClasses } from "@/lib/clasess";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, FlatList, Image, StyleSheet, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Classow } from "../(admin)";

export default function index() {
  const insets = useSafeAreaInsets();

  const [field, setField] = useState<string>("");
  const [classes, setClasses] = useState<Classow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await getClasses();
      await setClasses(data);
    } catch (e) {
      Alert.alert(
        "خطا",
        e instanceof Error ? e.message : "خطای ناشناخته ای رخ داد",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [field]);

  const filtered = useMemo(() => {
    if (!field) return [];
    return classes.filter((item) => item.field === field);
  }, [field, classes]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          style={{
            width: 150,
            height: 150,
          }}
          resizeMode="contain"
          source={require("@/assets/images/logo.png")}
        />
        <View style={styles.details}>
          <Text style={styles.title}>امور کلاس ها</Text>
          <TodayCard />
        </View>
      </View>
      <View>
        <FilterCard items={field} onChangeField={setField} />
      </View>
      <View>
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ClassCard item={item} />}
          ListEmptyComponent={
            field ? (
              <Text style={styles.empty}>کلاسی برای این رشته ثبت نشده</Text>
            ) : (
              <Text style={styles.empty}>
                برای دیدن کلاس ها رشته خود را انتخاب کنید
              </Text>
            )
          }
          contentContainerStyle={{ paddingBottom: insets.bottom + 300 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fefefe",
  },
  header: {
    flexDirection: "row",
    padding: "10px",
    gap: "10px",
    alignItems: "center",
    justifyContent: "space-evenly",
    borderBottomWidth: 1,
    marginLeft: 10,
    marginRight: 10,
    borderBottomColor: "#c7baba",
    // backgroundColor: "skyblue",
  },
  title: {
    fontSize: 15,
    color: "#4f4c4c",
    fontFamily: "Vazirmatn",
    textAlign: "center",
  },
  details: {
    // backgroundColor: "red",
    alignSelf: "center",
    marginTop: 50,
  },
  empty: {
    textAlign: "center",
    marginTop: 32,
    fontFamily: "Vazirmatn",
    color: "#6b7280",
    writingDirection: "rtl",
  },
});
