import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Kategori() {
  const navigation = useNavigation();
  const [selected, setSelected] = useState("Semua");

  const categoryTabs = [
    "Semua",
    "Kaos",
    "Kemeja",
    "Celana",
    "Jeans",
    "Jaket",
    "Hoodie",
    "Sweater",
    "Jam Tangan",
    "Sepatu",
    "Aksesoris",
  ];

  const products = [
    {
      id: 1,
      name: "Kaos Oversize Hitam",
      price: "Rp 120.000",
      category: "Kaos",
      image: require("../../assets/images/kaos_oversize.jpg"),
      rating: 4.8,
    },
    {
      id: 2,
      name: "Kaos Polos Putih",
      price: "Rp 90.000",
      category: "Kaos",
      image: require("../../assets/images/kaos_putih.jpg"),
      rating: 4.7,
    },
    {
      id: 3,
      name: "Kemeja Flanel",
      price: "Rp 250.000",
      category: "Kemeja",
      image: require("../../assets/images/kemeja_flanel.jpg"),
      rating: 4.9,
    },
    {
      id: 4,
      name: "Kemeja Kotak",
      price: "Rp 220.000",
      category: "Kemeja",
      image: require("../../assets/images/kemeja_kotak.jpg"),
      rating: 4.6,
    },
    {
      id: 5,
      name: "Celana Chino",
      price: "Rp 180.000",
      category: "Celana",
      image: require("../../assets/images/celana_chino.jpg"),
      rating: 4.7,
    },
    {
      id: 6,
      name: "Jeans Slimfit",
      price: "Rp 260.000",
      category: "Jeans",
      image: require("../../assets/images/jeans_slimfit.jpg"),
      rating: 4.8,
    },
    {
      id: 7,
      name: "Jaket Varsity",
      price: "Rp 320.000",
      category: "Jaket",
      image: require("../../assets/images/jaket_varsity.jpg"),
      rating: 4.9,
    },
    {
      id: 8,
      name: "Hoodie Polos",
      price: "Rp 150.000",
      category: "Hoodie",
      image: require("../../assets/images/hoodie_polos.jpg"),
      rating: 4.6,
    },
    {
      id: 9,
      name: "Hoodie Premium",
      price: "Rp 230.000",
      category: "Hoodie",
      image: require("../../assets/images/hoodie_premium.jpg"),
      rating: 4.9,
    },
    {
      id: 10,
      name: "Sweater Rajut",
      price: "Rp 210.000",
      category: "Sweater",
      image: require("../../assets/images/sweater_rajut.jpg"),
      rating: 4.8,
    },
    {
      id: 11,
      name: "Sweater Tebal",
      price: "Rp 240.000",
      category: "Sweater",
      image: require("../../assets/images/sweater_tebat.jpg"),
      rating: 4.7,
    },
    {
      id: 12,
      name: "Jam Tangan Sport",
      price: "Rp 500.000",
      category: "Jam Tangan",
      image: require("../../assets/images/jam_sport.jpg"),
      rating: 4.9,
    },
    {
      id: 13,
      name: "Jam Tangan Elegan",
      price: "Rp 780.000",
      category: "Jam Tangan",
      image: require("../../assets/images/jam_elegan.jpg"),
      rating: 5.0,
    },
    {
      id: 14,
      name: "Sepatu Casual",
      price: "Rp 330.000",
      category: "Sepatu",
      image: require("../../assets/images/sepatu_casual.jpg"),
      rating: 4.7,
    },
    {
      id: 15,
      name: "Topi Fashion",
      price: "Rp 70.000",
      category: "Aksesoris",
      image: require("../../assets/images/topi.jpg"),
      rating: 4.6,
    },
    {
      id: 16,
      name: "Kalung Silver",
      price: "Rp 120.000",
      category: "Aksesoris",
      image: require("../../assets/images/kalung.jpg"),
      rating: 4.8,
    },
  ];

  const filteredProducts =
    selected === "Semua"
      ? products
      : products.filter((p) => p.category === selected);

  return (
    <View style={{ flex: 1, backgroundColor: "#101622" }}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Katalog</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* SEARCH */}
      <View style={styles.searchBox}>
        <MaterialIcons name="search" size={24} color="#aaa" />
        <TextInput
          placeholder="Cari produk..."
          placeholderTextColor="#aaa"
          style={styles.searchInput}
        />
      </View>

      {/* TABS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.tabs}>
          {categoryTabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setSelected(tab)}
              style={[
                styles.tabItem,
                selected === tab && styles.tabActive,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selected === tab && styles.tabTextActive,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* PRODUK */}
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16 }}>
        <View style={styles.grid}>
          {filteredProducts.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() =>
                navigation.navigate("Produkdetail", { product: item })
              }
            >
              <Image source={item.image} style={styles.image} />
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
              <View style={styles.rating}>
                <MaterialIcons name="star" size={16} color="#f4c20d" />
                <Text style={{ color: "white", marginLeft: 4 }}>
                  {item.rating}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/* ================= STYLE ================= */
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { color: "white", fontSize: 18, fontWeight: "bold" },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a2333",
    padding: 12,
    marginHorizontal: 16,
    borderRadius: 10,
  },
  searchInput: { color: "white", marginLeft: 10, flex: 1 },

  tabs: { flexDirection: "row", paddingHorizontal: 16, marginTop: 16 },
  tabItem: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: "#1a2333",
    marginRight: 10,
  },
  tabActive: { backgroundColor: "#135bec" },
  tabText: { color: "#ccc", fontSize: 14 },
  tabTextActive: { color: "white", fontWeight: "bold" },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 16,
  },
  card: {
    width: "48%",
    backgroundColor: "#1a2333",
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },
  image: { width: "100%", height: 160, borderRadius: 10 },
  productName: {
    color: "white",
    marginTop: 10,
    fontWeight: "bold",
  },
  price: { color: "#4dbf50", marginTop: 5, fontWeight: "bold" },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
});
