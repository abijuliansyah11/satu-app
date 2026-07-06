import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "../screen/Login";
import HomeTwo from "../screen/HomeTwo";
import Kategori from "../screen/Kategori";
import Produkdetail from "../screen/Produkdetail";
import Keranjang from "../screen/Keranjang";
import Checkout from "../screen/Checkout";
import Ubahalamat from "../screen/Ubahalamat";
import Metodepembayaran from "../screen/Metodepembayaran";
import Pembayaranberhasil from "../screen/Pembayaranberhasil";
import Wishlist from "../screen/Wishlist";
import Akunsaya from "../screen/Akunsaya";

// Screen baru:
import DataAkun from "../screen/DataAkun";
import PesananSaya from "../screen/PesananSaya";
import Pengaturan from "../screen/Pengaturan";
import Bantuan from "../screen/Bantuan";

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="HomeTwo" component={HomeTwo} />
      <Stack.Screen name="Kategori" component={Kategori} />
      <Stack.Screen name="Produkdetail" component={Produkdetail} />
      <Stack.Screen name="Keranjang" component={Keranjang} />
      <Stack.Screen name="Checkout" component={Checkout} />
      <Stack.Screen name="Ubahalamat" component={Ubahalamat} />
      <Stack.Screen name="Metodepembayaran" component={Metodepembayaran} />
      <Stack.Screen name="Pembayaranberhasil" component={Pembayaranberhasil} />
      <Stack.Screen name="Wishlist" component={Wishlist} />
      <Stack.Screen name="Akunsaya" component={Akunsaya} />

      {/* Screen tambahan */}
      <Stack.Screen name="DataAkun" component={DataAkun} />
      <Stack.Screen name="PesananSaya" component={PesananSaya} />
      <Stack.Screen name="Pengaturan" component={Pengaturan} />
      <Stack.Screen name="Bantuan" component={Bantuan} />

    </Stack.Navigator>
  );
}
