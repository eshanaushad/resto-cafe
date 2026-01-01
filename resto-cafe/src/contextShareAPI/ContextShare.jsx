import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({});

  const addItem = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const removeItem = (id) => {
    setCart(prev => {
      if (!prev[id]) return prev;
      const updated = { ...prev };
      updated[id] === 1 ? delete updated[id] : updated[id]--;
      return updated;
    });
  };

  const totalCount = Object.values(cart).reduce(
    (sum, qty) => sum + qty, 0
  );

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, totalCount }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
