import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { R as Route$h, A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { O as ArrowLeft, r as Search, n as LoaderCircle, p as CircleAlert, f as Star, _ as Minus, G as Plus } from "../_libs/lucide-react.mjs";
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
function UserMenu() {
  const {
    category: initialCategory
  } = Route$h.useSearch();
  const navigate = useNavigate();
  const [query, setQuery] = reactExports.useState("");
  const [activeCat, setActiveCat] = reactExports.useState(initialCategory ?? "all");
  const [foods, setFoods] = reactExports.useState([]);
  const [loadingFoods, setLoadingFoods] = reactExports.useState(true);
  const [errorFoods, setErrorFoods] = reactExports.useState("");
  reactExports.useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/foods`);
        const data = await res.json();
        if (!res.ok) throw new Error("Failed to load foods");
        const mapped = (data.data || []).map((f) => ({
          id: f._id,
          name: f.name,
          description: f.description || "",
          price: f.price,
          image: f.image || "https://via.placeholder.com/150",
          category: typeof f.category === "object" ? f.category?.name : f.category,
          categoryId: typeof f.category === "object" ? f.category?._id : f.category,
          rating: f.averageRating || 0,
          totalOrders: f.totalRatings || 0,
          bestseller: f.averageRating >= 4,
          stock: f.stock || 0
        }));
        setFoods(mapped);
      } catch (err) {
        setErrorFoods("Failed to load matching food items");
      } finally {
        setLoadingFoods(false);
      }
    };
    fetchFoods();
  }, []);
  const categories = reactExports.useMemo(() => {
    return Array.from(new Set(foods.map((f) => f.category).filter(Boolean))).map((catName, idx) => {
      const match = foods.find((f) => f.category === catName);
      return {
        id: match?.categoryId || `cat-${idx}`,
        name: String(catName),
        image: ["🍲", "🥘", "🍜", "🥗", "🍨", "🍕"][idx % 6] || "🍲",
        active: true
      };
    });
  }, [foods]);
  const [cartItems, setCartItems] = reactExports.useState([]);
  const [loadingIds, setLoadingIds] = reactExports.useState({});
  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await fetch(`${API_BASE_URL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        setCartItems(data.data?.items || []);
      }
    } catch (e) {
      console.error("Failed to fetch cart", e);
    }
  };
  reactExports.useEffect(() => {
    fetchCart();
  }, []);
  const filtered = reactExports.useMemo(() => {
    return foods.filter((f) => {
      if (activeCat !== "all" && f.categoryId !== activeCat) return false;
      if (query && !f.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [foods, query, activeCat]);
  const qtyOf = (id) => {
    const item = cartItems.find((i) => i.food?._id === id || i.food?.id === id || i.food === id);
    return item?.quantity || 0;
  };
  const handleAdd = async (foodId) => {
    setLoadingIds((prev) => ({
      ...prev,
      [foodId]: true
    }));
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate({
          to: "/user/login"
        });
        return;
      }
      const res = await fetch(`${API_BASE_URL}/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          foodId,
          quantity: 1
        })
      });
      if (!res.ok) {
        const data = await res.json();
        toast.error(data.message || "Failed to add item");
        return;
      }
      toast.success("Added to cart");
      await fetchCart();
    } finally {
      setLoadingIds((prev) => ({
        ...prev,
        [foodId]: false
      }));
    }
  };
  const handleDecrement = async (foodId) => {
    const currentQty = qtyOf(foodId);
    if (currentQty <= 0) return;
    setLoadingIds((prev) => ({
      ...prev,
      [foodId]: true
    }));
    try {
      const token = localStorage.getItem("token");
      await fetch(`${API_BASE_URL}/cart/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          foodId,
          quantity: currentQty - 1
        })
      });
      await fetchCart();
    } finally {
      setLoadingIds((prev) => ({
        ...prev,
        [foodId]: false
      }));
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-30 bg-[oklch(0.18_0.012_260)]/95 backdrop-blur-xl border-b border-[oklch(0.26_0.012_260)] px-5 pt-6 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user", className: "w-9 h-9 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg flex-1", children: "Our Menu" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2 bg-[oklch(0.24_0.012_260)] rounded-2xl px-4 h-11", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 text-[oklch(0.6_0.01_260)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Search dishes…", className: "flex-1 bg-transparent outline-none text-sm placeholder:text-[oklch(0.55_0.01_260)]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin -mx-5 px-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CatChip, { label: "All", active: activeCat === "all", onClick: () => setActiveCat("all") }),
        categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(CatChip, { label: `${c.image} ${c.name}`, active: activeCat === c.id, onClick: () => setActiveCat(c.id) }, c.id))
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-4 space-y-3 pb-24", children: [
      loadingFoods && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-6 h-6 text-primary animate-spin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)] mt-3", children: "Loading menu..." })
      ] }),
      errorFoods && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-8 h-8 text-destructive mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)]", children: errorFoods })
      ] }),
      !loadingFoods && !errorFoods && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[oklch(0.6_0.01_260)]", children: [
        filtered.length,
        " dishes available"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: filtered.map((food) => {
        const qty = qtyOf(food.id);
        const isLoading = loadingIds[food.id];
        const outOfStock = food.stock <= 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, initial: {
          opacity: 0,
          y: 10
        }, animate: {
          opacity: 1,
          y: 0
        }, exit: {
          opacity: 0
        }, className: "flex gap-3 bg-[oklch(0.22_0.012_260)] rounded-2xl p-3 border border-[oklch(0.26_0.012_260)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-24 h-24 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: food.image, alt: food.name, className: `w-full h-full rounded-xl object-cover ${outOfStock ? "grayscale opacity-70" : ""}` }),
            food.bestseller && !outOfStock && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -left-1 bg-primary text-primary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded-md", children: "BEST" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm", children: food.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.6_0.01_260)] truncate", children: food.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-[oklch(0.6_0.01_260)] truncate", children: [
                "• Stock: ",
                food.stock
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[oklch(0.6_0.01_260)] mt-0.5 line-clamp-1", children: food.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[11px] text-warning", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-current" }),
                " ",
                food.rating > 0 ? food.rating.toFixed(1) : "New"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-[oklch(0.55_0.01_260)]", children: [
                "• ",
                food.totalOrders,
                "+ orders"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-sm text-primary", children: [
              "₹",
              food.price
            ] }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-16 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 text-primary animate-spin" }) }) : outOfStock && qty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-destructive bg-destructive/10 px-2 py-1 rounded", children: "Out of stock" }) : qty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleAdd(food.id), className: "px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors", children: "ADD" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-primary/15 rounded-lg p-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleDecrement(food.id), className: "w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary w-4 text-center", children: qty }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleAdd(food.id), disabled: outOfStock, className: "w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-primary disabled:opacity-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }) })
            ] })
          ] })
        ] }, food.id);
      }) }),
      !loadingFoods && !errorFoods && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-3", children: "🔍" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)]", children: "No dishes found" })
      ] })
    ] }),
    cartItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/user/cart", className: "flex items-center justify-between w-full bg-primary text-primary-foreground px-5 py-4 rounded-2xl shadow-lg shadow-primary/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold bg-white/20 rounded-lg px-2.5 py-1 text-sm", children: [
        cartItems.reduce((acc, curr) => acc + curr.quantity, 0),
        " Items"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold flex items-center gap-2 text-sm", children: [
        "View Cart ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 rotate-180" })
      ] })
    ] }) })
  ] });
}
function CatChip({
  label,
  active,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick, className: `flex-shrink-0 px-4 h-9 rounded-full text-xs font-semibold transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-[oklch(0.24_0.012_260)] text-[oklch(0.85_0.01_260)] border border-[oklch(0.28_0.012_260)]"}`, children: label });
}
export {
  UserMenu as component
};
