// src/app/login.js
import { login } from "@/lib/auth";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");
    if (!username.trim() || !password) {
      setError("نام کاربری و رمز عبور را وارد کنید");
      return;
    }

    setLoading(true);
    try {
      await login(username, password);
      router.replace("/(admin)");
    } catch (e) {
      setError("نام کاربری یا رمز عبور اشتباه است");
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}> ورود ناظر</Text>
      </View>
      <View style={styles.form}>
        <TextInput
          placeholder="نام کاربری"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          keyboardType="numeric"
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="رمز ورود"
          style={styles.input}
          focusable
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <TouchableOpacity
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.8}
          style={[styles.button, loading && styles.buttonDisabled]}
        >
          {loading && <ActivityIndicator color="#fff" />}
          {loading === false && <Text style={styles.submitbtn}>ورود</Text>}
        </TouchableOpacity>
      </View>

      <Text style={styles.introduce}>طراحی و توسعه برنامه توسط محسن جعفری</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    borderBottomWidth: 1,
    padding: 4,
    borderBottomColor: "rgb(235, 172, 235)",
    fontFamily: "Vazirmatn",
  },
  form: {
    padding: 10,
    gap: 20,
    alignItems: "stretch",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Vazirmatn",
    writingDirection: "rtl",
    backgroundColor: "#f9fafb",
    width: 200,
  },
  error: {
    color: "#dc2626",
    fontFamily: "Vazirmatn",
    textAlign: "right",
    writingDirection: "rtl",
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: "#93c5fd",
  },
  submitbtn: {
    fontFamily: "Vazirmatn",
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  introduce: {
    fontFamily: "Vazirmatn",
    color: "#e0d6d6",
    marginTop: 100,
  },
});
