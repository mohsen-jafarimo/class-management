import { Classow } from "@/app/(admin)";
import { weekdayFa } from "@/constants/date";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
interface ItemProps {
  id: number;
  course_name: string;
  professor: string;
  field: string;
  start_time: string;
  weekday: string;
  status: "scheduled" | "cancelled";
}

interface ClassCardProps {
  item: Classow;
}
const ClassCard = ({ item }: ClassCardProps) => {
  return (
    <View
      style={[
        styles.container,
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
        <View style={styles.class}>
          {item.status === "scheduled" ? (
            <>
              <Text>کلاس:</Text>
              <Text>{item.class_room}</Text>
            </>
          ) : null}
        </View>
        <View style={styles.time}>
          <Text> {item.status === "cancelled" && "برگزار نمیشود"}</Text>
          <Text style={{ textDecorationLine: "underline" }}>
            {item.status === "scheduled" && item.start_time}
            {item.status === "scheduled" && (
              <Ionicons name="time-outline" size={15} />
            )}
          </Text>

          {item.status === "scheduled" && (
            <Text>{weekdayFa(item.weekday)}</Text>
          )}
        </View>
      </View>
    </View>
  );
};

export default ClassCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    fontFamily: "Vazirmatn",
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
    justifyContent: "center",
  },
});
