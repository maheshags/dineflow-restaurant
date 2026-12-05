import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import "../_libs/sonner.mjs";
import { n as LoaderCircle, p as CircleAlert, Y as RefreshCw, O as ArrowLeft, s as Clock, P as Package, Z as ChefHat, B as Bike, t as CircleCheck } from "../_libs/lucide-react.mjs";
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
const stages = [{
  key: "placed",
  label: "Order Placed",
  icon: Package
}, {
  key: "preparing",
  label: "Preparing",
  icon: ChefHat
}, {
  key: "ontheway",
  label: "On the way",
  icon: Bike
}, {
  key: "delivered",
  label: "Delivered",
  icon: CircleCheck
}];
function statusToStage(s) {
  const status = s.toLowerCase();
  if (["pending", "accepted"].includes(status)) return 0;
  if (["preparing", "ready"].includes(status)) return 1;
  if (["assigned", "picked", "out_for_delivery"].includes(status)) return 2;
  if (status === "delivered") return 3;
  if (status === "cancelled") return -1;
  return 0;
}
function getBadgeColor(s) {
  const status = s.toLowerCase();
  switch (status) {
    case "pending":
      return "bg-yellow-500/20 text-yellow-600";
    case "preparing":
      return "bg-orange-500/20 text-orange-600";
    case "out_for_delivery":
      return "bg-blue-500/20 text-blue-600";
    case "delivered":
      return "bg-success/20 text-success";
    case "cancelled":
      return "bg-destructive/20 text-destructive";
    default:
      return "bg-primary/20 text-primary";
  }
}
function UserOrders() {
  const navigate = useNavigate();
  const [tab, setTab] = reactExports.useState("active");
  const [orders, setOrders] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  const [refreshing, setRefreshing] = reactExports.useState(false);
  const fetchOrders = async () => {
    setError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate({
          to: "/user/login"
        });
        return;
      }
      const res = await fetch(`${API_BASE_URL}/orders/my-orders`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch orders");
      }
      setOrders(data.data || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error fetching orders");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };
  reactExports.useEffect(() => {
    fetchOrders();
  }, [navigate]);
  const handleRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };
  const activeList = orders.filter((o) => o.orderStatus !== "delivered" && o.orderStatus !== "cancelled");
  const pastList = orders.filter((o) => o.orderStatus === "delivered" || o.orderStatus === "cancelled");
  const list = tab === "active" ? activeList : pastList;
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-primary animate-spin" }) });
  }
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-9 h-9 text-destructive" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg mt-5 text-destructive", children: "Error loading orders" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)] mt-1", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleRefresh, className: "inline-block mt-6 px-6 py-3 rounded-full bg-[oklch(0.24_0.012_260)] text-sm font-semibold flex items-center mx-auto gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: `w-4 h-4 ${refreshing ? "animate-spin" : ""}` }),
        "Retry"
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-30 bg-[oklch(0.18_0.012_260)]/95 backdrop-blur-xl border-b border-[oklch(0.26_0.012_260)] px-5 pt-6 pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user", className: "w-9 h-9 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg flex-1", children: "My Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleRefresh, className: "w-9 h-9 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center text-[oklch(0.7_0.01_260)] hover:text-primary transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: `w-4 h-4 ${refreshing ? "animate-spin" : ""}` }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 grid grid-cols-2 bg-[oklch(0.24_0.012_260)] p-1 rounded-xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab("active"), className: `py-2 rounded-lg text-xs font-semibold transition-colors ${tab === "active" ? "bg-primary text-primary-foreground" : "text-[oklch(0.7_0.01_260)]"}`, children: [
          "Active (",
          activeList.length,
          ")"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab("past"), className: `py-2 rounded-lg text-xs font-semibold transition-colors ${tab === "past" ? "bg-primary text-primary-foreground" : "text-[oklch(0.7_0.01_260)]"}`, children: [
          "Past (",
          pastList.length,
          ")"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pt-4 pb-24 space-y-4", children: list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-12 h-12 text-[oklch(0.4_0.01_260)] mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-[oklch(0.6_0.01_260)] mt-3", children: [
        "No ",
        tab,
        " orders yet"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/menu", search: {}, className: "inline-block mt-4 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-lg shadow-primary/20", children: "Browse Menu" })
    ] }) : list.map((order, idx) => {
      const stage = statusToStage(order.orderStatus);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 10
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        delay: idx * 0.05
      }, className: "bg-[oklch(0.22_0.012_260)] rounded-2xl p-4 border border-[oklch(0.26_0.012_260)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-medium text-xs text-[oklch(0.6_0.01_260)]", children: [
              "Order #",
              order._id.slice(-6).toUpperCase()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.6_0.01_260)] mt-1", children: new Date(order.placedAt || order.createdAt).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short"
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] font-bold px-2 py-1 rounded-full ${getBadgeColor(order.orderStatus)}`, children: order.orderStatus.replace(/_/g, " ").toUpperCase() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 space-y-2", children: order.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          it.image && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.image, alt: it.name, className: "w-10 h-10 rounded-lg object-cover bg-[oklch(0.18_0.012_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[oklch(0.9_0.01_260)] truncate mr-2", children: it.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                "₹",
                it.price * it.quantity
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-[oklch(0.6_0.01_260)]", children: [
              "Qty: ",
              it.quantity
            ] })
          ] })
        ] }, it._id || it.food)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-[oklch(0.28_0.012_260)] text-[11px] text-[oklch(0.65_0.01_260)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-[oklch(0.8_0.01_260)] mb-0.5", children: [
            order.customerDetails?.name,
            " • ",
            order.customerDetails?.phone
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate", children: order.customerDetails?.location || order.customerDetails?.address }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-[10px] mt-0.5 opacity-80", children: order.customerDetails?.address })
        ] }),
        tab === "active" && stage >= 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 pt-4 border-t border-[oklch(0.28_0.012_260)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between mb-2", children: stages.map((s, i) => {
          const reached = i <= stage;
          const Icon = s.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center flex-1 relative", children: [
            i < stages.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute top-3 left-1/2 w-full h-0.5 ${i < stage ? "bg-primary" : "bg-[oklch(0.3_0.01_260)]/50"}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-6 h-6 rounded-full flex items-center justify-center relative z-10 transition-colors duration-500 ${reached ? "bg-primary text-primary-foreground shadow-[0_0_10px_rgba(var(--primary),0.3)]" : "bg-[oklch(0.28_0.012_260)] text-[oklch(0.5_0.01_260)]"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[9px] mt-1 text-center truncate w-full px-1 ${reached ? "text-primary font-bold" : "text-[oklch(0.5_0.01_260)]"}`, children: s.label })
          ] }, s.key);
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between pt-3 border-t border-[oklch(0.28_0.012_260)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-semibold text-[oklch(0.7_0.01_260)] flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-1.5 h-1.5 rounded-full ${order.paymentStatus === "paid" ? "bg-success" : "bg-yellow-500"}` }),
            order.paymentMethod?.toUpperCase()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary", children: [
            "₹",
            order.totalAmount
          ] })
        ] })
      ] }, order._id);
    }) })
  ] });
}
export {
  UserOrders as component
};
