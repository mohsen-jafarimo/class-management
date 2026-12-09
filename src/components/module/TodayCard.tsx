import { MONTH, WEEKDAYS } from "@/constants/date";
import { toJalaali } from "jalaali-js";
import { StyleSheet, Text, View } from "react-native";
const TodayCard = () => {
  const now = new Date();
  const j = toJalaali(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  const days = WEEKDAYS[now.getDay()].label;
  const datestr = `${j.jd} ${MONTH[j.jm]} ${j.jy}`;
  return (
    <View style={styles.container}>
      <Text style={{ fontFamily: "Vazirmatn", color: "4f4c4c" }}>
        {datestr}
      </Text>

      <Text style={{ fontFamily: "Vazirmatn", color: "4f4c4c" }}>{days}</Text>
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
});
