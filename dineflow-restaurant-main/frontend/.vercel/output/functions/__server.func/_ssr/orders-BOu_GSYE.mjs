import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { F as FilterBar, S as SelectFilter } from "./FilterBar-CxATbCOq.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { M as Modal } from "./Modal-BaJQJPEb.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { o as ordersService } from "./orders-D4qPYW8J.mjs";
import { d as deliveryTeamService } from "./delivery-team-Bb71LN3P.mjs";
import { z as Loader, B as Bike, m as Eye, M as MapPin, k as ChevronRight } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
const dineInFlow = ["pending", "accepted", "preparing", "ready", "completed"];
const deliveryFlow = ["pending", "accepted", "preparing", "ready", "assigned", "picked", "out-for-delivery", "delivered"];
function OrdersPage() {
  const [orders, setOrders] = reactExports.useState([]);
  const [deliveryPersons, setDeliveryPersons] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("");
  const [paymentFilter, setPaymentFilter] = reactExports.useState("");
  const [selectedOrder, setSelectedOrder] = reactExports.useState(null);
  const [assignFor, setAssignFor] = reactExports.useState(null);
  const [chosenDp, setChosenDp] = reactExports.useState("");
  const [isUpdating, setIsUpdating] = reactExports.useState(false);
  reactExports.useEffect(() => {
    loadData();
  }, []);
  const loadData = async () => {
    try {
      setLoading(true);
      const [ordersData, teamData] = await Promise.all([ordersService.getAdminOrders(), deliveryTeamService.getDeliveryPersons()]);
      setOrders(ordersData);
      setDeliveryPersons(teamData);
    } catch (err) {
      console.error("Error loading data:", err);
      toast.error("Failed to load orders and delivery team");
    } finally {
      setLoading(false);
    }
  };
  const reselectFromList = (id) => orders.find((o) => o.id === id) ?? null;
  const currentSelected = selectedOrder ? reselectFromList(selectedOrder.id) : null;
  const filtered = orders.filter((o) => {
    if (search && !o.id.toLowerCase().includes(search.toLowerCase()) && !o.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter && o.orderStatus !== statusFilter) return false;
    if (paymentFilter && o.paymentStatus !== paymentFilter) return false;
    return true;
  });
  const moveStatus = async (order, status) => {
    try {
      setIsUpdating(true);
      const updated = await ordersService.updateOrderStatus(order.id, status);
      setOrders((prev) => prev.map((o) => o.id === updated.id ? updated : o));
      toast.success(`Order moved to ${status}`);
    } catch (err) {
      toast.error("Failed to update order status");
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };
  const openAssign = (order) => {
    setAssignFor(order);
    setChosenDp("");
  };
  const confirmAssign = async () => {
    if (!assignFor || !chosenDp) {
      toast.error("Pick a delivery person");
      return;
    }
    try {
      setIsUpdating(true);
      const updated = await ordersService.assignDeliveryPerson(assignFor.id, chosenDp);
      setOrders((prev) => prev.map((o) => o.id === updated.id ? updated : o));
      toast.success("Order assigned to delivery person");
      setAssignFor(null);
      setSelectedOrder(null);
    } catch (err) {
      toast.error("Failed to assign delivery person");
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };
  const flowFor = (o) => o.diningType === "delivery" ? deliveryFlow : dineInFlow;
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-8 h-8 animate-spin text-primary" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Orders", subtitle: `${filtered.length} orders` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(FilterBar, { searchValue: search, onSearchChange: setSearch, searchPlaceholder: "Search by order ID or customer...", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: statusFilter, onChange: setStatusFilter, placeholder: "All Status", options: [{
          value: "pending",
          label: "Pending"
        }, {
          value: "accepted",
          label: "Accepted"
        }, {
          value: "preparing",
          label: "Preparing"
        }, {
          value: "ready",
          label: "Ready"
        }, {
          value: "assigned",
          label: "Assigned"
        }, {
          value: "picked",
          label: "Picked"
        }, {
          value: "out-for-delivery",
          label: "Out for Delivery"
        }, {
          value: "delivered",
          label: "Delivered"
        }, {
          value: "completed",
          label: "Completed"
        }, {
          value: "cancelled",
          label: "Cancelled"
        }] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: paymentFilter, onChange: setPaymentFilter, placeholder: "All Payment", options: [{
          value: "paid",
          label: "Paid"
        }, {
          value: "pending",
          label: "Pending"
        }, {
          value: "failed",
          label: "Failed"
        }, {
          value: "refunded",
          label: "Refunded"
        }] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/30", children: ["Order ID", "Customer", "Type", "Items", "Amount", "Pay Status", "Order Status", "Delivery", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider", children: h }, h)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50 hover:bg-accent/30 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: order.id.slice(-6) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: order.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground capitalize", children: order.diningType }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: order.items.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-semibold text-foreground", children: [
            "₹",
            order.totalAmount
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.paymentStatus }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.orderStatus }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", children: order.diningType === "delivery" ? order.deliveryPersonName ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-3 h-3 text-primary" }),
            order.deliveryPersonName
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Unassigned" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "—" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSelectedOrder(order), className: "w-8 h-8 rounded-lg hover:bg-accent flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4 text-muted-foreground" }) }),
            order.diningType === "delivery" && !order.deliveryPersonId && order.orderStatus !== "cancelled" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => openAssign(order), className: "h-8 px-2.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-3 h-3" }),
              " Assign"
            ] })
          ] }) })
        ] }, order.id)) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!currentSelected, onClose: () => setSelectedOrder(null), title: `Order ${currentSelected?.id.slice(-6) || ""}`, size: "lg", children: currentSelected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Customer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: currentSelected.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: currentSelected.customerPhone })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground capitalize", children: currentSelected.diningType })
        ] })
      ] }),
      currentSelected.deliveryAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-info/5 border border-info/20 rounded-lg p-3 flex items-start gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-info mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Delivery Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: currentSelected.deliveryAddress })
        ] })
      ] }),
      currentSelected.deliveryPersonName && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-lg p-3 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground", children: [
          "Assigned to ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: currentSelected.deliveryPersonName })
        ] })
      ] }),
      currentSelected.notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-warning/5 border border-warning/20 rounded-lg p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: currentSelected.notes })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "Items" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          currentSelected.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center bg-muted/30 rounded-lg px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground", children: [
              item.foodName,
              " × ",
              item.quantity
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground", children: [
              "₹",
              item.price * item.quantity
            ] })
          ] }, i)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-bold text-primary", children: [
              "₹",
              currentSelected.totalAmount
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Order Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: flowFor(currentSelected).map((s, i) => {
          const flow = flowFor(currentSelected);
          const idx = flow.indexOf(currentSelected.orderStatus);
          const active = i <= idx && currentSelected.orderStatus !== "cancelled";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-2 flex-1 rounded-full ${active ? "bg-primary" : "bg-muted"}` }),
            i < flow.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 text-muted-foreground shrink-0" })
          ] }, s);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between mt-1", children: flowFor(currentSelected).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground capitalize", children: s.replace(/-/g, " ") }, s)) })
      ] }),
      !["delivered", "completed", "cancelled"].includes(currentSelected.orderStatus) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => moveStatus(currentSelected, "cancelled"), disabled: isUpdating, className: "h-9 px-4 rounded-lg border border-destructive text-destructive text-sm font-medium hover:bg-destructive/10 transition-colors disabled:opacity-50", children: "Cancel" }),
        currentSelected.diningType === "delivery" && currentSelected.orderStatus === "accepted" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => moveStatus(currentSelected, "preparing"), disabled: isUpdating, className: "h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50", children: "Move to preparing" }),
        currentSelected.diningType === "delivery" && (currentSelected.orderStatus === "pending" || currentSelected.orderStatus === "preparing" || currentSelected.orderStatus === "ready") && !currentSelected.deliveryPersonId && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => openAssign(currentSelected), className: "h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-4 h-4" }),
          " Assign to Delivery"
        ] }),
        currentSelected.diningType !== "delivery" && (() => {
          const flow = flowFor(currentSelected);
          const idx = flow.indexOf(currentSelected.orderStatus);
          if (idx >= 0 && idx < flow.length - 1) {
            const next = flow[idx + 1];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => moveStatus(currentSelected, next), disabled: isUpdating, className: "h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50", children: [
              "Move to ",
              next.replace(/-/g, " ")
            ] });
          }
          return null;
        })()
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!assignFor, onClose: () => setAssignFor(null), title: `Assign ${assignFor?.id.slice(-6) ?? ""} to Delivery Person`, size: "md", children: assignFor && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      assignFor.deliveryAddress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-info/5 border border-info/20 rounded-lg p-3 flex items-start gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-info mt-0.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: assignFor.deliveryAddress })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 max-h-[320px] overflow-y-auto scrollbar-thin", children: [
        deliveryPersons.filter((d) => d.status === "active").map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors
                    ${chosenDp === d.id ? "border-primary bg-primary/5" : "border-border hover:bg-accent/30"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "radio", name: "dp", checked: chosenDp === d.id, onChange: () => setChosenDp(d.id), className: "accent-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center font-semibold", children: d.name.split(" ").map((n) => n[0]).slice(0, 2).join("") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: d.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: d.phone })
          ] })
        ] }, d.id)),
        deliveryPersons.filter((d) => d.status === "active").length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "No active delivery persons. Add one in Delivery Team." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAssignFor(null), className: "h-10 px-4 rounded-lg border border-input text-sm font-medium hover:bg-accent", children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: confirmAssign, disabled: isUpdating, className: "h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-50", children: isUpdating ? /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-4 h-4 animate-spin" }) : "Dispatch Order" })
      ] })
    ] }) })
  ] });
}
export {
  OrdersPage as component
};
