import { WEEKDAYS } from "@/constants/date";
// import { MAJORS } from "@/constants/majors";
import type { SelectOption } from "@/constants/types";
import { createClasses } from "@/lib/clasess";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ChipGroup from "./ChipGroup";
import Select from "./Select";
interface AddClassModalProps {
  visible: boolean;
  onClose: () => void;
  onCreated: () => void;
}

const MAJORS: SelectOption<string>[] = [
  { label: "مهندسی کامپیوتر", value: "Computer Engineering" },
  { label: "میکروبیولوژی", value: "Microbiology" },
  { label: "مهندسی معماری", value: "Architecture Engineering" },
  { label: "حقوق", value: "Law" },
  { label: "علوم تربیتی", value: "Educational Sciences" },
  { label: "مدیریت", value: "Management" },
  { label: "زبان انگلیسی", value: "English Language" },
  { label: "علوم ورزشی", value: "Sports Sciences" },
  { label: "روانشناسی", value: "Psychology" },
  { label: "مهندسی عمران", value: "Civil Engineering" },
  { label: "مهندسی برق", value: "Electrical Engineering" },
  { label: "مهندسی نقشه برداری", value: "Surveying Engineering" },
  { label: "عمومی ها", value: "Generals" },
];

const AddClassModal = ({ visible, onClose, onCreated }: AddClassModalProps) => {
  // 👇 فقط stateها تایپ‌دار
  const [courseName, setCourseName] = useState<string>("");
  const [professor, setProfessor] = useState<string>("");
  const [classRoom, setClassRoom] = useState<string>("");
  const [field, setField] = useState<string | null>(null);
  const [weekday, setWeekday] = useState<string>("");
  const [start_time, setStart_time] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);

  async function handleSubmit(): Promise<void> {
    if (
      !courseName ||
      !professor ||
      !classRoom ||
      !field ||
      !weekday ||
      !start_time ||
      !status
    ) {
      Alert.alert("خطا", "همه فیلد ها رو پر کنید");
      return;
    }

    setLoading(true);
    try {
      await createClasses({
        course_name: courseName.trim(),
        professor: professor.trim(),
        class_room: classRoom.trim(),
        field,
        weekday,
        start_time,
        status,
      });
      setCourseName("");
      setClassRoom("");
      setProfessor("");
      setField("");
      setWeekday("");
      setStart_time("");
      setStatus("");
      onCreated();
      onClose();
    } catch (e) {
      const message = e instanceof Error ? e.message : "خطای ناشناخته";
      Alert.alert("خطا", message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            {/* هدر */}
            <View style={styles.header}>
              <Text style={styles.title}>افزودن کلاس</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
              <Text style={styles.label}>نام درس</Text>
              <TextInput
                value={courseName}
                onChangeText={setCourseName}
                placeholder="مثلاً برنامه‌نویسی وب"
                style={styles.input}
                placeholderTextColor="#9ca3af"
              />

              <Text style={styles.label}>استاد</Text>
              <TextInput
                value={professor}
                onChangeText={setProfessor}
                placeholder="مثلاً دکتر احمدی"
                style={styles.input}
                placeholderTextColor="#9ca3af"
              />

              <Text style={styles.label}>شماره کلاس</Text>
              <TextInput
                value={classRoom}
                onChangeText={setClassRoom}
                placeholder="مثلاً 201"
                keyboardType="numeric"
                style={styles.input}
                placeholderTextColor="#9ca3af"
              />

              <Text style={styles.label}>رشته</Text>
              <Select
                value={field}
                onChange={(v) => setField(v)}
                options={MAJORS}
                placeholder="انتخاب رشته"
              />

              <Text style={styles.label}>روز هفته</Text>
              <ChipGroup
                value={weekday}
                onChange={setWeekday}
                options={WEEKDAYS}
                columns={4}
              />

              <Text style={styles.label}>ساعت شروع (۱ تا ۲۴)</Text>
              <TextInput
                value={start_time}
                onChangeText={(t) => setStart_time(t)}
                placeholder="مثلاً 10"
                maxLength={5}
                style={styles.input}
                placeholderTextColor="#9ca3af"
              />
              <Text style={styles.label}>انتخاب وضیعت</Text>
              <ChipGroup
                value={status}
                onChange={setStatus}
                options={[
                  { label: "برگزار میشود", value: "scheduled" },
                  { label: "کنسل شد", value: "cancelled" },
                ]}
                columns={2}
              />
              <TouchableOpacity
                style={[
                  styles.submitBtn,
                  loading && { backgroundColor: "#93c5fd" },
                ]}
                onPress={() => void handleSubmit()}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.submitText}>ثبت کلاس</Text>
                )}
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default AddClassModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "90%",
    paddingBottom: 16,
  },
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    fontFamily: "Vazirmatn",
    color: "#111827",
  },
  closeBtn: { padding: 6 },
  closeText: { fontSize: 18, color: "#6b7280" },
  label: {
    fontSize: 13,
    fontFamily: "Vazirmatn",
    textAlign: "right",
    writingDirection: "rtl",
    color: "#374151",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Vazirmatn",
    textAlign: "right",
    writingDirection: "rtl",
    backgroundColor: "#f9fafb",
  },
  submitBtn: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "Vazirmatn",
  },
});
