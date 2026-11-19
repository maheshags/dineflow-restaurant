import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { S as StatCard } from "./StatCard-BlFD9BZW.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { z as Loader, D as DollarSign, c as ShoppingCart, e as Users, f as Star } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, A as AreaChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Area, B as BarChart, b as Bar, P as PieChart, c as Pie, d as Cell } from "../_libs/recharts.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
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
const analyticsService = {
  /**
   * Get revenue analytics by period (daily/weekly/monthly)
   */
  async getRevenueAnalytics(period = "daily") {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/revenue?period=${period}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch revenue analytics: ${response.statusText}`);
      }
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error("Error fetching revenue analytics:", error);
      throw error;
    }
  },
  /**
   * Get order analytics and order status breakdown
   */
  async getOrderAnalytics() {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/orders`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch order analytics: ${response.statusText}`);
      }
      const data = await response.json();
      return data.data || {};
    } catch (error) {
      console.error("Error fetching order analytics:", error);
      throw error;
    }
  },
  /**
   * Get top selling food items
   */
  async getTopFoods(limit = 5) {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/top-foods?limit=${limit}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch top foods: ${response.statusText}`);
      }
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error("Error fetching top foods:", error);
      throw error;
    }
  },
  /**
   * Get category distribution analytics
   */
  async getCategoryAnalytics() {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/categories`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch category analytics: ${response.statusText}`);
      }
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error("Error fetching category analytics:", error);
      throw error;
    }
  },
  /**
   * Get overall analytics summary (KPI cards)
   */
  async getAnalyticsSummary() {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/summary`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch analytics summary: ${response.statusText}`);
      }
      const data = await response.json();
      return data.data || {};
    } catch (error) {
      console.error("Error fetching analytics summary:", error);
      throw error;
    }
  },
  /**
   * FALLBACK: Generate mock revenue data
   * Used when backend is unavailable
   */
  generateMockRevenueData(period = "daily") {
    if (period === "daily") {
      return [
        { name: "Mon", revenue: 4200, orders: 28 },
        { name: "Tue", revenue: 5100, orders: 34 },
        { name: "Wed", revenue: 4800, orders: 31 },
        { name: "Thu", revenue: 6200, orders: 42 },
        { name: "Fri", revenue: 7800, orders: 52 },
        { name: "Sat", revenue: 9200, orders: 61 },
        { name: "Sun", revenue: 8500, orders: 56 }
      ];
    } else if (period === "monthly") {
      return [
        { name: "Jan", revenue: 125e3, orders: 320 },
        { name: "Feb", revenue: 148e3, orders: 380 },
        { name: "Mar", revenue: 162e3, orders: 420 }
      ];
    }
    return [];
  }
};
const COLORS = ["var(--primary)", "var(--success)", "var(--info)", "var(--warning)", "var(--destructive)"];
function AnalyticsPage() {
  const [period, setPeriod] = reactExports.useState("daily");
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [summary, setSummary] = reactExports.useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    averageRating: 0,
    topFood: ""
  });
  const [revenueData, setRevenueData] = reactExports.useState([]);
  const [topFoods, setTopFoods] = reactExports.useState([]);
  const [categoryData, setCategoryData] = reactExports.useState([]);
  reactExports.useEffect(() => {
    fetchAnalyticsData();
  }, [period]);
  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [summaryData, revenueData2, topFoodsData, categoriesData] = await Promise.all([analyticsService.getAnalyticsSummary(), analyticsService.getRevenueAnalytics(period), analyticsService.getTopFoods(5), analyticsService.getCategoryAnalytics()]);
      setSummary(summaryData);
      setRevenueData(revenueData2);
      setTopFoods(topFoodsData);
      setCategoryData(categoriesData);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch analytics data";
      setError(message);
      toast.error(message);
      console.warn("Using mock analytics data due to API error");
      setRevenueData(analyticsService.generateMockRevenueData(period));
      setSummary({
        totalRevenue: 37e3,
        totalOrders: 35,
        totalCustomers: 8,
        averageRating: 4.2,
        topFood: "Chicken Biryani"
      });
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Analytics", subtitle: "Business insights" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-destructive", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchAnalyticsData, className: "text-sm font-medium text-destructive hover:underline", children: "Retry" })
      ] }),
      loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-8 h-8 text-muted-foreground animate-spin mx-auto mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading analytics..." })
      ] }) }),
      !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Total Revenue", value: `₹${summary.totalRevenue.toLocaleString()}`, icon: DollarSign, change: "+18% from last month", trend: "up", variant: "primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Total Orders", value: summary.totalOrders, icon: ShoppingCart, change: "+12%", trend: "up" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Total Customers", value: summary.totalCustomers, icon: Users, change: "+5 this month", trend: "up", variant: "success" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Avg Rating", value: summary.averageRating, icon: Star, variant: "warning" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 bg-muted rounded-lg p-1 w-fit", children: ["daily", "weekly", "monthly"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setPeriod(p), className: `px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${period === p ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`, children: p }, p)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Revenue Analytics" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AreaChart, { data: revenueData, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "aGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(Area, { type: "monotone", dataKey: "revenue", stroke: "var(--primary)", fill: "url(#aGrad)", strokeWidth: 2 })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Order Volume" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: revenueData, children: [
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "orders", fill: "var(--success)", radius: [6, 6, 0, 0] })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Top Selling Items" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: topFoods, layout: "vertical", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { type: "number", tick: {
                fontSize: 12
              }, stroke: "var(--muted-foreground)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { type: "category", dataKey: "name", tick: {
                fontSize: 11
              }, stroke: "var(--muted-foreground)", width: 100 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
                borderRadius: "8px",
                border: "1px solid var(--border)",
                background: "var(--card)"
              } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "totalOrders", fill: "var(--primary)", radius: [0, 6, 6, 0] })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-display font-semibold text-foreground mb-4", children: "Category Distribution" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 280, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pie, { data: categoryData, dataKey: "value", nameKey: "name", cx: "50%", cy: "50%", innerRadius: 60, outerRadius: 100, paddingAngle: 4, children: categoryData.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: COLORS[i % COLORS.length] }, i)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
                borderRadius: "8px",
                border: "1px solid var(--border)",
                background: "var(--card)"
              } })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-3 mt-2", children: categoryData.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 rounded-full", style: {
                backgroundColor: COLORS[i % COLORS.length]
              } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: d.name })
            ] }, d.name)) })
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  AnalyticsPage as component
};
