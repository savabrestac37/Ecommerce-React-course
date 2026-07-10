/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext } from "react";

const CartContext = createContext(null);

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]); // {id: 2, quantity: 7}

  function addToCart(productId) {
    const normalizedProductId =
      typeof productId === "object" ? productId.id : productId;
    const existing = cartItems.find((item) => item.id === normalizedProductId);

    if (existing) {
      const updatedCartItems = cartItems.map((items) =>
        items.id === normalizedProductId
          ? { ...items, quantity: items.quantity + 1 }
          : items,
      );

      setCartItems(updatedCartItems);
      return;
    }

    setCartItems([...cartItems, { id: normalizedProductId, quantity: 1 }]);
  }

  function increaseQuantity(productId) {
    setCartItems(
      cartItems.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decreaseQuantity(productId) {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCartItems([]);
  }

  return (
    <CartContext.Provider
      value={{
        addToCart,
        cartItems,
        clearCart,
        decreaseQuantity,
        increaseQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  return context;
}
