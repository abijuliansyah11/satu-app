import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { CartContext } from "../context/Cart";
import { WishlistContext } from "../context/Wishlist";
import { getProducts, getCategories, BASE_URL } from "../api";
import headerImg from "../../assets/images/header.jpg";

export default function HomeTwo() {
  const navigation = useNavigation();
  const { addToCart } = useContext(CartContext);
  const { addToWishlist, wishlist } = useContext(WishlistContext);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      if (prodRes.data) {
        setProducts(prodRes.data);
        // DEBUG SEMENTARA: lihat struktur asli 1 produk di console/terminal
        // Expo untuk memastikan nama field gambar & harga sudah benar.
        console.log("Contoh data produk dari API:", prodRes.data[0]);
      }
      if (catRes.categories) setCategories(catRes.categories);
    } catch (error) {
      console.log("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const isWishlisted = (id) => wishlist.some((item) => item.id === id);

  const formatRupiah = (n) => {
    const num = Number(n);
    if (n === undefined || n === null || isNaN(num)) return "Rp 0";
    return "Rp " + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const getImageUrl = (gambar) => {
    if (!gambar) return "https://via.placeholder.com/200";
    if (gambar.startsWith("http")) return gambar;
    return `${BASE_URL.replace("/api", "")}/storage/${gambar}`;
  };

  // Komponen gambar produk dengan fallback otomatis kalau URL gagal dimuat.
  // Ini juga mencatat ke console URL mana yang gagal, supaya mudah di-debug.
  const ProductImage = ({ uri, style, label }) => {
    const [failed, setFailed] = useState(false);
    const finalUri = failed || !uri ? "https://via.placeholder.com/200" : uri;

    return (
      <Image
        source={{ uri: finalUri }}
        style={style}
        onError={() => {
          console.warn(`Gagal load gambar untuk "${label}":`, uri);
          setFailed(true);
        }}
      />
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 200 }}
      >
        {/* TOP BAR */}
        <View style={styles.topBar}>
          <MaterialIcons name="menu" size={28} color="white" />
          <Text style={styles.topTitle}>Fashion Boy's Store</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Keranjang")}>
            <MaterialIcons name="shopping-cart" size={28} color="white" />
          </TouchableOpacity>
        </View>

        {/* HEADER */}
        <ImageBackground source={headerImg} style={styles.headerImage}>
          <View style={styles.headerTextBox}>
            <Text style={styles.headerText}>
              End of Season Sale{"\n"}Up to 50% Off
            </Text>
          </View>
        </ImageBackground>

        {/* KATEGORI */}
        <Text style={styles.sectionTitle}>Kategori</Text>
        {loading ? (
          <ActivityIndicator color="#fff" style={{ marginTop: 10 }} />
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ paddingHorizontal: 16 }}
          >
            {categories.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.categoryItem}
                onPress={() => navigation.navigate("Kategori", { category: item })}
              >
                <ProductImage
                  uri={getImageUrl(item.gambar)}
                  style={styles.categoryImage}
                  label={item.nama_kategori}
                />
                <Text style={styles.categoryName}>{item.nama_kategori}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* PRODUK */}
        <View style={styles.productWrapper}>
          <Text style={styles.sectionTitle}>Produk Terbaru</Text>

          {loading ? (
            <ActivityIndicator color="#fff" style={{ marginTop: 20 }} />
          ) : (
            <View style={styles.productContainer}>
              {products.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.card}
                  activeOpacity={0.9}
                  onPress={() =>
                    navigation.navigate("Produkdetail", { product: item })
                  }
                >
                  <ProductImage
                    uri={getImageUrl(item.gambar)}
                    style={styles.productImage}
                    label={item.nama_produk}
                  />

                  {/* WISHLIST ICON */}
                  <TouchableOpacity
                    style={styles.wishlistBtn}
                    activeOpacity={0.8}
                    onPress={() => addToWishlist(item)}
                  >
                    <MaterialIcons
                      name={isWishlisted(item.id) ? "favorite" : "favorite-border"}
                      size={22}
                      color={isWishlisted(item.id) ? "red" : "white"}
                    />
                  </TouchableOpacity>

                  <Text style={styles.productName}>{item.nama_produk}</Text>
                  <Text style={styles.productPrice}>
                    {formatRupiah(item.harga)}
                  </Text>

                  {/* BELI */}
                  <Pressable
                    style={styles.buyBtn}
                    onPress={() => {
                      addToCart({ ...item, qty: 1 });
                      navigation.navigate("Produkdetail", { product: item });
                    }}
                  >
                    <Text style={styles.buyText}>Beli</Text>
                  </Pressable>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={styles.bottomBar}>
        <View style={styles.tabItem}>
          <MaterialIcons name="home" size={26} color="#135bec" />
          <Text style={styles.activeText}>Home</Text>
        </View>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.navigate("Kategori")}
        >
          <MaterialIcons name="category" size={26} color="#aaa" />
          <Text style={styles.text}>Kategori</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.navigate("Wishlist")}
        >
          <MaterialIcons name="favorite-border" size={26} color="#aaa" />
          <Text style={styles.text}>Wishlist</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.navigate("Akunsaya")}
        >
          <MaterialIcons name="person-outline" size={26} color="#aaa" />
          <Text style={styles.text}>Profil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#101622" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    paddingTop: 40,
  },
  topTitle: { color: "white", fontSize: 18, fontWeight: "bold" },
  headerImage: { width: "100%", height: 260 },
  headerTextBox: { padding: 20 },
  headerText: { fontSize: 28, color: "white", fontWeight: "bold" },
  sectionTitle: {
    fontSize: 22,
    marginLeft: 16,
    marginTop: 20,
    fontWeight: "bold",
    color: "white",
  },
  categoryItem: { width: 90, marginRight: 12, alignItems: "center", marginTop: 10 },
  categoryImage: { width: 80, height: 80, borderRadius: 10, backgroundColor: "#1a2333" },
  categoryName: { marginTop: 6, color: "white", fontSize: 12, textAlign: "center" },
  productWrapper: { marginTop: 16, paddingHorizontal: 16 },
  productContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginTop: 16,
    alignItems: "center",
  },
  productImage: { width: 120, height: 120, borderRadius: 10, backgroundColor: "#eee" },
  wishlistBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6,
    borderRadius: 20,
  },
  productName: { fontSize: 13, fontWeight: "600", marginTop: 8, textAlign: "center" },
  productPrice: { color: "green", marginTop: 4 },
  buyBtn: {
    marginTop: 10,
    backgroundColor: "#135bec",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buyText: { color: "white", fontWeight: "bold" },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: "#0d1320",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#222",
  },
  tabItem: { alignItems: "center" },
  text: { color: "#aaa", fontSize: 12, marginTop: 2 },
  activeText: { color: "#135bec", fontSize: 12, marginTop: 2 },
});