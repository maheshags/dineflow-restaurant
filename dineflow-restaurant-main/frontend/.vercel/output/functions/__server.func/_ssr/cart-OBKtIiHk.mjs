import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { n as LoaderCircle, O as ArrowLeft, a0 as Trash2, p as CircleAlert, S as ShoppingBag, _ as Minus, G as Plus, a1 as Tag } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function UserCart() {
  const navigate = useNavigate();
  const [cartData, setCartData] = reactExports.useState(null);
  const [pageLoading, setPageLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  const [loadingIds, setLoadingIds] = reactExports.useState({});
  const fetchCart = async () => {
    setError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate({
          to: "/user/login"
        });
        return;
      }
      const res = await fetch(`${API_BASE_URL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch cart");
      setCartData({
        items: data.data?.items || [],
        totalAmount: data.data?.totalAmount || 0
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setPageLoading(false);
    }
  };
  reactExports.useEffect(() => {
    fetchCart();
  }, []);
  const updateQuantity = async (foodId, quantity) => {
    setLoadingIds((prev) => ({
      ...prev,
      [foodId]: true
    }));
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/cart/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          foodId,
          quantity
        })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to update total");
      }
      await fetchCart();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error updating quantity");
    } finally {
      setLoadingIds((prev) => ({
        ...prev,
        [foodId]: false
      }));
    }
  };
  const handleRemoveItem = async (foodId) => {
    setLoadingIds((prev) => ({
      ...prev,
      [foodId]: true
    }));
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/cart/remove/${foodId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to remove item");
      }
      toast.success("Item removed from cart");
      await fetchCart();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error removing item");
    } finally {
      setLoadingIds((prev) => ({
        ...prev,
        [foodId]: false
      }));
    }
  };
  const handleClearCart = async () => {
    setLoadingIds((prev) => ({
      ...prev,
      "clear": true
    }));
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/cart/clear`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to clear cart");
      }
      toast.success("Cart cleared");
      await fetchCart();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error clearing cart");
    } finally {
      setLoadingIds((prev) => ({
        ...prev,
        "clear": false
      }));
    }
  };
  const items = cartData?.items || [];
  const subtotal = cartData?.totalAmount || 0;
  const totalItems = items.reduce((acc, curr) => acc + curr.quantity, 0);
  const deliveryFee = subtotal > 0 ? 29 : 0;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;
  if (pageLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-primary animate-spin" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-30 bg-[oklch(0.18_0.012_260)]/95 backdrop-blur-xl border-b border-[oklch(0.26_0.012_260)] px-5 pt-6 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user", className: "w-9 h-9 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg", children: "My Cart" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-[oklch(0.6_0.01_260)]", children: [
            totalItems,
            " items"
          ] })
        ] })
      ] }),
      items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleClearCart, disabled: loadingIds["clear"], className: "bg-destructive/10 text-destructive text-xs font-semibold px-3 py-1.5 flex items-center gap-1.5 rounded-lg hover:bg-destructive/20 disabled:opacity-50 transition-colors", children: [
        loadingIds["clear"] ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3 h-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" }),
        "Clear"
      ] })
    ] }) }),
    error ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-9 h-9 text-destructive" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg mt-5 text-destructive", children: "Error loading cart" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)] mt-1", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchCart, className: "inline-block mt-6 px-6 py-3 rounded-full bg-[oklch(0.24_0.012_260)] text-sm font-semibold", children: "Retry" })
    ] }) : items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-9 h-9 text-[oklch(0.5_0.01_260)]" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg mt-5", children: "Your cart is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)] mt-1", children: "Browse our delicious menu and add some food" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/menu", search: {}, className: "inline-block mt-6 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold", children: "Browse Menu" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pt-4 space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: items.map((line) => {
        const food = line.food || {};
        const foodId = food._id || food.id;
        const isLoading = loadingIds[foodId];
        const itemSubtotal = food.price * line.quantity;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, initial: {
          opacity: 0,
          y: 10
        }, animate: {
          opacity: 1,
          y: 0
        }, exit: {
          opacity: 0,
          x: -50
        }, className: "flex gap-3 bg-[oklch(0.22_0.012_260)] rounded-2xl p-3 border border-[oklch(0.26_0.012_260)] relative", children: [
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[oklch(0.18_0.012_260)]/60 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 text-primary animate-spin" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: food.image || "https://via.placeholder.com/80", alt: food.name, className: "w-20 h-20 rounded-xl object-cover" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm truncate", children: food.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[oklch(0.6_0.01_260)] mt-0.5", children: food.category?.name || typeof food.category === "string" ? food.category : "Food" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-sm text-primary inline-block", children: [
                "₹",
                food.price
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-[oklch(0.6_0.01_260)] ml-1.5 hidden lg:inline", children: [
                "x ",
                line.quantity
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] font-semibold text-[oklch(0.85_0.01_260)] mt-0.5", children: [
                "Subtotal: ₹",
                itemSubtotal
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleRemoveItem(foodId), className: "text-[oklch(0.5_0.01_260)] hover:text-destructive transition-colors pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-primary/15 rounded-lg p-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateQuantity(foodId, line.quantity - 1), className: "w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary w-5 text-center", children: line.quantity }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateQuantity(foodId, line.quantity + 1), className: "w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }) })
            ] })
          ] })
        ] }, foodId);
      }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "w-full flex items-center gap-3 bg-[oklch(0.22_0.012_260)] border border-dashed border-primary/40 rounded-2xl px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium flex-1 text-left", children: "Apply Coupon" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-semibold", children: "SPICE40" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 mt-4 mb-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[oklch(0.22_0.012_260)] rounded-2xl p-4 border border-[oklch(0.26_0.012_260)] space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm mb-2", children: "Bill Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Item Total", value: `₹${subtotal}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Delivery Fee", value: `₹${deliveryFee}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Taxes & Charges", value: `₹${taxes}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[oklch(0.28_0.012_260)] pt-2 mt-2 flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold", children: "Grand Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary text-lg", children: [
            "₹",
            total
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 z-30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => navigate({
        to: "/user/checkout"
      }), disabled: totalItems === 0, className: "w-full h-13 py-4 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-sm flex items-center justify-between px-5 shadow-lg shadow-primary/30 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "₹",
          total,
          " • Proceed"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-white/20 rounded-lg px-3 py-1 text-xs", children: "Checkout →" })
      ] }) })
    ] })
  ] });
}
function Row({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(0.7_0.01_260)]", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: value })
  ] });
}
export {
  UserCart as component
};
