import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, TextInput } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Ubahalamat() {
  const navigation = useNavigation();

  // 🔹 State baru untuk menyimpan input alamat
  const [nama, setNama] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamatLengkap, setAlamatLengkap] = useState("");

  // 🔹 Tombol Simpan → kembali ke halaman Checkout
  const simpanAlamat = () => {
    navigation.navigate("Checkout", {
      nama,
      telepon,
      alamatLengkap,
    });
  };

  return (
    <View style={styles.container}>
      {/* =================== TOP BAR =================== */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={26} color="#fff" />
        </Pressable>

        <Text style={styles.pageTitle}>Ubah Alamat</Text>

        <View style={{ width: 30 }} />
      </View>

      {/* =================== FORM =================== */}
      <View style={{ padding: 20 }}>
        <Text style={styles.label}>Form Ubah Alamat</Text>
        <Text style={styles.desc}>
          Silakan ubah data alamat pengiriman Anda di bawah ini.
        </Text>

        {/* Input Nama */}
        <Text style={styles.inputLabel}>Nama Penerima</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama penerima"
          value={nama}
          onChangeText={setNama}
        />

        {/* Input Telepon */}
        <Text style={styles.inputLabel}>Nomor Telepon</Text>
        <TextInput
          style={styles.input}
          placeholder="08xxxxx"
          keyboardType="phone-pad"
          value={telepon}
          onChangeText={setTelepon}
        />

        {/* Input Alamat */}
        <Text style={styles.inputLabel}>Alamat Lengkap</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Masukkan alamat lengkap"
          value={alamatLengkap}
          onChangeText={setAlamatLengkap}
          multiline
        />

        {/* Tombol Simpan */}
        <Pressable style={styles.simpanBtn} onPress={simpanAlamat}>
          <Text style={styles.simpanText}>Simpan Alamat</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#135bec",
    padding: 14,
  },

  pageTitle: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  label: { fontSize: 18, fontWeight: "bold" },
  desc: { color: "#555", marginTop: 6 },

  inputLabel: {
    marginTop: 20,
    marginBottom: 6,
    fontSize: 16,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  simpanBtn: {
    backgroundColor: "#135bec",
    padding: 16,
    borderRadius: 10,
    marginTop: 30,
  },

  simpanText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
