import React, { createContext, useState } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  // ADD / REMOVE (toggle) → sesuai kode kamu versi App.js
  const addToWishlist = (item) => {
    const exists = wishlist.some((p) => p.id === item.id);

    if (exists) {
      // Hapus jika sudah ada
      setWishlist(wishlist.filter((p) => p.id !== item.id));
    } else {
      // Tambahkan jika belum ada
      setWishlist([...wishlist, item]);
    }
  };

  // Hapus manual → sesuai versi kedua kamu
  const removeWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        setWishlist,
        addToWishlist,
        removeWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
