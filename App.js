import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootStack from "./src/routes/stack";

// Provider kamu tetap utuh (tidak diubah)
import { CartProvider } from "./src/context/Cart";
import { WishlistProvider } from "./src/context/Wishlist";

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <NavigationContainer>
          <RootStack />
        </NavigationContainer>
      </WishlistProvider>
    </CartProvider>
  );
}
