import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
const CartContext = reactExports.createContext(null);
function CartProvider({ children }) {
  const [lines, setLines] = reactExports.useState([]);
  const addItem = reactExports.useCallback((item) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) => l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l);
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);
  const removeItem = reactExports.useCallback((id) => {
    setLines((prev) => prev.filter((l) => l.item.id !== id));
  }, []);
  const decrement = reactExports.useCallback((id) => {
    setLines((prev) => prev.flatMap((l) => {
      if (l.item.id !== id) return [l];
      if (l.quantity <= 1) return [];
      return [{ ...l, quantity: l.quantity - 1 }];
    }));
  }, []);
  const setQuantity = reactExports.useCallback((id, qty) => {
    setLines((prev) => prev.flatMap((l) => {
      if (l.item.id !== id) return [l];
      if (qty <= 0) return [];
      return [{ ...l, quantity: qty }];
    }));
  }, []);
  const clear = reactExports.useCallback(() => setLines([]), []);
  const { totalItems, subtotal } = reactExports.useMemo(() => ({
    totalItems: lines.reduce((s, l) => s + l.quantity, 0),
    subtotal: lines.reduce((s, l) => s + l.quantity * l.item.price, 0)
  }), [lines]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CartContext.Provider, { value: { lines, addItem, removeItem, decrement, setQuantity, clear, totalItems, subtotal }, children });
}
function useCart() {
  const ctx = reactExports.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
export {
  CartProvider as C,
  useCart as u
};
