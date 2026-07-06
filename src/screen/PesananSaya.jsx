import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function PesananSaya({ navigation }) {
  const [activeTab, setActiveTab] = useState("Dikemas");

  // ===== Dummy Data =====
  const orders = [
    {
      id: 1,
      status: "Dikemas",
      toko: "Fashion Boy's",
      title: "Kaos Boxy Oversize",
      image:
        "https://down-id.img.susercontent.com/file/id-11134207-7r98u-ls3v4lzhykxv8d", // contoh image online
      hargaAsli: 90000,
      hargaDiskon: 85000,
      jumlah: 1,
      total: 79675,
      estimasi: "20 Des - 30 Des",
    },
  ];

  const rekomendasi = [
    {
      id: 11,
      title: "Jaket Semi Parka",
      price: "Rp40.000",
      image:
        "https://down-id.img.susercontent.com/file/sg-11134201-7rd6o-ls3v6x5e8rv67c",
    },
    {
      id: 12,
      title: "Sepatu Snaker",
      price: "Rp85.000",
      image:
        "https://down-id.img.susercontent.com/file/id-11134207-7qul6-lhs4v1k04qvb27",
    },
  ];

  const tabs = ["Belum Bayar", "Dikemas", "Dikirim", "Selesai", "Pengembalian"];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios" size={24} color="#000" />
        </Pressable>
        <Text style={styles.topTitle}>Pesanan Saya</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tab Menu */}
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <Pressable key={tab} onPress={() => setActiveTab(tab)}>
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </Pressable>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Pesanan List */}
        {orders
          .filter((o) => o.status === activeTab)
          .map((order) => (
            <View key={order.id} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.toko}>{order.toko}</Text>
                <Text style={styles.status}>{order.status}</Text>
              </View>

              <View style={styles.productRow}>
                <Image source={{ uri: order.image }} style={styles.image} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.title}>{order.title}</Text>
                  <Text style={styles.qty}>x{order.jumlah}</Text>

                  <View style={styles.priceRow}>
                    <Text style={styles.hargaCoret}>
                      Rp{order.hargaAsli.toLocaleString()}
                    </Text>
                    <Text style={styles.harga}>Rp{order.hargaDiskon.toLocaleString()}</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.total}>
                Total {order.jumlah} produk: Rp{order.total.toLocaleString()}
              </Text>

              <View style={styles.estimasiBox}>
                <Text style={styles.estimasiText}>
                  Estimasi Tiba: {order.estimasi}
                </Text>
              </View>

              <Pressable style={styles.btnHubungi}>
                <Text style={styles.btnHubungiText}>Hubungi Penjual</Text>
              </Pressable>
            </View>
          ))}

        {/* Rekomendasi */}
        <Text style={styles.rekoTitle}>Kamu Mungkin Juga Suka</Text>

        <View style={styles.rekoContainer}>
          {rekomendasi.map((item) => (
            <View key={item.id} style={styles.rekoItem}>
              <Image source={{ uri: item.image }} style={styles.rekoImg} />
              <Text style={styles.rekoText} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.rekoPrice}>{item.price}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "space-between",
  },
  topTitle: { fontSize: 20, fontWeight: "bold" },

  // Tabs
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  tabText: {
    fontSize: 15,
    color: "#777",
    paddingBottom: 6,
    textAlign: "center",
  },
  activeTabText: {
    color: "#135bec",
    fontWeight: "bold",
  },
  tabIndicator: {
    height: 3,
    backgroundColor: "#135bec",
    marginTop: 4,
  },

  // Card pesanan
  card: {
    backgroundColor: "#fff",
    padding: 12,
    margin: 10,
    borderRadius: 8,
    elevation: 2,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  toko: { fontWeight: "bold" },
  status: { color: "#135bec", fontWeight: "bold" },

  productRow: { flexDirection: "row", marginTop: 10 },
  image: { width: 70, height: 70, borderRadius: 6 },
  title: { fontWeight: "bold", fontSize: 13 },
  qty: { color: "#777", marginTop: 4 },
  priceRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  hargaCoret: {
    textDecorationLine: "line-through",
    color: "#999",
    marginRight: 10,
  },
  harga: { fontWeight: "bold", color: "#000" },

  total: { marginTop: 10, fontWeight: "bold", textAlign: "right" },

  estimasiBox: {
    backgroundColor: "#eaffef",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
  },
  estimasiText: { color: "#00b35a", fontWeight: "bold" },

  btnHubungi: {
    borderWidth: 1,
    borderColor: "#135bec",
    padding: 10,
    alignItems: "center",
    borderRadius: 6,
    marginTop: 10,
  },
  btnHubungiText: { color: "#135bec", fontWeight: "bold" },

  // Rekomendasi
  rekoTitle: {
    marginLeft: 16,
    marginTop: 20,
    fontWeight: "bold",
    fontSize: 16,
  },
  rekoContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  rekoItem: { width: "45%" },
  rekoImg: { width: "100%", height: 140, borderRadius: 6 },
  rekoText: { marginTop: 5, fontSize: 13 },
  rekoPrice: {
    color: "#135bec",
    fontWeight: "bold",
    marginTop: 4,
  },
});
