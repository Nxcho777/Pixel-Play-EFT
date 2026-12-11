import { createContext, useContext, useEffect, useState } from 'react';
import {
  addItem,
  removeItem,
  updateQuantity,
  getTotal,
  getCount,
} from '../utils/cart';

const STORAGE_KEY = 'tienda_cart';
const CartContext = createContext(null);

function loadInitialItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  // Estado global del carrito, compartido con todos los componentes por Context.
  const [items, setItems] = useState(loadInitialItems);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [items]);

  const value = {
    items,
    total: getTotal(items),
    count: getCount(items),
    addToCart: (product) => setItems((prev) => addItem(prev, product)),
    removeFromCart: (id) => setItems((prev) => removeItem(prev, id)),
    setQuantity: (id, q) => setItems((prev) => updateQuantity(prev, id, q)),
    clearCart: () => setItems([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
  return ctx;
}
