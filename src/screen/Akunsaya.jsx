import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  StyleSheet,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function AkunSaya({ navigation }) {
  const handleLogout = () => {
    Alert.alert("Logout", "Apakah kamu yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => navigation.replace("Login"),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#000" />
        </Pressable>
        <Text style={styles.topTitle}>Akun Saya</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Profile */}
      <View style={styles.profileWrapper}>
        <Image
          source={{
            uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuAc1f8sSFcjkuw97nzIM5Xv02n1AgzoMgkTj1AkgOjeNpLfDWN3S-f6DN1sqLIgX5XyChtPAGnLnfPtQWQh7WQoFWir0_lGEw_Gj3q-eW4aKxDVU8ZS6iz4P0vpai1eoz-qNx8HWvj5NSVMHANuBMntWctFC1uKh-MfmOIgRk4cn-3t2xFkcz3TASoe-YgpaJlMOE7fflxjfJIQrjJnRYc2e6xBB_oTVoPIh4UN2ys7Z9yuKVzDCq5usQ9xO6dB3piUpuHcC7syjjtz",
          }}
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>Abi Juliansyah</Text>
      </View>

      {/* Menu Section 1 */}
      <View style={styles.menuSection}>
        {menuItem("person", "Data Akun", () => navigation.navigate("DataAkun"))}
        {menuItem("favorite", "Wishlist", () => navigation.navigate("Wishlist"))}
        {menuItem("receipt-long", "Riwayat Pesanan", () => navigation.navigate("PesananSaya"))}
      </View>

      <View style={styles.divider} />

      {/* Menu Section 2 */}
      <View style={styles.menuSection}>
        {menuItem("settings", "Pengaturan", () => navigation.navigate("Pengaturan"))}
        {menuItem("help", "Bantuan", () => navigation.navigate("Bantuan"))}
      </View>

      <View style={styles.divider} />

      {/* Logout */}
      <View style={styles.menuSection}>
        {menuItemLogout("logout", "Logout", handleLogout)}
      </View>
    </ScrollView>
  );
}

/* COMPONENT: Menu Item */
function menuItem(icon, label, onPress) {
  return (
    <Pressable style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <View style={styles.menuIconBox}>
          <MaterialIcons name={icon} size={22} color="#135bec" />
        </View>
        <Text style={styles.menuText}>{label}</Text>
      </View>
      <MaterialIcons name="chevron-right" size={24} color="#999" />
    </Pressable>
  );
}

/* COMPONENT: Logout Item */
function menuItemLogout(icon, label, onPress) {
  return (
    <Pressable style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <View style={styles.menuIconBoxLogout}>
          <MaterialIcons name={icon} size={22} color="#ff3333" />
        </View>
        <Text style={styles.menuTextLogout}>{label}</Text>
      </View>
    </Pressable>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f6f8" },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "space-between",
  },

  topTitle: { fontSize: 18, fontWeight: "bold" },

  profileWrapper: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 100,
  },

  profileName: { fontSize: 22, marginTop: 10, fontWeight: "bold" },

  menuSection: { paddingHorizontal: 16, gap: 10 },

  menuItem: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  menuIconBox: {
    backgroundColor: "#135bec20",
    padding: 10,
    borderRadius: 10,
  },

  menuIconBoxLogout: {
    backgroundColor: "#ff333320",
    padding: 10,
    borderRadius: 10,
  },

  menuText: { fontSize: 16, fontWeight: "500" },
  menuTextLogout: { fontSize: 16, fontWeight: "600", color: "#ff3333" },

  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 20,
    marginHorizontal: 16,
  },
});
