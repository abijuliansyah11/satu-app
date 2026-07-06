// src/screen/Checkout.jsx

import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { CartContext } from "../context/Cart";

export default function Checkout() {
  const navigation = useNavigation();

  const { cart } = useContext(CartContext);
  const cartCtx = useContext(CartContext);

  const subtotal = Array.isArray(cart)
    ? cart.reduce(
        (sum, item) => sum + (item.price || 0) * (item.qty || 1),
        0
      )
    : 0;

  const ongkir = 20000;
  const total = subtotal + ongkir;

  const addresses = [
    {
      name: "Abi juliansyah",
      address:
        "Jl. Jenderal Sudirman No. 123, Apartemen Modern, Lantai 10, Unit A, Jakarta Pusat, DKI Jakarta, 10220",
      phone: "+62 812 3456 7890",
    },
    {
      name: "Abi Juliansyah",
      address:
        "Jl. Merdeka No. 45, Kebayoran Baru, Jakarta Selatan, DKI Jakarta, 12120",
      phone: "+62 813 9876 5432",
    },
  ];

  const [addressIndex, setAddressIndex] = useState(0);

  const paymentOptions = ["Kartu Kredit", "DANA", "OVO", "BNI", "BRI"];
  const [selectedPayment, setSelectedPayment] = useState(paymentOptions[0]);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const handleChangeAddress = () => {
    setAddressIndex((s) => (s + 1) % addresses.length);
  };

  const handleOpenUbahAlamat = () => {
    try {
      navigation.navigate("Ubahalamat");
    } catch (e) {
      handleChangeAddress();
    }
  };

  const handleOpenPaymentOptions = () => {
    setShowPaymentOptions((s) => !s);
  };

  const handleSelectPayment = (opt) => {
    setSelectedPayment(opt);
    setShowPaymentOptions(false);
  };

  const clearCartIfPossible = () => {
    if (cartCtx && typeof cartCtx.setCart === "function") {
      cartCtx.setCart([]);
    }
  };

  const handlePayNow = () => {
    clearCartIfPossible();

    Alert.alert(
      "Pembayaran Berhasil",
      `Terima kasih. Pembayaran melalui ${selectedPayment} berhasil.\nTotal: Rp ${total.toLocaleString()}`,
      [
        {
          text: "OK",
          onPress: () => {
            try {
              navigation.navigate("HomeTwo");
            } catch (e) {}
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={26} color="#fff" />
        </Pressable>

        <Text style={styles.pageTitle}>Checkout</Text>
        <View style={{ width: 35 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Alamat Pengiriman</Text>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <MaterialIcons name="location-on" size={24} color="#135bec" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.textBold}>
              {addresses[addressIndex].name}
            </Text>
            <Text style={styles.textMuted}>
              {addresses[addressIndex].address}
            </Text>
            <Text style={styles.textMuted}>
              {addresses[addressIndex].phone}
            </Text>
          </View>

          <Pressable onPress={handleOpenUbahAlamat}>
            <Text style={styles.linkText}>Ubah</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <MaterialIcons
              name="account-balance-wallet"
              size={24}
              color="#135bec"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.textBold}>{selectedPayment}</Text>
            <Text style={styles.textMuted}>
              {selectedPayment === "Kartu Kredit"
                ? "•••• 1234"
                : `Bayar via ${selectedPayment}`}
            </Text>
          </View>

          <Pressable onPress={handleOpenPaymentOptions}>
            <Text style={styles.linkText}>Ubah</Text>
          </Pressable>
        </View>

        {showPaymentOptions && (
          <View style={[styles.cardColumn, { marginTop: -8 }]}>
            {paymentOptions.map((opt) => (
              <Pressable
                key={opt}
                onPress={() => handleSelectPayment(opt)}
                style={{
                  paddingVertical: 12,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 16 }}>{opt}</Text>
                {selectedPayment === opt && (
                  <MaterialIcons name="check" size={20} color="#135bec" />
                )}
              </Pressable>
            ))}
          </View>
        )}

        <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>

        <View style={styles.cardColumn}>
          {Array.isArray(cart) && cart.length > 0 ? (
            cart.map((item, index) => (
              <View key={index}>
                <View style={styles.itemRow}>
                  {/* ===== FIX ERROR IMAGE (FINAL) ===== */}
                  <Image
                    style={styles.itemImage}
                    source={
                      typeof item.image === "number"
                        ? item.image
                        : { uri: item.image }
                    }
                  />
                  {/* ================================ */}

                  <View style={{ flex: 1 }}>
                    <Text style={styles.textBold}>{item.name}</Text>
                    <Text style={styles.textMuted}>
                      Ukuran: {item.size || "-"}, Warna:{" "}
                      {item.color || "-"}
                    </Text>
                  </View>

                  <Text style={styles.priceText}>
                    Rp {(item.price || 0).toLocaleString()}
                  </Text>
                </View>

                {index !== cart.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            ))
          ) : (
            <Text style={{ color: "#666" }}>Keranjang kosong.</Text>
          )}
        </View>

        <Text style={styles.sectionTitle}>Rincian Pembayaran</Text>

        <View style={styles.cardColumn}>
          <View style={styles.payRow}>
            <Text style={styles.textMuted}>Subtotal</Text>
            <Text style={styles.textBold}>
              Rp {subtotal.toLocaleString()}
            </Text>
          </View>

          <View style={styles.payRow}>
            <Text style={styles.textMuted}>Ongkos Kirim</Text>
            <Text style={styles.textBold}>
              Rp {ongkir.toLocaleString()}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.payRow}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalPrice}>
              Rp {total.toLocaleString()}
            </Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.payButton} onPress={handlePayNow}>
          <Text style={styles.payText}>Bayar Sekarang</Text>
        </Pressable>

        <View style={styles.safeRow}>
          <MaterialIcons name="lock" size={16} color="#aaa" />
          <Text style={styles.safeText}>Transaksi Aman & Terenkripsi</Text>
        </View>
      </View>
    </View>
  );
}

/* ===== STYLES TIDAK DIUBAH ===== */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#135bec",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  backBtn: { width: 35 },
  pageTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  content: { padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: "center",
  },
  cardColumn: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e8efff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  itemRow: { flexDirection: "row", alignItems: "center" },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  textBold: { fontSize: 16, fontWeight: "bold" },
  textMuted: { fontSize: 14, color: "#666" },
  priceText: { fontSize: 16, fontWeight: "bold" },
  divider: { height: 1, backgroundColor: "#ddd", marginVertical: 12 },
  payRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  totalText: { fontSize: 18, fontWeight: "bold" },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#135bec",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  payButton: {
    backgroundColor: "#135bec",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  payText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  safeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  safeText: { fontSize: 12, color: "#888", marginLeft: 6 },
  linkText: {
    fontSize: 14,
    color: "#135bec",
    fontWeight: "bold",
  },
});
