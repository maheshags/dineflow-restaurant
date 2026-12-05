import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, O as Outlet, d as useLocation, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-C-sAzpgm.mjs";
import "../_libs/sonner.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { L as LayoutDashboard, c as ShoppingCart, U as UtensilsCrossed, d as Layers, P as Package, e as Users, B as Bike, f as Star, g as CreditCard, h as ChartColumn, i as Settings, j as LogOut, k as ChevronRight, l as ChevronLeft } from "../_libs/lucide-react.mjs";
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
const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/dashboard/orders", icon: ShoppingCart, label: "Orders" },
  { to: "/dashboard/menu", icon: UtensilsCrossed, label: "Menu" },
  { to: "/dashboard/categories", icon: Layers, label: "Categories" },
  { to: "/dashboard/inventory", icon: Package, label: "Inventory" },
  { to: "/dashboard/customers", icon: Users, label: "Customers" },
  { to: "/dashboard/delivery", icon: Bike, label: "Delivery Team" },
  { to: "/dashboard/reviews", icon: Star, label: "Reviews" },
  { to: "/dashboard/payments", icon: CreditCard, label: "Payments" },
  { to: "/dashboard/analytics", icon: ChartColumn, label: "Analytics" },
  { to: "/dashboard/settings", icon: Settings, label: "Settings" }
];
function AppSidebar() {
  const [collapsed, setCollapsed] = reactExports.useState(false);
  const location = useLocation();
  const { logout } = useAuth();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.aside,
    {
      animate: { width: collapsed ? 72 : 260 },
      transition: { duration: 0.2, ease: "easeInOut" },
      className: "relative flex flex-col bg-sidebar-bg border-r border-sidebar-border h-screen sticky top-0 overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 h-16 border-b border-sidebar-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0", children: "S" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              initial: { opacity: 0, width: 0 },
              animate: { opacity: 1, width: "auto" },
              exit: { opacity: 0, width: 0 },
              className: "font-display font-bold text-sidebar-foreground whitespace-nowrap overflow-hidden",
              children: "Spice Garden"
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin", children: navItems.map((item) => {
          const isActive = location.pathname === item.to || item.to !== "/dashboard" && location.pathname.startsWith(item.to);
          const isExactDashboard = item.to === "/dashboard" && location.pathname === "/dashboard";
          const active = item.to === "/dashboard" ? isExactDashboard : isActive;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: item.to,
              className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
                ${active ? "bg-primary text-primary-foreground shadow-md" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "w-5 h-5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.span,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    className: "whitespace-nowrap overflow-hidden",
                    children: item.label
                  }
                ) })
              ]
            },
            item.to
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: logout,
            className: "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-destructive/20 hover:text-destructive transition-colors w-full",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-5 h-5 shrink-0" }),
              !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Logout" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => setCollapsed(!collapsed),
            className: "absolute top-20 -right-3 w-6 h-6 rounded-full bg-card border border-border shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors z-10",
            children: collapsed ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-3 h-3" })
          }
        )
      ]
    }
  );
}
function DashboardLayout() {
  const {
    isAdmin
  } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!isAdmin) {
      navigate({
        to: "/"
      });
    }
  }, [isAdmin, navigate]);
  if (!isAdmin) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen w-full bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AppSidebar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 flex flex-col min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
  ] });
}
export {
  DashboardLayout as component
};
