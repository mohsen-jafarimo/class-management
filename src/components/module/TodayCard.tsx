import { MONTH, WEEKDAYS } from "@/constants/date";
import { toJalaali } from "jalaali-js";
import { StyleSheet, Text, View } from "react-native";
const TodayCard = () => {
  const now = new Date();
  const j = toJalaali(now.getFullYear(), now.getMonth() + 1, now.getDate());

  const days = WEEKDAYS[now.getDay()]?.label || "";
  const datestr = `${j.jd} ${MONTH[j.jm - 1]} ${j.jy}`;
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{datestr}</Text>

      <Text style={styles.text}>{days}</Text>
    </View>
  );
};

export default TodayCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    color: "#c7baba",
    flexDirection: "row",
    gap: 20,
    alignSelf: "flex-end",
    margin: 10,
    fontWeight: "bold",
  },
  text: {
    fontFamily: "Vazirmatn",
    color: "#4f4c4c", // اصلاح علامت #
    fontWeight: "bold",
  },
});
