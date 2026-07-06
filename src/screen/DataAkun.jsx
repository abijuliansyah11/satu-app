import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

// ========== TAMBAHAN: navigation hook ==========
import { useNavigation } from "@react-navigation/native";
// ===============================================

export default function Akunsaya() {
  // ========== TAMBAHAN: navigation & local profile state ==========
  const navigation = useNavigation();

  // default data sesuai tampilan awal Anda (digunakan pada UI)
  const [profile, setProfile] = useState({
    name: "Nama Pengguna",
    email: "email@example.com",
    phone: "08xxxxxxxxxx",
    avatar: "https://via.placeholder.com/120.png?text=Foto",
  });

  // modal edit
  const [modalVisible, setModalVisible] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editEmail, setEditEmail] = useState(profile.email);
  const [editPhone, setEditPhone] = useState(profile.phone);
  // ================================================================

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Data Akun Saya</Text>
      </View>

      {/* FOTO PROFIL */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: profile.avatar }}
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>{profile.name}</Text>
        <Text style={styles.profileEmail}>{profile.email}</Text>
      </View>

      {/* DATA DETAIL */}
      <View style={styles.infoBox}>
        <View style={styles.infoRow}>
          <MaterialIcons name="person" size={24} color="#135bec" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <Text style={styles.value}>{profile.name}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <MaterialIcons name="email" size={24} color="#135bec" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{profile.email}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <MaterialIcons name="phone" size={24} color="#135bec" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.label}>No. Telepon</Text>
            <Text style={styles.value}>{profile.phone}</Text>
          </View>
        </View>
      </View>

      {/* TOMBOL EDIT */}
      <TouchableOpacity
        style={styles.editBtn}
        onPress={() => {
          // buka modal edit
          setEditName(profile.name);
          setEditEmail(profile.email);
          setEditPhone(profile.phone);
          setModalVisible(true);
        }}
      >
        <MaterialIcons name="edit" size={22} color="white" />
        <Text style={styles.editText}>Edit Profil</Text>
      </TouchableOpacity>

      {/* TOMBOL LOGOUT */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => {
          // kembali ke screen Login (pastikan ada screen Login di stack)
          navigation.navigate("Login");
        }}
      >
        <MaterialIcons name="logout" size={22} color="white" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />

      {/* ========== MODAL EDIT PROFIL (TAMBAHAN) ========== */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={modalStyles.backdrop}>
          <View style={modalStyles.modalBox}>
            <Text style={modalStyles.modalTitle}>Edit Profil</Text>

            <Text style={modalStyles.inputLabel}>Nama Lengkap</Text>
            <TextInput
              style={modalStyles.input}
              value={editName}
              onChangeText={setEditName}
              placeholder="Nama Lengkap"
              placeholderTextColor="#999"
            />

            <Text style={modalStyles.inputLabel}>Email</Text>
            <TextInput
              style={modalStyles.input}
              value={editEmail}
              onChangeText={setEditEmail}
              placeholder="email@example.com"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={modalStyles.inputLabel}>No. Telepon</Text>
            <TextInput
              style={modalStyles.input}
              value={editPhone}
              onChangeText={setEditPhone}
              placeholder="08xxxxxxxxxx"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
            />

            <View style={modalStyles.row}>
              <TouchableOpacity
                style={[modalStyles.btn, modalStyles.cancelBtn]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={modalStyles.cancelText}>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[modalStyles.btn, modalStyles.saveBtn]}
                onPress={() => {
                  // simpan perubahan ke state profile (local)
                  setProfile((p) => ({
                    ...p,
                    name: editName,
                    email: editEmail,
                    phone: editPhone,
                  }));
                  setModalVisible(false);
                }}
              >
                <Text style={modalStyles.saveText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {/* =================================================== */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101622",
  },

  header: {
    padding: 20,
    paddingTop: 50,
    alignItems: "center",
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  profileSection: {
    alignItems: "center",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#135bec",
  },
  profileName: {
    marginTop: 12,
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  profileEmail: {
    color: "#ccc",
    marginTop: 4,
  },

  infoBox: {
    backgroundColor: "#1c2640",
    marginHorizontal: 20,
    marginTop: 30,
    padding: 20,
    borderRadius: 12,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2c3552",
  },

  label: {
    color: "#aaa",
    fontSize: 13,
  },
  value: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  editBtn: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#135bec",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  editText: {
    marginLeft: 8,
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  logoutBtn: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#d63031",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    marginLeft: 8,
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

// ========== style untuk modal ==========
const modalStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  inputLabel: {
    color: "#333",
    marginTop: 8,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#f2f4f7",
    padding: 10,
    borderRadius: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  btn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 6,
  },
  cancelBtn: {
    backgroundColor: "#e6e6e6",
  },
  cancelText: {
    color: "#333",
    fontWeight: "600",
  },
  saveBtn: {
    backgroundColor: "#135bec",
  },
  saveText: {
    color: "#fff",
    fontWeight: "700",
  },
});
