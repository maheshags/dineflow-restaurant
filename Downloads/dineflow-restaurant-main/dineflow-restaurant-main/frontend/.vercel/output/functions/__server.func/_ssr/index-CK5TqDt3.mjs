import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useCart } from "./use-cart-o_Tay7KD.mjs";
import { u as useUserAuth } from "./use-user-auth-D_pd2rsW.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import "../_libs/sonner.mjs";
import { n as LoaderCircle, p as CircleAlert, M as MapPin, q as Bell, r as Search, F as Flame, f as Star, s as Clock } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
function UserHome() {
  const [foods, setFoods] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  const {
    addItem
  } = useCart();
  const {
    isAuthed,
    phone,
    name
  } = useUserAuth();
  const displayName = name || "User";
  const showSignupLink = !isAuthed;
  const [locationName, setLocationName] = reactExports.useState("Fetching location...");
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
          rating: f.averageRating || 4,
          // fallback
          totalOrders: f.totalRatings || Math.floor(Math.random() * 100),
          // fallback if backend has no orders
          bestseller: f.averageRating >= 4
        }));
        setFoods(mapped);
      } catch (err) {
        setError("Failed to load foods");
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const {
            latitude,
            longitude
          } = position.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          if (data && data.address) {
            const addr = data.address;
            const area = addr.suburb || addr.neighbourhood || addr.city_district || "";
            const city = addr.city || addr.town || addr.state || "";
            const formatted = area && city ? `${area}, ${city}` : city || area || "Current Location";
            setLocationName(formatted);
          } else {
            setLocationName("Current Location");
          }
        } catch (err) {
          setLocationName("Location unavailable");
        }
      }, () => {
        setLocationName("Location off / Denied");
      });
    } else {
      setLocationName("Location unsupported");
    }
  }, []);
  const bestsellers = [...foods].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const trending = [...foods].sort((a, b) => b.totalOrders - a.totalOrders).slice(0, 6);
  const activeCategories = Array.from(new Set(foods.map((f) => f.category).filter(Boolean))).map((catName, idx) => {
    const match = foods.find((f) => f.category === catName);
    return {
      id: match?.categoryId || `cat-${idx}`,
      name: catName,
      image: ["🍲", "🥘", "🍜", "🥗", "🍨", "🍕"][idx % 6] || "🍲",
      active: true
    };
  });
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-primary animate-spin" }) });
  }
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col items-center justify-center p-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-destructive mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-destructive", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => window.location.reload(), className: "mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold", children: "Retry" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "px-5 pt-8 pb-4 bg-gradient-to-b from-[oklch(0.22_0.015_260)] to-transparent", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-[oklch(0.65_0.01_260)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 text-primary" }),
            "Deliver to"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm mt-0.5 truncate max-w-[200px]", children: locationName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "relative w-10 h-10 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4 text-[oklch(0.85_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" })
        ] })
      ] }),
      showSignupLink && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/signup", className: "block w-full py-3 rounded-full bg-primary/10 text-primary text-sm font-semibold text-center hover:bg-primary/20 transition-colors border border-primary/30", children: "Create Account • Sign Up" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold leading-tight", children: [
        "Hey ",
        displayName,
        " 👋",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "What are you" }),
        " craving?"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/user/menu", search: {}, className: "mt-5 flex items-center gap-3 bg-[oklch(0.24_0.012_260)] rounded-2xl px-4 h-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 text-[oklch(0.6_0.01_260)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[oklch(0.55_0.01_260)] flex-1", children: "Search biryani, pizza, dosa…" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 10
    }, animate: {
      opacity: 1,
      y: 0
    }, className: "mx-5 mt-2 rounded-3xl p-5 relative overflow-hidden", style: {
      background: "linear-gradient(135deg, oklch(0.65 0.17 45), oklch(0.55 0.18 30))"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full", children: "Limited Offer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-white mt-2", children: "Flat 40% OFF" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-xs mt-1", children: "on your first order above ₹299" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-[10px] mt-3 font-mono", children: "CODE: SPICE40" })
      ] })
    ] }),
    activeCategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base", children: "Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/menu", search: {}, className: "text-xs text-primary font-medium", children: "See all" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-thin", children: activeCategories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/user/menu", search: {
        category: cat.id
      }, className: "flex-shrink-0 w-20 flex flex-col items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-[oklch(0.24_0.012_260)] flex items-center justify-center text-3xl", children: cat.image }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-center text-[oklch(0.85_0.01_260)] font-medium leading-tight", children: cat.name })
      ] }, cat.id)) })
    ] }),
    bestsellers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-base flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4 text-primary" }),
          " Bestsellers"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/menu", search: {}, className: "text-xs text-primary font-medium", children: "See all" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-thin", children: bestsellers.map((food, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 20
      }, animate: {
        opacity: 1,
        x: 0
      }, transition: {
        delay: i * 0.05
      }, className: "flex-shrink-0 w-44 bg-[oklch(0.22_0.012_260)] rounded-3xl overflow-hidden border border-[oklch(0.26_0.012_260)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-28 bg-[oklch(0.24_0.012_260)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: food.image, alt: food.name, className: "w-full h-full object-cover" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 left-2 bg-black/60 backdrop-blur text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-2.5 h-2.5 fill-warning text-warning" }),
            food.rating
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm truncate", children: food.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.6_0.01_260)] mt-0.5 truncate", children: food.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-sm text-primary", children: [
              "₹",
              food.price
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => addItem(food), className: "w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-base font-bold hover:bg-primary/90 transition-colors", children: "+" })
          ] })
        ] })
      ] }, food.id)) })
    ] }),
    trending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-6 px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-base flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
        " Trending Now"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: trending.map((food) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 bg-[oklch(0.22_0.012_260)] rounded-2xl p-3 border border-[oklch(0.26_0.012_260)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: food.image, alt: food.name, className: "w-20 h-20 rounded-xl object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm truncate", children: food.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[oklch(0.6_0.01_260)] mt-0.5 line-clamp-1", children: food.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-[11px] text-warning", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-current" }),
              " ",
              food.rating
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-[oklch(0.55_0.01_260)]", children: [
              "• ",
              food.totalOrders,
              " orders"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-sm text-primary", children: [
            "₹",
            food.price
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => addItem(food), className: "px-3 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors", children: "ADD" })
        ] })
      ] }, food.id)) })
    ] })
  ] });
}
export {
  UserHome as component
};
