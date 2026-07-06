import React from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function Pengaturan({ navigation }) {
  return (
    <View style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#003366" />
        </Pressable>
        <Text style={styles.topTitle}>Pengaturan Akun</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
        {/* SECTION 1 */}
        <MenuItem title="Keamanan & Akun" />
        <MenuItem title="Alamat Saya" />
        <MenuItem title="Kartu / Rekening Bank" />

        {/* Subtitle */}
        <Text style={styles.sectionLabel}>Pengaturan</Text>

        <MenuItem title="Pengaturan Chat" />
        <MenuItem title="Pengaturan Notifikasi" />
        <MenuItem title="Pengaturan Privasi" />
        <MenuItem title="Pengguna Diblokir" />
        <MenuItem
          title="Bahasa / Language"
          sub="Bahasa Indonesia"
        />

        {/* Subtitle */}
        <Text style={styles.sectionLabel}>Bantuan</Text>

        <MenuItem title="Pusat Bantuan" />
        <MenuItem title="Peraturan Komunitas" />
        <MenuItem title="Kebijakan" />
        <MenuItem title="Suka BoyX? Nilai kami!" />
        <MenuItem title="Informasi" />
        <MenuItem title="Ajukan Penghapusan Akun" />

      </ScrollView>
    </View>
  );
}

// COMPONENT MENU ITEM
const MenuItem = ({ title, sub }) => (
  <Pressable style={styles.itemBox}>
    <Text style={styles.itemTitle}>{title}</Text>
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {sub && <Text style={styles.itemSub}>{sub}</Text>}
      <MaterialIcons name="keyboard-arrow-right" size={24} color="#777" />
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#ffffff",
  },

  topTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#003366",
  },

  sectionLabel: {
    backgroundColor: "#f2f6ff",
    paddingVertical: 10,
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: "bold",
    color: "#003366",
  },

  itemBox: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e5e5",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemTitle: {
    fontSize: 16,
    color: "#000",
  },

  itemSub: {
    fontSize: 13,
    marginRight: 6,
    color: "#0055aa",
  },
});
