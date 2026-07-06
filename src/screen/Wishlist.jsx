import React, { useContext, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

import { WishlistContext } from "../context/Wishlist";
import { MaterialIcons } from "@expo/vector-icons";

export default function Wishlist({ navigation }) {
  const { wishlist, removeWishlist, addToWishlist } = useContext(WishlistContext);

  // Tambahkan produk TEST otomatis jika wishlist kosong
  useEffect(() => {
    if (wishlist.length === 0) {
      addToWishlist({
        id: 1,
        name: "Kemeja Flanel Kotak",
        price: 15.0000,
        image: "https://via.placeholder.com/150",
      });

      addToWishlist({
        id: 2,
        name: "Kaos Polos Premium Navy",
        price: 12.0000,
        image: "https://via.placeholder.com/150",
      });
    }
  }, []);

  return (
    <View style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>

        <Text style={styles.title}>Wishlist</Text>

        <View style={{ width: 28 }} />
      </View>

      {/* JIKA KOSONG */}
      {wishlist.length === 0 ? (
        <View style={styles.emptyBox}>
          <MaterialIcons name="favorite-border" size={80} color="#555" />
          <Text style={styles.emptyText}>Wishlist kamu masih kosong</Text>
        </View>
      ) : (
        <ScrollView style={{ padding: 16 }}>
          {wishlist.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>
                  Rp {item.price.toLocaleString("id-ID")}
                </Text>
              </View>

              {/* TOMBOL HAPUS */}
              <TouchableOpacity
                onPress={() => removeWishlist(item.id)}
                style={styles.deleteBtn}
              >
                <MaterialIcons name="delete" size={24} color="white" />
              </TouchableOpacity>
            </View>
          ))}

          <View style={{ height: 50 }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#101622" },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingTop: 40,
    justifyContent: "space-between",
  },

  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  emptyBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    color: "#ccc",
    fontSize: 16,
    marginTop: 10,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    alignItems: "center",
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: "#ddd",
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  price: {
    color: "green",
    marginTop: 4,
  },

  deleteBtn: {
    backgroundColor: "red",
    padding: 8,
    borderRadius: 8,
  },
});
