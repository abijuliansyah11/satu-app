import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Dimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { CartContext } from "../context/Cart";
import { WishlistContext } from "../context/Wishlist";

const { width } = Dimensions.get("window");

// Helper: format harga dengan aman, tidak akan pernah crash walau
// nilainya undefined, null, string, atau NaN.
function formatPrice(value) {
  const num = Number(value);
  if (value === undefined || value === null || isNaN(num)) {
    return "0";
  }
  return num.toLocaleString("id-ID");
}

export default function Produkdetail({ navigation, route }) {
  const { addToCart } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);

  const [selectedColor, setSelectedColor] = useState("hitam");
  const [selectedSize, setSelectedSize] = useState("S");
  const [liked, setLiked] = useState(false);

  const rawProduct = route?.params?.product || {
    id: 999,
    name: "Modern Fit Shirt",
    price: 799000,
    image1: "https://via.placeholder.com/400",
    image2: "https://via.placeholder.com/400",
    image3: "https://via.placeholder.com/400",
  };

  // Normalisasi produk: pastikan field-field yang dipakai di seluruh
  // komponen ini selalu punya nilai yang valid, apa pun bentuk data
  // yang dikirim dari halaman sebelumnya (list produk, wishlist, dll).
  const product = {
    ...rawProduct,
    name: rawProduct.name || "Produk Tanpa Nama",
    price: rawProduct.price ?? 0,
  };

  useEffect(() => {
    const pid = product.id;
    setLiked(wishlist.some((it) => it.id === pid));
  }, [wishlist]);

  const toggleWishlist = () => {
    if (liked) {
      removeFromWishlist(product.id);
      setLiked(false);
    } else {
      addToWishlist({ ...product, selectedColor, selectedSize });
      setLiked(true);
    }
  };

  // ===== FIX INTI: NORMALISASI IMAGE =====
  let images = product.image
    ? [product.image] // dari HomeTwo (require lokal)
    : [product.image1, product.image2, product.image3].filter(Boolean);

  if (images.length === 0) {
    images = ["https://via.placeholder.com/400"];
  }

  return (
    <View style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios" size={26} color="#000" />
        </Pressable>

        <Text style={styles.title}>{product.name}</Text>

        <Pressable onPress={toggleWishlist}>
          <MaterialIcons
            name={liked ? "favorite" : "favorite-outline"}
            size={28}
            color={liked ? "red" : "#000"}
          />
        </Pressable>
      </View>

      {/* IMAGE CAROUSEL (FIX TOTAL) */}
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
        {images.map((img, i) => (
          <Image
            key={i}
            style={styles.productImage}
            source={typeof img === "number" ? img : { uri: img }}
          />
        ))}
      </ScrollView>

      {/* CONTENT */}
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.brand}>Everlane</Text>
            <Text style={styles.productName}>{product.name}</Text>
          </View>

          <Text style={styles.price}>
            Rp {formatPrice(product.price)}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Warna: {selectedColor}</Text>

        <View style={styles.colorRow}>
          {["hitam", "abu", "biru", "cream"].map((c) => (
            <Pressable key={c} onPress={() => setSelectedColor(c)}>
              <View
                style={[
                  styles.colorCircle,
                  { backgroundColor: c === "hitam" ? "#000" : c === "abu" ? "#666" : c === "biru" ? "#3B5998" : "#F5F5DC" },
                  selectedColor === c && styles.colorSelected,
                ]}
              >
                {selectedColor === c && (
                  <MaterialIcons name="check" size={18} color="#fff" />
                )}
              </View>
            </Pressable>
          ))}
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Ukuran</Text>
          <Text style={styles.sizeGuide}>Panduan Ukuran</Text>
        </View>

        <View style={styles.sizeGrid}>
          {["S", "M", "L"].map((s) => (
            <Pressable key={s} onPress={() => setSelectedSize(s)}>
              <View
                style={selectedSize === s ? styles.sizeSelected : styles.sizeBox}
              >
                <Text
                  style={
                    selectedSize === s
                      ? styles.sizeSelectedText
                      : styles.sizeText
                  }
                >
                  {s}
                </Text>
              </View>
            </Pressable>
          ))}

          <View style={styles.sizeDisabled}>
            <Text style={styles.sizeDisabledText}>XL</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
        <Text style={styles.description}>
          Kemeja modern fit ini dirancang untuk kenyamanan sepanjang hari dengan gaya minimalis.
        </Text>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Pressable
          style={styles.addCart}
          onPress={() => {
            addToCart({ ...product, selectedColor, selectedSize });
            navigation.navigate("Keranjang");
          }}
        >
          <Text style={styles.addCartText}>Tambah Keranjang</Text>
        </Pressable>

        <Pressable
          style={styles.buyNow}
          onPress={() =>
            navigation.navigate("Checkout", {
              product: { ...product, selectedColor, selectedSize },
            })
          }
        >
          <Text style={styles.buyNowText}>Beli Sekarang</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ===== STYLE TETAP ===== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9F9F9" },
  topBar: {
    flexDirection: "row",
    padding: 15,
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { fontSize: 18, fontWeight: "bold" },
  productImage: { width, height: 460, resizeMode: "cover" },
  content: { padding: 16 },
  brand: { fontSize: 14, color: "#777" },
  productName: { fontSize: 22, fontWeight: "bold" },
  price: { fontSize: 22, fontWeight: "bold" },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },
  sectionTitle: { marginTop: 20, fontWeight: "bold", fontSize: 16 },
  colorRow: { flexDirection: "row", gap: 15, marginTop: 10 },
  colorCircle: { width: 38, height: 38, borderRadius: 50 },
  colorSelected: { borderWidth: 2, borderColor: "#135bec" },
  sizeGuide: { color: "#135bec", fontWeight: "600" },
  sizeGrid: { flexDirection: "row", marginTop: 10, gap: 10 },
  sizeBox: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 12,
    borderRadius: 10,
    width: 60,
    alignItems: "center",
  },
  sizeSelected: {
    backgroundColor: "#000",
    borderRadius: 10,
    width: 60,
    padding: 12,
    alignItems: "center",
  },
  sizeSelectedText: { color: "#fff", fontWeight: "bold" },
  sizeDisabled: {
    borderWidth: 1,
    borderColor: "#DDD",
    backgroundColor: "#F0F0F0",
    borderRadius: 10,
    width: 60,
    padding: 12,
    alignItems: "center",
  },
  sizeDisabledText: { color: "#AAA", fontWeight: "bold" },
  description: { marginTop: 8, lineHeight: 20, color: "#555" },
  footer: {
    flexDirection: "row",
    gap: 10,
    padding: 15,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  addCart: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#000",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  addCartText: { fontWeight: "bold" },
  buyNow: {
    flex: 1,
    backgroundColor: "#000",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buyNowText: { color: "#fff", fontWeight: "bold" },
});