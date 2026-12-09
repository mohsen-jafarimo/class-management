// components/FilterCard.jsx
import { MAJORS } from "@/constants/majors";
import { StyleSheet, View } from "react-native";
import Select from "../template/Select";
interface FilterProps {
  items: string | null;
  onChangeField: (value: string) => void;
}
export default function FilterCard({ items, onChangeField }: FilterProps) {
  return (
    <View style={styles.card}>
      <Select
        value={items}
        onChange={onChangeField}
        options={MAJORS}
        placeholder="رشته را انتخاب کنید"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    margin: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  label: {
    fontSize: 14,
    fontFamily: "Vazirmatn",
    textAlign: "right",
    writingDirection: "rtl",
    color: "#6b7280",
    marginBottom: 8,
  },
});
