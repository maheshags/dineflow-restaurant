import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useDeliveryAuth } from "./use-delivery-auth-DxgwTDpm.mjs";
import { a as useNotifications } from "./use-notifications-BWieSO1u.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { d as deliveryService } from "./delivery-BUHJ5j9e.mjs";
import { a as User, P as Package, t as CircleCheck, I as IndianRupee, B as Bike, q as Bell, X, u as Banknote, g as CreditCard, v as Phone, M as MapPin, N as Navigation, w as ChevronUp, x as ChevronDown, s as Clock, y as Info, p as CircleAlert } from "../_libs/lucide-react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "./router-C-sAzpgm.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function DeliveryMap({ address, customerName, className = "" }) {
  const encodedAddress = encodeURIComponent(address);
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.659849143405!2d${getCoordinates(address).lng}!3d${getCoordinates(address).lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${getCoordinates(address).lat}%2C${getCoordinates(address).lng}!5e0!3m2!1sen!2sin!4v1234567890`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/5 ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/60 uppercase tracking-wider", children: "Delivery Location" }),
        customerName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-white", children: customerName })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-64 bg-[#141414] overflow-hidden flex items-center justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-5",
          style: {
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute z-10 flex flex-col items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary rounded-full animate-pulse opacity-20 scale-125" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary-foreground" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/70 font-medium text-center max-w-[180px] leading-tight", children: address })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-0 right-0 border-t border-primary/10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-0 bottom-0 border-l border-primary/10" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-[#0A0A0A] border-t border-white/5 flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
            window.open(mapsUrl, "_blank");
          },
          className: "flex-1 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors",
          children: "Open in Maps"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            navigator.clipboard.writeText(address);
          },
          className: "flex-1 px-3 py-2 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors border border-white/10",
          children: "Copy Address"
        }
      )
    ] })
  ] });
}
function getCoordinates(address) {
  const hash = address.split("").reduce((h, c) => (h << 5) - h + c.charCodeAt(0), 0);
  return {
    lat: 28.5 + hash % 30 / 100,
    lng: 77 + hash % 30 / 100
  };
}
function NotificationCenter() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotifications } = useNotifications();
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const notificationIcons = {
    order_assigned: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5 text-primary" }),
    status_updated: /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-5 h-5 text-blue-500" }),
    delivery_completed: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-green-500" })
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => setIsOpen(!isOpen),
        className: "relative w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors group",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5 text-white/80 group-hover:text-white transition-colors" }),
          unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              initial: { scale: 0 },
              animate: { scale: 1 },
              className: "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center",
              children: unreadCount > 9 ? "9+" : unreadCount
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95, y: -10 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.95, y: -10 },
        transition: { duration: 0.15 },
        className: "absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-96 max-h-96 bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-xl z-50 overflow-hidden flex flex-col",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b border-white/5 flex items-center justify-between bg-[#141414]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-white", children: "Notifications" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-white/50", children: [
                unreadCount,
                " unread"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setIsOpen(false),
                className: "p-1 hover:bg-white/10 rounded-lg transition-colors",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-white/60" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: notifications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-12 h-12 text-white/20 mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50", children: "No notifications yet" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-white/5", children: notifications.map((notif) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: -20 },
              animate: { opacity: 1, x: 0 },
              className: `p-4 cursor-pointer hover:bg-white/5 transition-colors ${!notif.read ? "bg-primary/10" : ""}`,
              onClick: () => markAsRead(notif.id),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 mt-1", children: notificationIcons[notif.type] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-white truncate", children: notif.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/60 mt-1 line-clamp-2", children: notif.message }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40 mt-2", children: formatTime(notif.timestamp) })
                ] }),
                !notif.read && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary shrink-0 mt-2" })
              ] })
            },
            notif.id
          )) }) }),
          notifications.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 border-t border-white/5 bg-[#141414] flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => {
                  markAllAsRead();
                },
                className: "flex-1 px-3 py-2 text-xs font-semibold rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors",
                children: "Mark all read"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => {
                  clearNotifications();
                  setIsOpen(false);
                },
                className: "flex-1 px-3 py-2 text-xs font-semibold rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors",
                children: "Clear all"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
function formatTime(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1e3);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  if (seconds < 60) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}
const tabs = [{
  value: "active",
  label: "Active Orders"
}, {
  value: "completed",
  label: "Completed"
}];
function DeliveryHome() {
  const {
    user
  } = useDeliveryAuth();
  const [orders, setOrders] = reactExports.useState([]);
  const [tab, setTab] = reactExports.useState("active");
  reactExports.useEffect(() => {
    loadOrders();
  }, []);
  const loadOrders = async () => {
    try {
      const data = await deliveryService.getOrders();
      setOrders(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load delivery orders");
    }
  };
  const active = orders.filter((o) => !["delivered", "completed", "cancelled"].includes(o.orderStatus));
  const completed = orders.filter((o) => ["delivered", "completed"].includes(o.orderStatus));
  const list = tab === "active" ? active : completed;
  const earnings = completed.reduce((s, o) => s + Math.round(o.totalAmount * 0.1), 0);
  const handleOrderUpdated = (updated) => {
    setOrders((prev) => prev.map((order) => order.id === updated.id ? updated : order));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#0A0A0A] text-white font-body pb-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gradient-to-b from-primary/20 to-transparent pt-12 pb-6 px-6 rounded-b-[2.5rem]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(var(--primary),0.3)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-6 h-6 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/60 font-medium uppercase tracking-wider", children: "Welcome back," }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-white", children: user?.name || "Partner" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationCenter, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatTile, { label: "Active", value: active.length, tint: "primary", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatTile, { label: "Done", value: completed.length, tint: "success", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatTile, { label: "Earned", value: `₹${earnings}`, tint: "warning", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 mt-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex p-1 rounded-2xl bg-white/5 border border-white/10 mb-6 backdrop-blur-sm relative z-10", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(t.value), className: `flex-1 h-10 rounded-xl text-sm font-semibold transition-all duration-300 relative ${tab === t.value ? "text-white" : "text-white/40 hover:text-white/60"}`, children: [
        tab === t.value && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layoutId: "delivery-tab", className: "absolute inset-0 bg-primary rounded-xl shadow-[0_0_15px_rgba(var(--primary),0.3)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative z-10", children: [
          t.label,
          " ",
          t.value === "active" && active.length > 0 && `(${active.length})`
        ] })
      ] }, t.value)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        scale: 0.95
      }, animate: {
        opacity: 1,
        scale: 1
      }, exit: {
        opacity: 0,
        scale: 0.95
      }, className: "rounded-3xl bg-white/5 border border-white/10 p-10 text-center flex flex-col items-center justify-center mt-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-10 h-10 text-white/30" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-lg font-bold text-white mb-2", children: [
          "No ",
          tab,
          " orders"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50 max-w-[200px] leading-relaxed", children: tab === "active" ? "You have no pending deliveries. Wait for new assignments." : "You haven't completed any deliveries yet." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: list.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCard, { order: o, onOrderUpdated: handleOrderUpdated }, o.id)) }) })
    ] })
  ] });
}
function StatTile({
  label,
  value,
  icon,
  tint
}) {
  const tintMap = {
    primary: "bg-primary/20 text-primary border-primary/30",
    success: "bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30",
    warning: "bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/30"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl border backdrop-blur-md p-3.5 flex flex-col items-center justify-center text-center ${tintMap[tint]}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-display font-bold leading-none mb-1", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider font-semibold opacity-80", children: label })
  ] });
}
function statusTone(s) {
  if (s === "out-for-delivery") return "bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/30";
  if (s === "delivered" || s === "completed") return "bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30";
  return "bg-primary/20 text-primary border-primary/30";
}
function OrderCard({
  order,
  onOrderUpdated
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const next = async (status, label) => {
    try {
      const updated = await deliveryService.updateOrderStatus(order.id, status);
      onOrderUpdated(updated);
      toast.success(label);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update delivery status");
    }
  };
  const callCustomer = () => {
    window.location.href = `tel:${order.customerPhone}`;
  };
  const openMap = () => {
    const destination = encodeURIComponent(order.deliveryAddress || order.customerName || "Delivery Location");
    window.location.href = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
  };
  const payIcon = order.paymentMethod === "cash" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Banknote, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" });
  const isDone = order.orderStatus === "delivered" || order.orderStatus === "completed";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, initial: {
    opacity: 0,
    y: 20
  }, animate: {
    opacity: 1,
    y: 0
  }, exit: {
    opacity: 0,
    scale: 0.9
  }, className: "rounded-[2rem] bg-[#141414] border border-white/5 overflow-hidden shadow-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-24 bg-[#1a1a1a] w-full overflow-hidden flex items-center justify-center border-b border-white/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10 pointer-events-none", style: {
        backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
        backgroundSize: "16px 16px"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full px-5 flex justify-between items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/70 tracking-widest uppercase", children: [
          "#",
          order.id.slice(-6)
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-3 py-1.5 rounded-full text-xs font-bold capitalize border backdrop-blur-md ${statusTone(order.orderStatus)} shadow-lg`, children: order.orderStatus.replace(/-/g, " ") })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-3 pb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-white/50 uppercase tracking-wider mb-1", children: "Delivering to" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-white leading-tight", children: order.customerName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: callCustomer, className: "w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 to-transparent border border-primary/20 p-4 mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 relative z-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/90 leading-relaxed font-medium", children: order.deliveryAddress || "No address provided" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: openMap, className: "w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 shrink-0 hover:scale-105 transition-transform", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-5 h-5" }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeliveryMap, { address: order.deliveryAddress || "Delivery Location", customerName: order.customerName }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-white/5 border border-white/5 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-white/50 mb-1", children: [
            payIcon,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase font-bold tracking-wider", children: order.paymentMethod })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-semibold text-sm ${order.paymentStatus === "paid" ? "text-[#10b981]" : "text-[#f59e0b]"}`, children: order.paymentStatus === "paid" ? "Paid" : "To Collect" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-white/5 border border-white/5 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-white/50 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase font-bold tracking-wider", children: "Items" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-white text-sm", children: [
            order.items.length,
            " items"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-white/5 border border-white/5 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-white/50 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase font-bold tracking-wider", children: "Total" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-white text-sm font-display", children: [
            "₹",
            order.totalAmount
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setExpanded(!expanded), className: "w-full py-2 flex items-center justify-center gap-2 text-xs font-semibold text-white/40 hover:text-white/70 transition-colors mb-4", children: [
        expanded ? "Hide Items" : "View Order Items",
        expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        height: 0,
        opacity: 0
      }, animate: {
        height: "auto",
        opacity: 1
      }, exit: {
        height: 0,
        opacity: 0
      }, className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/[0.03] border border-white/5 rounded-2xl p-4 mb-5 space-y-3", children: [
        order.items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-6 h-6 rounded bg-white/10 flex items-center justify-center text-xs font-bold text-white/70", children: [
              it.quantity,
              "x"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: it.foodName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-white/90", children: [
            "₹",
            it.price * it.quantity
          ] })
        ] }, i)),
        order.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 p-3 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase text-[#f59e0b] font-bold mb-1", children: "Customer Note" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#f59e0b]/90", children: order.notes })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-white/40 flex items-center gap-1 pt-2 border-t border-white/5 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
          " Placed ",
          new Date(order.createdAt).toLocaleString()
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2", children: [
        !isDone && order.orderStatus !== "out-for-delivery" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => next("out-for-delivery", "Marked as Out for Delivery!"), className: "w-full h-14 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-base font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(var(--primary),0.4)] hover:scale-[1.02] transition-transform", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-5 h-5" }),
          " Start Delivery"
        ] }),
        order.orderStatus === "out-for-delivery" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => next("delivered", "Order successfully delivered!"), className: "w-full h-14 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#059669] text-white text-base font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-[1.02] transition-transform", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
          " Mark as Delivered"
        ] }),
        isDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-14 rounded-2xl bg-white/5 border border-white/10 text-[#10b981] text-base font-bold flex items-center justify-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
          " Delivery Completed"
        ] })
      ] })
    ] })
  ] });
}
export {
  DeliveryHome as component
};
