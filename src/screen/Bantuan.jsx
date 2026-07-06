import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { MaterialIcons, Feather } from "@expo/vector-icons";

export default function Bantuan({ navigation }) {
  const [tab, setTab] = useState("Rekomendasi");

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>Pusat Bantuan</Text>
        <Feather name="file-text" size={22} color="#fff" />
      </View>

      <ScrollView>
        {/* TEXT WELCOME */}
        <Text style={styles.title}>Halo, apa ada yang bisa dibantu?</Text>

        {/* SEARCH BAR */}
        <View style={styles.searchBox}>
          <Feather name="search" size={20} color="#999" />
          <TextInput
            placeholder="Tanya Asisten AI"
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
        </View>

        {/* KEAMANAN AKUN */}
        <View style={styles.cardWarning}>
          <Feather name="shield" size={20} color="#003f88" />
          <Text style={styles.cardWarningText}>Jaga Keamanan Akunmu</Text>
          <Feather name="chevron-right" size={20} color="#003f88" />
        </View>

        {/* BANTUAN PESANAN */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Butuh Bantuan dengan Pesanan?</Text>
            <Text style={styles.link}>Ubah Pesanan</Text>
          </View>

          <View style={styles.orderBox}>
            <Image
              source={{ uri: "https://i.imgur.com/TxkS1Uy.png" }}
              style={styles.orderImage}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.orderName}>Kaos BoyX Premium Oversize</Text>
              <Text style={styles.orderStatus}>Dikemas</Text>
            </View>
          </View>

          <View style={styles.orderButtons}>
            <Pressable style={styles.btnOutline}>
              <Feather name="x-circle" size={18} color="#003f88" />
              <Text style={styles.btnOutlineText}>Batalkan Pesanan</Text>
            </Pressable>

            <Pressable style={styles.btnOutline}>
              <Feather name="map-pin" size={18} color="#003f88" />
              <Text style={styles.btnOutlineText}>Ubah Alamat</Text>
            </Pressable>
          </View>
        </View>

        {/* BANTUAN AKUN */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bantuan Akun</Text>

          <View style={styles.listItem}>
            <Feather name="smartphone" size={20} color="#003f88" />
            <Text style={styles.listText}>Ubah No. Handphone</Text>
            <Feather name="chevron-right" size={20} color="#888" />
          </View>
        </View>

        {/* TABS */}
        <View style={styles.tabs}>
          {["Rekomendasi", "Belanja di Shopee", "Promo & Hadiah"].map(
            (item) => (
              <Pressable key={item} onPress={() => setTab(item)}>
                <Text style={[styles.tabText, tab === item && styles.tabActive]}>
                  {item}
                </Text>
                {tab === item && <View style={styles.tabIndicator} />}
              </Pressable>
            )
          )}
        </View>

        {/* LIST FAQ */}
        <View style={styles.faq}>
          {faqList.map((item, index) => (
            <View key={index} style={styles.faqItem}>
              <Text style={styles.faqNumber}>{index + 1}</Text>
              <Text style={styles.faqText}>{item}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.moreLink}>Masih punya pertanyaan? Lihat Artikel Bantuan</Text>

        {/* HUBUNGI KAMI */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hubungi Kami</Text>

          <View style={styles.listItem}>
            <Feather name="message-circle" size={20} color="#003f88" />
            <Text style={styles.listText}>Chat Sekarang</Text>
            <Feather name="chevron-right" size={20} color="#888" />
          </View>

          <View style={styles.listItem}>
            <Feather name="phone-call" size={20} color="#003f88" />
            <Text style={styles.listText}>Telepon Kami</Text>
            <Text style={styles.subText}>07:00 - 21:59 WIB</Text>
          </View>
        </View>

        <View style={{ height: 50 }} />
      </ScrollView>
    </View>
  );
}

const faqList = [
  "[COD] Mengapa saya tidak bisa memilih metode pembayaran COD?",
  "[Pelacakan] Bagaimana cara mengetahui estimasi pengiriman?",
  "[Pembatalan] Apakah saya dapat membatalkan pesanan saya?",
  "[COD] Bagaimana cara melakukan pembelian metode COD?",
  "[Akun] Tidak menerima kode OTP lewat WhatsApp/SMS",
  "[Pesanan] Bagaimana cara melihat riwayat pesanan?",
  "[Akun] Cara mengubah nomor telepon saya",
  "[Pengembalian] Cara mengemas paket untuk dikembalikan",
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    backgroundColor: "#003f88",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  title: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: "#003f88",
  },

  searchBox: {
    margin: 16,
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: { marginLeft: 8, flex: 1, fontSize: 15 },

  cardWarning: {
    backgroundColor: "#e8f0ff",
    margin: 16,
    padding: 14,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardWarningText: { color: "#003f88", fontSize: 15, fontWeight: "500" },

  section: { marginTop: 20, paddingHorizontal: 16 },
  sectionHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700" },
  link: { color: "#003f88", fontSize: 14 },

  orderBox: {
    backgroundColor: "#f8f8ff",
    padding: 14,
    borderRadius: 12,
    flexDirection: "row",
    marginBottom: 10,
  },
  orderImage: { width: 60, height: 60, marginRight: 10, borderRadius: 6 },
  orderName: { fontSize: 14, fontWeight: "600" },
  orderStatus: { color: "#003f88", marginTop: 4 },

  orderButtons: { flexDirection: "row", justifyContent: "space-between" },
  btnOutline: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#003f88",
    borderRadius: 8,
    padding: 10,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
  },
  btnOutlineText: {
    color: "#003f88",
    fontWeight: "600",
    marginLeft: 6,
  },

  listItem: {
    backgroundColor: "#fafafa",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  listText: { flex: 1, fontSize: 15, marginLeft: 10 },
  subText: { color: "#777" },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 25,
    marginBottom: 10,
  },
  tabText: { fontSize: 14, color: "#777" },
  tabActive: { color: "#003f88", fontWeight: "800" },
  tabIndicator: {
    height: 3,
    backgroundColor: "#003f88",
    marginTop: 4,
    borderRadius: 10,
  },

  faq: { paddingHorizontal: 16, marginTop: 16 },
  faqItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    flexDirection: "row",
  },
  faqNumber: {
    width: 25,
    fontWeight: "700",
    color: "#003f88",
  },
  faqText: { flex: 1, fontSize: 15 },

  moreLink: {
    textAlign: "center",
    marginTop: 16,
    color: "#003f88",
    fontWeight: "600",
  },
});
