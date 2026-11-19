import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { u as useDeliveryAuth } from "./use-delivery-auth-DxgwTDpm.mjs";
import { d as deliveryService } from "./delivery-BUHJ5j9e.mjs";
import "../_libs/sonner.mjs";
import { f as Star, v as Phone, J as Mail, B as Bike, $ as ShieldCheck, j as LogOut } from "../_libs/lucide-react.mjs";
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
function DeliveryProfile() {
  const {
    user,
    signOut
  } = useDeliveryAuth();
  const navigate = useNavigate();
  const [me, setMe] = reactExports.useState(user);
  const [orders, setOrders] = reactExports.useState([]);
  reactExports.useEffect(() => {
    loadData();
  }, []);
  const loadData = async () => {
    try {
      const [profile, assignedOrders] = await Promise.all([deliveryService.getProfile(), deliveryService.getOrders()]);
      setMe(profile);
      setOrders(assignedOrders);
    } catch {
      setMe(user);
    }
  };
  if (!me) return null;
  const done = orders.filter((o) => ["delivered", "completed"].includes(o.orderStatus)).length;
  const active = orders.filter((o) => !["delivered", "completed", "cancelled"].includes(o.orderStatus)).length;
  const onLogout = () => {
    signOut();
    navigate({
      to: "/delivery/login"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-gradient-to-br from-primary/25 to-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)] p-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full mx-auto bg-primary/30 text-primary flex items-center justify-center text-2xl font-bold", children: me.name.split(" ").map((n) => n[0]).slice(0, 2).join("") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-display font-bold text-lg", children: me.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[oklch(0.7_0.01_260)]", children: me.vehicle }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 inline-flex items-center gap-1 text-xs text-[oklch(0.85_0.15_75)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-[oklch(0.85_0.15_75)]" }),
        " ",
        me.rating.toFixed(1),
        " rating"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Total", value: me.totalDeliveries || done }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Done", value: done }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Active", value: active })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 rounded-2xl bg-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)] divide-y divide-[oklch(0.26_0.015_260)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-primary" }), label: "Phone", value: me.phone }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 text-primary" }), label: "Email", value: me.email }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-4 h-4 text-primary" }), label: "Vehicle", value: me.vehicle }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-primary" }), label: "Status", value: me.status })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onLogout, className: "mt-6 w-full h-12 rounded-xl bg-destructive/15 text-destructive font-semibold text-sm flex items-center justify-center gap-2 hover:bg-destructive/25 transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
      " Sign Out"
    ] })
  ] });
}
function Stat({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)] p-3 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.65_0.01_260)] uppercase tracking-wider", children: label })
  ] });
}
function Row({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-[oklch(0.18_0.012_260)] flex items-center justify-center", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-[oklch(0.6_0.01_260)]", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.92_0.005_260)] capitalize truncate", children: value })
    ] })
  ] });
}
export {
  DeliveryProfile as component
};
