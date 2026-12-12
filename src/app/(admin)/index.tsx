import AdminHeader from "@/components/module/AdminHeader";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import FilterCard from "@/components/module/FilterCard";
import AddClassModal from "@/components/template/AddClassModal";
import { weekdayFa } from "@/constants/date";
import { deleteClasses, getClasses } from "@/lib/clasess";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export interface Classow {
  id: string;
  course_name: string;
  professor: string;
  class_room: string;
  field: string;
  start_time: string;
  weekday: string;
  status: "scheduled" | "cancelled";
}

const Home = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [field, setField] = useState<string>("");
  const [classes, setClasses] = useState<Classow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await getClasses();
      setClasses(data);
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
  }, [load]);

  const filtered = useMemo(() => {
    if (!field) return classes;
    return classes.filter((item) => item.field === field);
  }, [field, classes]);

  async function handleDelete(id: string | number) {
    try {
      await deleteClasses(id);
      await load();
    } catch (e) {
      Alert.alert(
        "خطا",
        e instanceof Error ? e.message : "خطای ناشناخته ای رخ داد",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ padding: 15 }}>
      <AdminHeader />

      <View style={styles.container}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            setShowModal(true);
            setField("");
          }}
        >
          <Text style={styles.addBtnText}>افزودن کلاس</Text>
        </TouchableOpacity>
        <FilterCard items={field} onChangeField={setField} />

        <FlatList
          data={filtered || classes}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.empty}>هنوز کلاسی ثبت نشده </Text>
          }
          contentContainerStyle={{ paddingBottom: insets.bottom + 200 }}
          renderItem={({ item }) => {
            const isCancelled = item.status === "cancelled";

            return (
              <View
                style={[
                  styles.containerclass,
                  item.status === "cancelled" && styles.cardCancelled,
                ]}
              >
                <View style={styles.header}>
                  <View style={styles.course_details}>
                    <View style={styles.professordiv}>
                      <Ionicons name="book-outline" size={15} />
                      <Text style={styles.clss_name}>{item.course_name}</Text>
                    </View>
                    <View style={styles.professordiv}>
                      <Ionicons name="person-outline" size={15} />
                      <Text style={styles.clss_name}>{item.professor}</Text>
                    </View>
                  </View>

                  <View style={styles.time}>
                    {item.status === "cancelled" && <Text>برگزار نمیشود</Text>}
                    {item.status === "scheduled" && (
                      <View>
                        <Text>
                          ساعت {item.start_time} - {weekdayFa(item.weekday)}
                        </Text>
                        <Text style={{ textAlign: "right" }}>
                          کلاس {item.class_room}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.settings}>
                    <TouchableOpacity onPress={() => handleDelete(item.id)}>
                      <Ionicons
                        name="trash-outline"
                        size={22}
                        color={"tomato"}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          }}
        />
      </View>
      <AddClassModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onCreated={load}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { backgroundColor: "#f3f4f6", padding: 20 },
  addBtn: {
    backgroundColor: "#2563eb",
    // margin: 16,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  addBtnText: {
    color: "#fff",
    fontFamily: "Vazirmatn",
    fontWeight: "bold",
    fontSize: 15,
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontFamily: "Vazirmatn",
    color: "#6b7280",
    padding: 20,
  },
  containerclass: {
    backgroundColor: "#fff",
    borderRadius: 12,

    padding: 14,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    fontFamily: "Vazirmatn",
    flexDirection: "column-reverse",
  },
  cardCancelled: { opacity: 0.7, backgroundColor: "#fef2f2" },
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  course_details: {
    gap: 10,
  },
  class: {
    flexDirection: "row-reverse",
    gap: 10,
    alignItems: "center",
  },
  clss_name: {
    fontFamily: "Vazirmatn",
  },
  professordiv: {
    flexDirection: "row-reverse",
    gap: 10,
    alignItems: "center",
  },
  time: {
    gap: 10,
    alignItems: "center",
    // justifyContent: "space-between",
  },
  settings: {
    gap: 20,
  },
  moreScroll: {
    paddingBottom: 2000,
  },
  lowScroll: {
    paddingBottom: 120,
  },
});
