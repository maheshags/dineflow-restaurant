import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as deliveryService } from "./delivery-BUHJ5j9e.mjs";
import "../_libs/sonner.mjs";
import { t as CircleCheck, M as MapPin, I as IndianRupee } from "../_libs/lucide-react.mjs";
import "./router-C-sAzpgm.mjs";
import "../_libs/tanstack__react-router.mjs";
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
function DeliveryHistory() {
  const [orders, setOrders] = reactExports.useState([]);
  reactExports.useEffect(() => {
    loadOrders();
  }, []);
  const loadOrders = async () => {
    try {
      const data = await deliveryService.getOrders();
      setOrders(data);
    } catch {
      setOrders([]);
    }
  };
  const completed = orders.filter((o) => ["delivered", "completed"].includes(o.orderStatus)).sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl mb-4", children: "Delivery History" }),
    completed.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)] p-8 text-center text-sm text-[oklch(0.65_0.01_260)]", children: "No completed deliveries yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: completed.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)] p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[oklch(0.65_0.01_260)]", children: o.id }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: o.customerName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-[oklch(0.7_0.16_145)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
          " Delivered"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-start gap-1.5 text-xs text-[oklch(0.7_0.01_260)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: o.deliveryAddress })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex justify-between items-center text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(0.65_0.01_260)]", children: new Date(o.updatedAt).toLocaleString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-3 h-3" }),
          o.totalAmount
        ] })
      ] })
    ] }, o.id)) })
  ] });
}
export {
  DeliveryHistory as component
};
