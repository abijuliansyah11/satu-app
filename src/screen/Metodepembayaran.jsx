import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Metodepembayaran() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={26} color="#fff" />
        </Pressable>

        <Text style={styles.pageTitle}>Metode Pembayaran</Text>

        <View style={{ width: 30 }} />
      </View>

      <View style={{ padding: 20 }}>
        <Text style={styles.label}>Pilih Metode Pembayaran</Text>

        <Text style={styles.option}>DANA</Text>
        <Text style={styles.option}>OVO</Text>
        <Text style={styles.option}>BRI</Text>
        <Text style={styles.option}>BNI</Text>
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
  option: {
    marginTop: 12,
    fontSize: 16,
    paddingVertical: 8,
  },
});
