import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useLocation, N as Navigate, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { C as CartProvider, u as useCart } from "./use-cart-o_Tay7KD.mjs";
import { U as UserAuthProvider, u as useUserAuth } from "./use-user-auth-D_pd2rsW.mjs";
import { H as House, U as UtensilsCrossed, S as ShoppingBag, C as ClipboardList, a as User } from "../_libs/lucide-react.mjs";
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
function UserLayout() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(UserAuthProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CartProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserShell, {}) }) });
}
const PUBLIC_PATHS = ["/user/login", "/user/loading"];
function UserShell() {
  const location = useLocation();
  const {
    isAuthed
  } = useUserAuth();
  const isPublic = PUBLIC_PATHS.includes(location.pathname);
  if (!isAuthed && !isPublic) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/user/login" });
  }
  if (isPublic) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[100dvh] bg-[oklch(0.16_0.012_260)] text-[oklch(0.95_0.005_260)] flex justify-center font-body", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[480px] min-h-[100dvh] bg-[oklch(0.18_0.012_260)] relative flex flex-col shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
  ] }) });
}
const tabs = [{
  to: "/user",
  label: "Home",
  icon: House,
  exact: true
}, {
  to: "/user/menu",
  label: "Menu",
  icon: UtensilsCrossed,
  exact: false
}, {
  to: "/user/cart",
  label: "Cart",
  icon: ShoppingBag,
  exact: false,
  isCart: true
}, {
  to: "/user/orders",
  label: "Orders",
  icon: ClipboardList,
  exact: false
}, {
  to: "/user/profile",
  label: "Profile",
  icon: User,
  exact: false
}];
function BottomNav() {
  const location = useLocation();
  const {
    totalItems
  } = useCart();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-[oklch(0.20_0.012_260)] border-t border-[oklch(0.28_0.012_260)] backdrop-blur-xl z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-around px-2 pt-2 pb-3 safe-bottom", children: tabs.map((tab) => {
    const isActive = tab.exact ? location.pathname === tab.to : location.pathname.startsWith(tab.to);
    const Icon = tab.icon;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: tab.to, className: "flex flex-col items-center gap-1 py-1 px-3 relative min-w-[56px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layoutId: "nav-pill", className: "absolute -inset-2 bg-primary/15 rounded-2xl", transition: {
          type: "spring",
          stiffness: 400,
          damping: 30
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 relative z-10 transition-colors ${isActive ? "text-primary" : "text-[oklch(0.6_0.01_260)]"}` }),
        tab.isCart && totalItems > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1.5 -right-2 z-20 bg-primary text-primary-foreground text-[10px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1", children: totalItems })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] font-medium relative z-10 ${isActive ? "text-primary" : "text-[oklch(0.6_0.01_260)]"}`, children: tab.label })
    ] }, tab.to);
  }) }) });
}
export {
  UserLayout as component
};
