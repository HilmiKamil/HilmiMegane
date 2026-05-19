import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync ke localStorage setiap cart berubah
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Tambah item — jika sudah ada, tambah quantity
  const addToCart = (book, quantity = 1) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === book.id);
      if (exists) {
        return prev.map((item) =>
          item.id === book.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + quantity, book.stock),
              }
            : item
        );
      }
      return [
        ...prev,
        {
          id: book.id,
          title: book.title,
          price: book.price,
          cover_photo: book.cover_photo,
          stock: book.stock,
          quantity,
        },
      ];
    });
  };

  // Update quantity item tertentu
  const updateQuantity = (bookId, quantity) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.id === bookId ? { ...item, quantity } : item
      )
    );
  };

  // Hapus satu item
  const removeFromCart = (bookId) => {
    setCart((prev) => prev.filter((item) => item.id !== bookId));
  };

  // Hapus item setelah berhasil beli
  const removeAfterBuy = (bookId) => {
    setCart((prev) => prev.filter((item) => item.id !== bookId));
  };

  // Kosongkan semua
  const clearCart = () => setCart([]);

  // Total item (untuk badge navbar)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Cek apakah buku sudah di keranjang
  const isInCart = (bookId) => cart.some((item) => item.id === bookId);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        removeAfterBuy,
        clearCart,
        totalItems,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart harus dipakai di dalam CartProvider");
  return context;
}
