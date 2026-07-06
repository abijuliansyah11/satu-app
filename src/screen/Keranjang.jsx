import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

import { CartContext } from "../context/Cart";

export default function Keranjang({ navigation }) {
  const { cart, setCart } = useContext(CartContext);

  const formatRupiah = (n) =>
    "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  // 🔧 FIX TAMBAHAN (tidak mengubah kode lain)
  const convertToNumber = (value) => {
    if (!value) return 0;
    return Number(String(value).replace(/[^0-9]/g, ""));
  };

  const getPriceInt = (item) => {
    return typeof item.price === "number"
      ? item.price
      : convertToNumber(item.price);
  };

  const tambahQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const kurangQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const hapusItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const hapusSemua = () => setCart([]);

  const subtotal = cart.reduce(
    (sum, item) => sum + getPriceInt(item) * item.qty,
    0
  );

  const ongkir = 20000;
  const total = subtotal + ongkir;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Keranjang</Text>
        <View style={{ width: 26 }} />
      </View>

      <View style={styles.topRow}>
        <Text style={styles.grayText}>{cart.length} Produk</Text>
        <TouchableOpacity onPress={hapusSemua}>
          <Text style={styles.primaryText}>Hapus Semua</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ marginTop: 10 }}>
        {cart.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            {/* ✅ FIX FINAL IMAGE (TIDAK ADA YANG DIUBAH SELAIN INI) */}
            <Image
              source={
                typeof item.image === "number"
                  ? item.image
                  : {
                      uri:
                        item.image ||
                        `https://via.placeholder.com/200x200.png?text=${item.name}`,
                    }
              }
              style={styles.itemImage}
            />

            <View style={{ flex: 1 }}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemTitle}>{item.name}</Text>

                <TouchableOpacity onPress={() => hapusItem(item.id)}>
                  <MaterialIcons name="delete" size={22} color="#ccc" />
                </TouchableOpacity>
              </View>

              <View style={styles.itemBottom}>
                <Text style={styles.itemPrice}>
                  {formatRupiah(getPriceInt(item))}
                </Text>

                <View style={styles.qtyBox}>
                  <TouchableOpacity
                    onPress={() => kurangQty(item.id)}
                    style={styles.qtyBtn}
                  >
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyNumber}>{item.qty}</Text>

                  <TouchableOpacity
                    onPress={() => tambahQty(item.id)}
                    style={styles.qtyBtn}
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Ringkasan Pesanan</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.grayText}>Subtotal</Text>
            <Text style={styles.whiteText}>{formatRupiah(subtotal)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.grayText}>Biaya Pengiriman</Text>
            <Text style={styles.whiteText}>{formatRupiah(ongkir)}</Text>
          </View>

          <View style={styles.line} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalPrice}>{formatRupiah(total)}</Text>
          </View>
        </View>
      </ScrollView>

      {cart.length > 0 && (
        <View
          style={{
            backgroundColor: "#1a2333",
            padding: 16,
            borderTopWidth: 1,
            borderColor: "#ffffff20",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
              Total
            </Text>
            <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
              {formatRupiah(total)}
            </Text>
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: "#135bec",
              paddingVertical: 14,
              borderRadius: 10,
              marginTop: 12,
              alignItems: "center",
            }}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
              Checkout
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#101622" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    height: 60,
    paddingHorizontal: 16,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#ffffff15",
  },
  headerTitle: { color: "white", fontSize: 20, fontWeight: "bold" },

  topRow: {
    marginTop: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  grayText: { color: "#aaa" },
  primaryText: { color: "#135bec", fontWeight: "bold" },

  itemRow: { flexDirection: "row", padding: 16, gap: 16 },
  itemImage: { width: 90, height: 90, borderRadius: 12 },

  itemHeader: { flexDirection: "row", justifyContent: "space-between" },
  itemTitle: { color: "white", fontWeight: "bold", fontSize: 16 },

  itemBottom: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemPrice: { color: "white", fontWeight: "bold", fontSize: 16 },

  qtyBox: { flexDirection: "row", gap: 10, alignItems: "center" },
  qtyBtn: {
    width: 30,
    height: 30,
    backgroundColor: "#1f2a3c",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: { color: "white", fontSize: 18 },
  qtyNumber: { color: "white", fontSize: 16 },

  summaryBox: {
    backgroundColor: "#1a2333",
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  summaryTitle: { color: "white", fontSize: 18, fontWeight: "bold" },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  whiteText: { color: "white" },
  totalText: { color: "white", fontSize: 16, fontWeight: "bold" },
  totalPrice: { color: "white", fontSize: 18, fontWeight: "bold" },

  line: { height: 1, backgroundColor: "#ffffff20", marginVertical: 10 },
});
