// components/Select.jsx
import { MAJORS } from "@/constants/majors";
import { SelectOption } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

interface SelectProps {
  value: string | null;
  onChange: (value: string) => void;
  options: SelectOption<string>[];
  placeholder: string;
}

export default function Select({
  value,
  onChange,
  placeholder = "رشته را انتخاب کنید",
}: SelectProps) {
  const [open, setOpen] = useState(false);

  const selectedLabel = MAJORS.find((item) => item.value === value)?.label;

  return (
    <>
      {/* دکمه‌ای که جای select رو می‌گیره */}

      <TouchableOpacity
        style={styles.trigger}
        onPress={() => setOpen(true)}
        activeOpacity={0.7}
      >
        <Text style={[styles.triggerText]} numberOfLines={1}>
          {selectedLabel ?? "انتخاب رشته"}
        </Text>
        <Text style={styles.arrow}>
          <Ionicons name="funnel-outline" size={20} />
        </Text>
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.sheetTitle}>انتخاب کنید</Text>

            <FlatList
              data={MAJORS}
              keyExtractor={(item) => String(item.value)}
              renderItem={({ item }) => {
                const isSelected = item.value === value;
                return (
                  <TouchableOpacity
                    style={[styles.option, isSelected && styles.optionSelected]}
                    onPress={() => {
                      onChange(item.value);
                      setOpen(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        isSelected && styles.optionTextSelected,
                      ]}
                    >
                      {item.label}
                    </Text>
                    {isSelected && <Ionicons name="checkmark" />}
                  </TouchableOpacity>
                );
              }}
              style={{ maxHeight: 320 }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row-reverse", // RTL: متن راست، فلش چپ
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  triggerText: {
    fontSize: 15,
    fontFamily: "Vazirmatn",
    textAlign: "right",
    writingDirection: "rtl",
    flex: 1,
    color: "#9ca3af",
  },
  arrow: {
    fontSize: 14,
    color: "#6b7280",
    marginStart: 8,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 24,
  },
  sheet: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "Vazirmatn",
    textAlign: "right",
    writingDirection: "rtl",
    marginBottom: 12,
    color: "#111827",
  },
  option: {
    flexDirection: "row-reverse", // RTL
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  optionSelected: {
    backgroundColor: "#eff6ff",
  },
  optionText: {
    fontSize: 15,
    fontFamily: "Vazirmatn",
    textAlign: "right",
    writingDirection: "rtl",
    color: "#374151",
    flex: 1,
  },
  optionTextSelected: {
    color: "#2563eb",
    fontWeight: "bold",
  },
  check: {
    color: "#2563eb",
    fontSize: 16,
    fontWeight: "bold",
  },
});
