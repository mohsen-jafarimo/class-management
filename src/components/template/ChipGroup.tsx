import { SelectOption } from "@/constants/types";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ChipGroupProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  columns?: number;
}

const ChipGroup = ({ value, onChange, options, columns }: ChipGroupProps) => {
  return (
    <View style={styles.wrap}>
      {options.map((opt) => {
        const isSelected = opt.value === value;
        return (
          <TouchableOpacity
            key={String(opt.value)}
            onPress={() => onChange(opt.value)}
            activeOpacity={0.7}
            style={[
              styles.chip,
              //   `${width:${100 / columns - 2}% }`,
              isSelected && styles.chipSelected,
            ]}
          >
            <Text
              style={[styles.chipText, isSelected && styles.chipTextSelected]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default ChipGroup;

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row-reverse", // RTL
    flexWrap: "wrap",
    gap: 6,
  },
  chip: {
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#fff",
    alignItems: "center",
  },
  chipSelected: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  chipText: {
    fontSize: 13,
    fontFamily: "Vazirmatn",
    color: "#374151",
    writingDirection: "rtl",
  },
  chipTextSelected: {
    color: "#fff",
    fontWeight: "bold",
  },
});
