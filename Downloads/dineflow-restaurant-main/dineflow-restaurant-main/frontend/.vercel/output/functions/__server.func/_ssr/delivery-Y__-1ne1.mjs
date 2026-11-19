import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useLocation, N as Navigate, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { D as DeliveryAuthProvider, u as useDeliveryAuth } from "./use-delivery-auth-DxgwTDpm.mjs";
import { u as useDeliveryNotifications } from "./use-notifications-BWieSO1u.mjs";
import "../_libs/sonner.mjs";
import { H as House, b as History, a as User } from "../_libs/lucide-react.mjs";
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
import "./delivery-BUHJ5j9e.mjs";
import "./router-C-sAzpgm.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function DeliveryLayout() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DeliveryAuthProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeliveryShell, {}) });
}
const PUBLIC_PATHS = ["/delivery/login"];
function DeliveryShell() {
  const location = useLocation();
  const {
    isAuthed,
    personId
  } = useDeliveryAuth();
  const isPublic = PUBLIC_PATHS.includes(location.pathname);
  useDeliveryNotifications(personId, isAuthed && !isPublic);
  if (!isAuthed && !isPublic) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/delivery/login" });
  }
  if (isPublic) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[#0A0A0A] text-white flex justify-center font-body", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[480px] min-h-screen bg-[#0A0A0A] relative flex flex-col shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
  ] }) });
}
const tabs = [{
  to: "/delivery",
  label: "Home",
  icon: House,
  exact: true
}, {
  to: "/delivery/history",
  label: "History",
  icon: History,
  exact: false
}, {
  to: "/delivery/profile",
  label: "Profile",
  icon: User,
  exact: false
}];
function BottomNav() {
  const location = useLocation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/5 border-t border-white/10 backdrop-blur-xl z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-around px-2 pt-2 pb-3 safe-bottom", children: tabs.map((tab) => {
    const isActive = tab.exact ? location.pathname === tab.to : location.pathname.startsWith(tab.to);
    const Icon = tab.icon;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: tab.to, className: "flex flex-col items-center gap-1 py-1 px-3 relative min-w-[56px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { layoutId: "nav-pill-delivery", className: "absolute -inset-2 bg-primary/15 rounded-2xl", transition: {
          type: "spring",
          stiffness: 400,
          damping: 30
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 relative z-10 transition-colors ${isActive ? "text-primary" : "text-white/50"}` })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] font-medium relative z-10 ${isActive ? "text-primary" : "text-white/50"}`, children: tab.label })
    ] }, tab.to);
  }) }) });
}
export {
  DeliveryLayout as component
};
