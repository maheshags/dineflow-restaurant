import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { c as createRouter, u as useRouter, a as createRootRoute, b as createFileRoute, l as lazyRouteComponent, H as HeadContent, S as Scripts, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { G as redirect } from "../_libs/tanstack__router-core.mjs";
import { T as Toaster } from "../_libs/sonner.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
const API_BASE = "https://dineflow-restaurant.onrender.com";
const API_BASE_URL = API_BASE.endsWith("/api") ? API_BASE : `${API_BASE}/api`;
const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem("adminToken");
  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });
  if (response.status === 401) {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    window.location.href = "/";
  }
  return response;
};
const apiGet = (endpoint) => apiCall(endpoint, { method: "GET" });
const apiPut = (endpoint, body) => apiCall(endpoint, {
  method: "PUT",
  body: JSON.stringify(body)
});
const AuthContext = reactExports.createContext(void 0);
const isBrowser$1 = typeof window !== "undefined";
function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = reactExports.useState(false);
  const [isAdmin, setIsAdmin] = reactExports.useState(false);
  const [user, setUser] = reactExports.useState(null);
  const [token, setToken] = reactExports.useState(null);
  const [isHydrated, setIsHydrated] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (isBrowser$1) {
      try {
        const storedToken = localStorage.getItem("adminToken");
        const storedUser = localStorage.getItem("adminData");
        if (storedToken) {
          setToken(storedToken);
          setIsLoggedIn(true);
        }
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          setUser(parsed);
          if (storedToken && parsed.role === "admin") {
            setIsAdmin(true);
          }
        }
      } catch (error) {
        console.error("Error loading auth from localStorage:", error);
      }
    }
    setIsHydrated(true);
  }, []);
  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password,
          role: "admin"
        })
      });
      const data = await response.json();
      if (!response.ok) {
        const errorMessage = data.message || data.error || `Login failed`;
        console.error("Login error response:", { status: response.status, data });
        return { success: false, message: errorMessage };
      }
      const receivedToken = data.token || "";
      const receivedUser = data.user || {};
      if (isBrowser$1) {
        localStorage.setItem("adminToken", receivedToken);
        localStorage.setItem("adminData", JSON.stringify(receivedUser));
      }
      setToken(receivedToken);
      setUser(receivedUser);
      setIsLoggedIn(true);
      setIsAdmin(receivedUser?.role === "admin");
      return { success: true };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
      console.error("Frontend login error:", errorMessage);
      return { success: false, message: errorMessage };
    }
  };
  const logout = () => {
    if (isBrowser$1) {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminData");
    }
    setToken(null);
    setUser(null);
    setIsLoggedIn(false);
    setIsAdmin(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthContext.Provider, { value: { isLoggedIn, isAdmin, user, token, login, logout }, children });
}
function useAuth() {
  const context = reactExports.useContext(AuthContext);
  if (context === void 0) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
const foodItems = [
  { id: "f-1", name: "Paneer Tikka", category: "Starters", categoryId: "cat-1", description: "Grilled cottage cheese with spices", price: 249, stock: 45, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop", availability: true, bestseller: true, rating: 4.5, totalOrders: 320, createdAt: "2024-01-15" },
  { id: "f-2", name: "Chicken Biryani", category: "Biryani", categoryId: "cat-5", description: "Aromatic basmati rice with tender chicken", price: 349, stock: 30, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=200&fit=crop", availability: true, bestseller: true, rating: 4.8, totalOrders: 580, createdAt: "2024-01-10" },
  { id: "f-3", name: "Butter Chicken", category: "Main Course", categoryId: "cat-2", description: "Creamy tomato-based chicken curry", price: 329, stock: 25, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=200&fit=crop", availability: true, bestseller: true, rating: 4.7, totalOrders: 450, createdAt: "2024-01-12" },
  { id: "f-4", name: "Gulab Jamun", category: "Desserts", categoryId: "cat-3", description: "Deep-fried milk dumplings in sugar syrup", price: 129, stock: 60, image: "https://images.unsplash.com/photo-1666190851498-953dcb1b794e?w=300&h=200&fit=crop", availability: true, bestseller: false, rating: 4.3, totalOrders: 210, createdAt: "2024-02-01" },
  { id: "f-5", name: "Masala Dosa", category: "Main Course", categoryId: "cat-2", description: "Crispy crepe with spiced potato filling", price: 179, stock: 3, image: "https://images.unsplash.com/photo-1668236543090-82eb5eaf15ee?w=300&h=200&fit=crop", availability: true, bestseller: false, rating: 4.4, totalOrders: 290, createdAt: "2024-02-05" },
  { id: "f-6", name: "Mango Lassi", category: "Beverages", categoryId: "cat-4", description: "Sweet yogurt drink with mango", price: 99, stock: 0, image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=300&h=200&fit=crop", availability: false, bestseller: false, rating: 4.6, totalOrders: 180, createdAt: "2024-02-10" },
  { id: "f-7", name: "Veg Biryani", category: "Biryani", categoryId: "cat-5", description: "Fragrant rice with mixed vegetables", price: 269, stock: 20, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=200&fit=crop", availability: true, bestseller: false, rating: 4.2, totalOrders: 150, createdAt: "2024-02-15" },
  { id: "f-8", name: "Samosa", category: "Starters", categoryId: "cat-1", description: "Crispy pastry with spiced potato filling", price: 49, stock: 80, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop", availability: true, bestseller: true, rating: 4.5, totalOrders: 620, createdAt: "2024-01-05" },
  { id: "f-9", name: "Cold Coffee", category: "Beverages", categoryId: "cat-4", description: "Iced coffee blended with cream", price: 149, stock: 15, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop", availability: true, bestseller: false, rating: 4.1, totalOrders: 95, createdAt: "2024-03-01" },
  { id: "f-10", name: "Dal Makhani", category: "Main Course", categoryId: "cat-2", description: "Creamy black lentils slow cooked overnight", price: 229, stock: 18, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop", availability: true, bestseller: false, rating: 4.6, totalOrders: 340, createdAt: "2024-01-20" }
];
foodItems.map((f) => ({
  id: `inv-${f.id}`,
  foodId: f.id,
  foodName: f.name,
  category: f.category,
  currentStock: f.stock,
  minThreshold: 10,
  status: f.stock === 0 ? "out-of-stock" : f.stock <= 10 ? "low-stock" : "in-stock",
  lastUpdated: "2024-03-15T10:30:00"
}));
const orders = [
  { id: "ORD-001", customerId: "c-1", customerName: "Rahul Sharma", customerPhone: "+91 98765 43210", items: [{ foodId: "f-2", foodName: "Chicken Biryani", quantity: 2, price: 349 }, { foodId: "f-9", foodName: "Cold Coffee", quantity: 1, price: 149 }], totalAmount: 847, paymentMethod: "upi", paymentStatus: "paid", orderStatus: "completed", notes: "Extra spicy please", diningType: "dine-in", createdAt: "2024-03-15T12:30:00", updatedAt: "2024-03-15T13:15:00" },
  { id: "ORD-002", customerId: "c-2", customerName: "Priya Patel", customerPhone: "+91 87654 32109", items: [{ foodId: "f-1", foodName: "Paneer Tikka", quantity: 1, price: 249 }, { foodId: "f-3", foodName: "Butter Chicken", quantity: 1, price: 329 }, { foodId: "f-10", foodName: "Dal Makhani", quantity: 1, price: 229 }], totalAmount: 807, paymentMethod: "card", paymentStatus: "paid", orderStatus: "preparing", notes: "", diningType: "dine-in", createdAt: "2024-03-15T13:00:00", updatedAt: "2024-03-15T13:10:00" },
  { id: "ORD-003", customerId: "c-3", customerName: "Amit Kumar", customerPhone: "+91 76543 21098", items: [{ foodId: "f-8", foodName: "Samosa", quantity: 4, price: 49 }, { foodId: "f-4", foodName: "Gulab Jamun", quantity: 2, price: 129 }], totalAmount: 454, paymentMethod: "cash", paymentStatus: "pending", orderStatus: "new", notes: "No onion", diningType: "takeaway", createdAt: "2024-03-15T13:30:00", updatedAt: "2024-03-15T13:30:00" },
  { id: "ORD-004", customerId: "c-4", customerName: "Sneha Reddy", customerPhone: "+91 65432 10987", items: [{ foodId: "f-5", foodName: "Masala Dosa", quantity: 2, price: 179 }], totalAmount: 358, paymentMethod: "upi", paymentStatus: "paid", orderStatus: "ready", notes: "", diningType: "takeaway", createdAt: "2024-03-15T11:00:00", updatedAt: "2024-03-15T11:45:00" },
  { id: "ORD-005", customerId: "c-5", customerName: "Vikram Singh", customerPhone: "+91 54321 09876", items: [{ foodId: "f-7", foodName: "Veg Biryani", quantity: 1, price: 269 }, { foodId: "f-1", foodName: "Paneer Tikka", quantity: 1, price: 249 }], totalAmount: 518, paymentMethod: "qr", paymentStatus: "paid", orderStatus: "accepted", notes: "Less spice", diningType: "delivery", createdAt: "2024-03-15T14:00:00", updatedAt: "2024-03-15T14:05:00" },
  { id: "ORD-006", customerId: "c-1", customerName: "Rahul Sharma", customerPhone: "+91 98765 43210", items: [{ foodId: "f-3", foodName: "Butter Chicken", quantity: 1, price: 329 }], totalAmount: 329, paymentMethod: "upi", paymentStatus: "refunded", orderStatus: "cancelled", notes: "Changed mind", diningType: "dine-in", createdAt: "2024-03-14T18:00:00", updatedAt: "2024-03-14T18:30:00" },
  { id: "ORD-007", customerId: "c-6", customerName: "Neha Gupta", customerPhone: "+91 43210 98765", items: [{ foodId: "f-2", foodName: "Chicken Biryani", quantity: 3, price: 349 }, { foodId: "f-4", foodName: "Gulab Jamun", quantity: 3, price: 129 }], totalAmount: 1434, paymentMethod: "card", paymentStatus: "paid", orderStatus: "completed", notes: "", diningType: "dine-in", createdAt: "2024-03-14T19:00:00", updatedAt: "2024-03-14T20:00:00" },
  { id: "ORD-008", customerId: "c-7", customerName: "Arjun Nair", customerPhone: "+91 32109 87654", items: [{ foodId: "f-10", foodName: "Dal Makhani", quantity: 2, price: 229 }, { foodId: "f-8", foodName: "Samosa", quantity: 6, price: 49 }], totalAmount: 752, paymentMethod: "upi", paymentStatus: "paid", orderStatus: "completed", notes: "Party order", diningType: "delivery", createdAt: "2024-03-14T20:00:00", updatedAt: "2024-03-14T21:00:00" }
];
const deliveryPersons = [
  { id: "dp-1", name: "Ravi Verma", email: "ravi@spicegarden.com", phone: "9000000001", password: "pass1234", vehicle: "Bike — KA01 AB 1234", status: "active", joinedDate: "2024-02-01", totalDeliveries: 142, rating: 4.8 },
  { id: "dp-2", name: "Suresh Yadav", email: "suresh@spicegarden.com", phone: "9000000002", password: "pass1234", vehicle: "Scooter — KA02 CD 5678", status: "active", joinedDate: "2024-02-15", totalDeliveries: 98, rating: 4.6 },
  { id: "dp-3", name: "Manoj Kumar", email: "manoj@spicegarden.com", phone: "9000000003", password: "pass1234", vehicle: "Bike — KA03 EF 9012", status: "active", joinedDate: "2024-03-05", totalDeliveries: 56, rating: 4.7 },
  { id: "dp-4", name: "Imran Khan", email: "imran@spicegarden.com", phone: "9000000004", password: "pass1234", vehicle: "Bicycle", status: "inactive", joinedDate: "2024-01-20", totalDeliveries: 24, rating: 4.2 }
];
orders.forEach((o) => {
  if (o.diningType === "delivery" && !o.deliveryAddress) {
    o.deliveryAddress = "14, 2nd Cross, Indiranagar, Bangalore — 560038";
  }
});
const ORDERS_KEY = "app_orders_v1";
const DP_KEY = "app_delivery_persons_v1";
function load(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
const Ctx = reactExports.createContext(null);
function AppStoreProvider({ children }) {
  const [orders$1, setOrders] = reactExports.useState(() => load(ORDERS_KEY, orders));
  const [deliveryPersons$1, setDeliveryPersons] = reactExports.useState(
    () => load(DP_KEY, deliveryPersons)
  );
  reactExports.useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem(ORDERS_KEY, JSON.stringify(orders$1));
  }, [orders$1]);
  reactExports.useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem(DP_KEY, JSON.stringify(deliveryPersons$1));
  }, [deliveryPersons$1]);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const onStorage = (e) => {
      if (e.key === ORDERS_KEY && e.newValue) {
        try {
          setOrders(JSON.parse(e.newValue));
        } catch {
        }
      }
      if (e.key === DP_KEY && e.newValue) {
        try {
          setDeliveryPersons(JSON.parse(e.newValue));
        } catch {
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const updateOrderStatus = reactExports.useCallback((id, status) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, orderStatus: status, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } : o));
  }, []);
  const assignDelivery = reactExports.useCallback((orderId, personId) => {
    setDeliveryPersons((currentDps) => {
      const dp = currentDps.find((d) => d.id === personId);
      setOrders((prev) => prev.map((o) => o.id === orderId ? {
        ...o,
        deliveryPersonId: personId,
        deliveryPersonName: dp?.name ?? null,
        orderStatus: "ready",
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      } : o));
      return currentDps;
    });
  }, []);
  const addDeliveryPerson = reactExports.useCallback((p) => {
    setDeliveryPersons((prev) => [
      ...prev,
      {
        ...p,
        id: `dp-${Date.now()}`,
        joinedDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
        totalDeliveries: 0,
        rating: 0
      }
    ]);
  }, []);
  const updateDeliveryPerson = reactExports.useCallback((id, patch) => {
    setDeliveryPersons((prev) => prev.map((d) => d.id === id ? { ...d, ...patch } : d));
  }, []);
  const removeDeliveryPerson = reactExports.useCallback((id) => {
    setDeliveryPersons((prev) => prev.filter((d) => d.id !== id));
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx.Provider, { value: {
    orders: orders$1,
    deliveryPersons: deliveryPersons$1,
    updateOrderStatus,
    assignDelivery,
    addDeliveryPerson,
    updateDeliveryPerson,
    removeDeliveryPerson
  }, children });
}
const appCss = "/assets/styles-DzBMlLb7.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
const Route$s = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Spice Garden — Restaurant Admin" },
      { name: "description", content: "Smart Restaurant Food Ordering and Inventory Management System" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "shortcut icon", href: "/favicon.svg" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppStoreProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AuthProvider, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-right", richColors: true })
  ] }) });
}
const $$splitComponentImporter$r = () => import("./user-LzuGyoUQ.mjs");
const Route$r = createFileRoute("/user")({
  component: lazyRouteComponent($$splitComponentImporter$r, "component"),
  head: () => ({
    meta: [{
      title: "Spice Garden — Order Food"
    }, {
      name: "description",
      content: "Order delicious food from Spice Garden"
    }]
  })
});
const $$splitComponentImporter$q = () => import("./delivery-Y__-1ne1.mjs");
const Route$q = createFileRoute("/delivery")({
  component: lazyRouteComponent($$splitComponentImporter$q, "component"),
  head: () => ({
    meta: [{
      title: "Spice Garden — Delivery Partner"
    }, {
      name: "description",
      content: "Manage your deliveries"
    }]
  })
});
const isBrowser = typeof window !== "undefined";
function isAdminAuthenticated() {
  if (!isBrowser) return false;
  try {
    const token = localStorage.getItem("adminToken");
    if (!token) return false;
    const raw = localStorage.getItem("adminData");
    if (!raw) return false;
    const data = JSON.parse(raw);
    return data.role === "admin";
  } catch {
    return false;
  }
}
const $$splitComponentImporter$p = () => import("./dashboard-CjGQus6E.mjs");
const Route$p = createFileRoute("/dashboard")({
  // Layer 1: fires before component render — no flash of protected content
  beforeLoad: () => {
    if (!isAdminAuthenticated()) {
      throw redirect({
        to: "/"
      });
    }
  },
  component: lazyRouteComponent($$splitComponentImporter$p, "component")
});
const $$splitComponentImporter$o = () => import("./index-D14VOnYP.mjs");
const Route$o = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$o, "component"),
  head: () => ({
    meta: [{
      title: "Admin Login — Spice Garden"
    }, {
      name: "description",
      content: "Admin login for Spice Garden Restaurant Management System"
    }]
  })
});
const $$splitComponentImporter$n = () => import("./index-CK5TqDt3.mjs");
const Route$n = createFileRoute("/user/")({
  component: lazyRouteComponent($$splitComponentImporter$n, "component")
});
const $$splitComponentImporter$m = () => import("./index-TKAeJVz3.mjs");
const Route$m = createFileRoute("/delivery/")({
  component: lazyRouteComponent($$splitComponentImporter$m, "component")
});
const $$splitComponentImporter$l = () => import("./index-CZNwPgu2.mjs");
const Route$l = createFileRoute("/dashboard/")({
  component: lazyRouteComponent($$splitComponentImporter$l, "component")
});
const $$splitComponentImporter$k = () => import("./signup-CjvWc5DU.mjs");
const Route$k = createFileRoute("/user/signup")({
  component: lazyRouteComponent($$splitComponentImporter$k, "component"),
  head: () => ({
    meta: [{
      title: "Create account — Spice Garden"
    }, {
      name: "description",
      content: "Sign up for a Spice Garden account"
    }]
  })
});
const $$splitComponentImporter$j = () => import("./profile-6McaMvex.mjs");
const Route$j = createFileRoute("/user/profile")({
  component: lazyRouteComponent($$splitComponentImporter$j, "component")
});
const $$splitComponentImporter$i = () => import("./orders-o6DJz449.mjs");
const Route$i = createFileRoute("/user/orders")({
  component: lazyRouteComponent($$splitComponentImporter$i, "component")
});
const $$splitComponentImporter$h = () => import("./menu-R5IaBjUl.mjs");
const Route$h = createFileRoute("/user/menu")({
  component: lazyRouteComponent($$splitComponentImporter$h, "component"),
  validateSearch: (search) => ({
    category: typeof search.category === "string" ? search.category : void 0
  })
});
const $$splitComponentImporter$g = () => import("./login-BHCdwb_q.mjs");
const Route$g = createFileRoute("/user/login")({
  component: lazyRouteComponent($$splitComponentImporter$g, "component"),
  head: () => ({
    meta: [{
      title: "Sign in — Spice Garden"
    }, {
      name: "description",
      content: "Sign in to order from Spice Garden"
    }]
  })
});
const $$splitComponentImporter$f = () => import("./loading-TEdtIzWz.mjs");
const Route$f = createFileRoute("/user/loading")({
  component: lazyRouteComponent($$splitComponentImporter$f, "component"),
  head: () => ({
    meta: [{
      title: "Loading — Spice Garden"
    }]
  })
});
const $$splitComponentImporter$e = () => import("./checkout-DGfHNlyQ.mjs");
const Route$e = createFileRoute("/user/checkout")({
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./cart-OBKtIiHk.mjs");
const Route$d = createFileRoute("/user/cart")({
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./profile-DqoKv8ZN.mjs");
const Route$c = createFileRoute("/delivery/profile")({
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./login-Evh8kPLI.mjs");
const Route$b = createFileRoute("/delivery/login")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./history-DCABSiYJ.mjs");
const Route$a = createFileRoute("/delivery/history")({
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./settings-KwzeOsIm.mjs");
const Route$9 = createFileRoute("/dashboard/settings")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./reviews-Cj7pTZi_.mjs");
const Route$8 = createFileRoute("/dashboard/reviews")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./payments-Di90e7r2.mjs");
const Route$7 = createFileRoute("/dashboard/payments")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./orders-BOu_GSYE.mjs");
const Route$6 = createFileRoute("/dashboard/orders")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./menu-DCzG_CTV.mjs");
const Route$5 = createFileRoute("/dashboard/menu")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./inventory-CsiZz7rl.mjs");
const Route$4 = createFileRoute("/dashboard/inventory")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./delivery-ATY8DlFW.mjs");
const Route$3 = createFileRoute("/dashboard/delivery")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./customers-CUfBZzZn.mjs");
const Route$2 = createFileRoute("/dashboard/customers")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./categories-BWf6e50z.mjs");
const Route$1 = createFileRoute("/dashboard/categories")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./analytics-D1-M09JI.mjs");
const Route = createFileRoute("/dashboard/analytics")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const UserRoute = Route$r.update({
  id: "/user",
  path: "/user",
  getParentRoute: () => Route$s
});
const DeliveryRoute = Route$q.update({
  id: "/delivery",
  path: "/delivery",
  getParentRoute: () => Route$s
});
const DashboardRoute = Route$p.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => Route$s
});
const IndexRoute = Route$o.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$s
});
const UserIndexRoute = Route$n.update({
  id: "/",
  path: "/",
  getParentRoute: () => UserRoute
});
const DeliveryIndexRoute = Route$m.update({
  id: "/",
  path: "/",
  getParentRoute: () => DeliveryRoute
});
const DashboardIndexRoute = Route$l.update({
  id: "/",
  path: "/",
  getParentRoute: () => DashboardRoute
});
const UserSignupRoute = Route$k.update({
  id: "/signup",
  path: "/signup",
  getParentRoute: () => UserRoute
});
const UserProfileRoute = Route$j.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => UserRoute
});
const UserOrdersRoute = Route$i.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => UserRoute
});
const UserMenuRoute = Route$h.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => UserRoute
});
const UserLoginRoute = Route$g.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => UserRoute
});
const UserLoadingRoute = Route$f.update({
  id: "/loading",
  path: "/loading",
  getParentRoute: () => UserRoute
});
const UserCheckoutRoute = Route$e.update({
  id: "/checkout",
  path: "/checkout",
  getParentRoute: () => UserRoute
});
const UserCartRoute = Route$d.update({
  id: "/cart",
  path: "/cart",
  getParentRoute: () => UserRoute
});
const DeliveryProfileRoute = Route$c.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => DeliveryRoute
});
const DeliveryLoginRoute = Route$b.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => DeliveryRoute
});
const DeliveryHistoryRoute = Route$a.update({
  id: "/history",
  path: "/history",
  getParentRoute: () => DeliveryRoute
});
const DashboardSettingsRoute = Route$9.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => DashboardRoute
});
const DashboardReviewsRoute = Route$8.update({
  id: "/reviews",
  path: "/reviews",
  getParentRoute: () => DashboardRoute
});
const DashboardPaymentsRoute = Route$7.update({
  id: "/payments",
  path: "/payments",
  getParentRoute: () => DashboardRoute
});
const DashboardOrdersRoute = Route$6.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => DashboardRoute
});
const DashboardMenuRoute = Route$5.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => DashboardRoute
});
const DashboardInventoryRoute = Route$4.update({
  id: "/inventory",
  path: "/inventory",
  getParentRoute: () => DashboardRoute
});
const DashboardDeliveryRoute = Route$3.update({
  id: "/delivery",
  path: "/delivery",
  getParentRoute: () => DashboardRoute
});
const DashboardCustomersRoute = Route$2.update({
  id: "/customers",
  path: "/customers",
  getParentRoute: () => DashboardRoute
});
const DashboardCategoriesRoute = Route$1.update({
  id: "/categories",
  path: "/categories",
  getParentRoute: () => DashboardRoute
});
const DashboardAnalyticsRoute = Route.update({
  id: "/analytics",
  path: "/analytics",
  getParentRoute: () => DashboardRoute
});
const DashboardRouteChildren = {
  DashboardAnalyticsRoute,
  DashboardCategoriesRoute,
  DashboardCustomersRoute,
  DashboardDeliveryRoute,
  DashboardInventoryRoute,
  DashboardMenuRoute,
  DashboardOrdersRoute,
  DashboardPaymentsRoute,
  DashboardReviewsRoute,
  DashboardSettingsRoute,
  DashboardIndexRoute
};
const DashboardRouteWithChildren = DashboardRoute._addFileChildren(
  DashboardRouteChildren
);
const DeliveryRouteChildren = {
  DeliveryHistoryRoute,
  DeliveryLoginRoute,
  DeliveryProfileRoute,
  DeliveryIndexRoute
};
const DeliveryRouteWithChildren = DeliveryRoute._addFileChildren(
  DeliveryRouteChildren
);
const UserRouteChildren = {
  UserCartRoute,
  UserCheckoutRoute,
  UserLoadingRoute,
  UserLoginRoute,
  UserMenuRoute,
  UserOrdersRoute,
  UserProfileRoute,
  UserSignupRoute,
  UserIndexRoute
};
const UserRouteWithChildren = UserRoute._addFileChildren(UserRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  DashboardRoute: DashboardRouteWithChildren,
  DeliveryRoute: DeliveryRouteWithChildren,
  UserRoute: UserRouteWithChildren
};
const routeTree = Route$s._addFileChildren(rootRouteChildren)._addFileTypes();
function DefaultErrorComponent({ error, reset }) {
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-8 w-8 text-destructive",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold tracking-tight text-foreground", children: "Something went wrong" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "An unexpected error occurred. Please try again." }),
    false,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const getRouter = () => {
  const router2 = createRouter({
    routeTree,
    context: {},
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  API_BASE_URL as A,
  Route$h as R,
  apiPut as a,
  apiGet as b,
  router as r,
  useAuth as u
};
