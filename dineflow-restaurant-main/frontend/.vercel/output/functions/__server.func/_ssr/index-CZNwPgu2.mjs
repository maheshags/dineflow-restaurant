import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { S as StatCard } from "./StatCard-BlFD9BZW.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { o as ordersService } from "./orders-D4qPYW8J.mjs";
import { f as foodsService } from "./foods-CuzhxnoT.mjs";
import "../_libs/sonner.mjs";
import { z as Loader, c as ShoppingCart, D as DollarSign, s as Clock, A as CircleCheckBig, U as UtensilsCrossed, T as TriangleAlert, G as Plus, P as Package, m as Eye, g as CreditCard } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { R as ResponsiveContainer, A as AreaChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Area, B as BarChart, b as Bar } from "../_libs/recharts.mjs";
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
import "./router-C-sAzpgm.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/es-toolkit.mjs";
import "../_libs/clsx.mjs";
import "../_libs/reselect.mjs";
import "../_libs/react-is.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/reduxjs__toolkit.mjs";
import "../_libs/redux.mjs";
import "../_libs/immer.mjs";
import "../_libs/redux-thunk.mjs";
import "../_libs/react-redux.mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function buildWeeklyData(orders) {
  const revenueByDay = {};
  const ordersByDay = {};
  DAY_LABELS.forEach((d) => {
    revenueByDay[d] = 0;
    ordersByDay[d] = 0;
  });
  orders.forEach((order) => {
    try {
      const date = new Date(order.createdAt);
      if (isNaN(date.getTime())) return;
      const label = DAY_LABELS[date.getDay()];
      revenueByDay[label] = (revenueByDay[label] ?? 0) + (Number(order.totalAmount) || 0);
      ordersByDay[label] = (ordersByDay[label] ?? 0) + 1;
    } catch {
    }
  });
  const arranged = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return arranged.map((name) => ({
    name,
    revenue: revenueByDay[name] ?? 0,
    orders: ordersByDay[name] ?? 0
  }));
}
function buildTopSelling(orders, foods) {
  const foodMap = new Map(foods.map((f) => [f.id, f]));
  const qtyMap = /* @__PURE__ */ new Map();
  const nameMap = /* @__PURE__ */ new Map();
  const priceMap = /* @__PURE__ */ new Map();
  orders.forEach((order) => {
    (order.items ?? []).forEach((item) => {
      const key = item.foodId ?? item.foodName ?? "";
      if (!key) return;
      qtyMap.set(key, (qtyMap.get(key) ?? 0) + (Number(item.quantity) || 1));
      nameMap.set(key, foodMap.get(item.foodId)?.name ?? item.foodName ?? key);
      priceMap.set(key, foodMap.get(item.foodId)?.price ?? item.price ?? 0);
    });
  });
  return [...qtyMap.entries()].map(([key, qty]) => ({
    id: key,
    name: nameMap.get(key) ?? key,
    image: foodMap.get(key)?.image ?? `https://via.placeholder.com/80x80?text=${encodeURIComponent(nameMap.get(key)?.slice(0, 2) ?? "?")}`,
    price: priceMap.get(key) ?? 0,
    totalOrders: qty
  })).sort((a, b) => b.totalOrders - a.totalOrders).slice(0, 5);
}
function DashboardHome() {
  const [orders, setOrders] = reactExports.useState([]);
  const [foods, setFoods] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [ordersResult, foodsResult] = await Promise.allSettled([ordersService.getOrders(), foodsService.getFoods()]);
      setOrders(ordersResult.status === "fulfilled" ? ordersResult.value : []);
      setFoods(foodsResult.status === "fulfilled" ? foodsResult.value : []);
      if (ordersResult.status === "rejected" && foodsResult.status === "rejected") {
        setError("Failed to load dashboard data. Please retry.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    fetchData();
  }, []);
  const todayStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const todayRevenue = reactExports.useMemo(() => orders.filter((o) => (o.createdAt ?? "").startsWith(todayStr)).reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0), [orders, todayStr]);
  const totalOrders = orders.length;
  const pendingOrders = reactExports.useMemo(() => orders.filter((o) => {
    const s = (o.orderStatus ?? "").toLowerCase();
    return s === "pending" || s === "new" || s === "accepted";
  }).length, [orders]);
  const completedOrders = reactExports.useMemo(() => orders.filter((o) => (o.orderStatus ?? "").toLowerCase() === "completed").length, [orders]);
  const menuItems = foods.length;
  const lowStock = reactExports.useMemo(() => foods.filter((f) => Number(f.stock) <= 5).length, [foods]);
  const weeklyData = reactExports.useMemo(() => buildWeeklyData(orders), [orders]);
  const topSelling = reactExports.useMemo(() => buildTopSelling(orders, foods), [orders, foods]);
  const recentOrders = reactExports.useMemo(() => [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5), [orders]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Dashboard", subtitle: "Welcome back, Admin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-8 h-8 text-muted-foreground animate-spin mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading dashboard…" })
      ] }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Dashboard", subtitle: "Welcome back, Admin" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-destructive", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchData, className: "text-sm font-medium text-destructive hover:underline ml-4 shrink-0", children: "Retry" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Total Orders", value: totalOrders, icon: ShoppingCart, change: "+12% from last week", trend: "up" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Today's Revenue", value: `₹${todayRevenue.toLocaleString("en-IN")}`, icon: DollarSign, change: "+8% from yesterday", trend: "up", variant: "primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Pending Orders", value: pendingOrders, icon: Clock, variant: "warning" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Completed", value: completedOrders, icon: CircleCheckBig, variant: "success" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Menu Items", value: menuItems, icon: UtensilsCrossed }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Low Stock", value: lowStock, icon: TriangleAlert, variant: "destructive" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 12
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.1
        }, className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Revenue Overview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AreaChart, { data: weeklyData, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "revGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: "var(--primary)", stopOpacity: 0.3 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: "var(--primary)", stopOpacity: 0 })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "name", tick: {
              fontSize: 12
            }, stroke: "var(--muted-foreground)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
              fontSize: 12
            }, stroke: "var(--muted-foreground)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--card)"
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Area, { type: "monotone", dataKey: "revenue", stroke: "var(--primary)", fill: "url(#revGrad)", strokeWidth: 2 })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 12
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.15
        }, className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Orders Trend" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 250, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: weeklyData, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "name", tick: {
              fontSize: 12
            }, stroke: "var(--muted-foreground)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
              fontSize: 12
            }, stroke: "var(--muted-foreground)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--card)"
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "orders", fill: "var(--primary)", radius: [6, 6, 0, 0] })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 12
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.2
        }, className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Top Selling Items" }),
          topSelling.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "No sales data yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: topSelling.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0", children: i + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.image, alt: item.name, className: "w-9 h-9 rounded-lg object-cover shrink-0", onError: (e) => {
              e.currentTarget.src = `https://via.placeholder.com/36x36?text=${encodeURIComponent(item.name.slice(0, 2))}`;
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: item.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                item.totalOrders,
                " orders"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground shrink-0", children: [
              "₹",
              item.price
            ] })
          ] }, item.id)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 12
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          delay: 0.25
        }, className: "bg-card rounded-xl border border-border p-5 shadow-sm lg:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground", children: "Recent Orders" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard/orders", className: "text-xs text-primary font-medium hover:underline", children: "View All" })
          ] }),
          recentOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "No orders yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 text-xs font-medium text-muted-foreground", children: "Order ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 text-xs font-medium text-muted-foreground", children: "Customer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 text-xs font-medium text-muted-foreground", children: "Amount" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 text-xs font-medium text-muted-foreground", children: "Status" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: recentOrders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 font-medium text-foreground", children: order.id }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-muted-foreground", children: order.customerName ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 font-medium text-foreground", children: [
                "₹",
                (Number(order.totalAmount) || 0).toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.orderStatus ?? "new" }) })
            ] }, order.id)) })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [{
        to: "/dashboard/menu",
        icon: Plus,
        label: "Add Food",
        color: "bg-primary/10 text-primary"
      }, {
        to: "/dashboard/inventory",
        icon: Package,
        label: "Update Stock",
        color: "bg-success/10 text-success"
      }, {
        to: "/dashboard/orders",
        icon: Eye,
        label: "View Orders",
        color: "bg-info/10 text-info"
      }, {
        to: "/dashboard/payments",
        icon: CreditCard,
        label: "Payments",
        color: "bg-warning/10 text-warning"
      }].map((action) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: action.to, className: "bg-card rounded-xl border border-border p-4 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3 group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-10 h-10 rounded-lg flex items-center justify-center ${action.color}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(action.icon, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground group-hover:text-primary transition-colors", children: action.label })
      ] }, action.label)) })
    ] })
  ] });
}
export {
  DashboardHome as component
};
