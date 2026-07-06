import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Pembayaran() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={26} color="#fff" />
        </Pressable>

        <Text style={styles.pageTitle}>Pembayaran</Text>

        <View style={{ width: 30 }} />
      </View>

      <View style={{ padding: 20 }}>
        <Text style={styles.label}>Halaman Pembayaran</Text>
        <Text style={styles.desc}>(Tambahkan QR atau metode lain di sini)</Text>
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
  desc: { marginTop: 10, color: "#666" },
});
