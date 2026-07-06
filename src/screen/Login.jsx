import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { login } from "../api";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Peringatan", "Email dan password tidak boleh kosong!");
      return;
    }

    setLoading(true);

    try {
      const res = await login({
        email,
        password,
      });

      console.log("===== LOGIN BERHASIL =====");
      console.log(res);

      if (res.token) {
        await AsyncStorage.setItem("token", res.token);
        await AsyncStorage.setItem("user", JSON.stringify(res.user));

        Alert.alert("Sukses", "Login berhasil");

        navigation.replace("HomeTwo");
      } else {
        Alert.alert(
          "Login Gagal",
          res.message || "Email atau password salah."
        );
      }
    } catch (error) {
      console.log("=========== AXIOS ERROR ===========");
      console.log("MESSAGE :", error.message);
      console.log("STATUS  :", error.response?.status);
      console.log("DATA    :", error.response?.data);
      console.log("FULL ERROR :", error);

      if (error.response) {
        Alert.alert(
          "Login Gagal",
          JSON.stringify(error.response.data)
        );
      } else {
        Alert.alert(
          "Koneksi Gagal",
          "Tidak dapat terhubung ke server."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={require("../../assets/images/header.jpg")}
        style={styles.headerImage}
      />

      <View style={styles.textBox}>
        <Text style={styles.title}>Selamat Datang Fashion Boy's</Text>
        <Text style={styles.subtitle}>
          Masuk untuk melanjutkan ke akun Anda.
        </Text>
      </View>

      <View style={styles.inputBox}>
        <Text style={styles.label}>Email</Text>

        <TextInput
          placeholder="Masukkan email Anda"
          style={styles.input}
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.inputBox}>
        <Text style={styles.label}>Password</Text>

        <View style={styles.passwordWrapper}>
          <TextInput
            placeholder="Masukkan password Anda"
            secureTextEntry={!showPassword}
            style={styles.passwordInput}
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={{ fontSize: 18 }}>👁</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.btnLogin, loading && { opacity: 0.6 }]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnLoginText}>Masuk</Text>
        )}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f6f8" },

  headerImage: {
    width: "100%",
    height: 230,
    resizeMode: "cover",
  },

  textBox: {
    paddingHorizontal: 20,
    marginTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111",
  },

  subtitle: {
    marginTop: 4,
    color: "#555",
    fontSize: 15,
  },

  inputBox: {
    paddingHorizontal: 20,
    marginTop: 20,
  },

  label: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    height: 50,
    borderRadius: 8,
    fontSize: 15,
    color: "#000",
  },

  passwordWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 8,
    height: 50,
  },

  passwordInput: {
    flex: 1,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#000",
  },

  eyeButton: {
    paddingHorizontal: 14,
  },

  btnLogin: {
    backgroundColor: "#135bec",
    marginHorizontal: 20,
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  btnLoginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});