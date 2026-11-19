import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { F as FilterBar } from "./FilterBar-CxATbCOq.mjs";
import { M as Modal } from "./Modal-BaJQJPEb.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { o as ordersService } from "./orders-D4qPYW8J.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { m as Eye } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
const authHeaders = () => ({
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
});
const customersService = {
  async getCustomers() {
    const usersResponse = await fetch(`${API_BASE_URL}/admin/users`, {
      method: "GET",
      headers: authHeaders()
    });
    if (!usersResponse.ok) {
      const data = await usersResponse.json().catch(() => ({}));
      throw new Error(data.message || "Failed to fetch customers");
    }
    const usersData = await usersResponse.json();
    const users = Array.isArray(usersData) ? usersData : usersData.data || usersData.users || [];
    const orders = await ordersService.getAdminOrders();
    return users.filter((user) => user.role === "user").map((user) => {
      const customerOrders = orders.filter((order) => order.customerId === user._id);
      const deliveredOrders = customerOrders.filter((order) => order.orderStatus === "delivered" || order.orderStatus === "completed");
      const favoriteCounts = /* @__PURE__ */ new Map();
      customerOrders.forEach((order) => {
        order.items.forEach((item) => {
          favoriteCounts.set(item.foodName, (favoriteCounts.get(item.foodName) || 0) + item.quantity);
        });
      });
      const favoriteItems = [...favoriteCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name]) => name);
      const lastOrder = [...customerOrders].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )[0];
      return {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        totalOrders: customerOrders.length,
        totalSpending: deliveredOrders.reduce((sum, order) => sum + order.totalAmount, 0),
        joinedDate: user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "",
        lastOrderDate: lastOrder ? new Date(lastOrder.createdAt).toLocaleDateString() : "No orders",
        status: user.status || "active",
        favoriteItems
      };
    });
  }
};
function CustomersPage() {
  const [customers, setCustomers] = reactExports.useState([]);
  const [search, setSearch] = reactExports.useState("");
  const [selected, setSelected] = reactExports.useState(null);
  reactExports.useEffect(() => {
    loadCustomers();
  }, []);
  const loadCustomers = async () => {
    try {
      const data = await customersService.getCustomers();
      setCustomers(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load customers");
    }
  };
  const filtered = customers.filter((c) => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Customers", subtitle: `${filtered.length} customers` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterBar, { searchValue: search, onSearchChange: setSearch, searchPlaceholder: "Search customers..." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/30", children: ["Name", "Email", "Phone", "Orders", "Total Spent", "Joined", "Status", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase", children: h }, h)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50 hover:bg-accent/30 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: c.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: c.email }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: c.phone }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: c.totalOrders }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-semibold text-foreground", children: [
            "₹",
            c.totalSpending.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: c.joinedDate }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: c.status }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSelected(c), className: "w-8 h-8 rounded-lg hover:bg-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4 text-muted-foreground" }) }) })
        ] }, c.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: !!selected, onClose: () => setSelected(null), title: "Customer Details", size: "lg", children: selected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold", children: selected.name.charAt(0) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground", children: selected.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            selected.email,
            " · ",
            selected.phone
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [{
        label: "Total Orders",
        value: selected.totalOrders
      }, {
        label: "Total Spent",
        value: `₹${selected.totalSpending.toLocaleString()}`
      }, {
        label: "Last Order",
        value: selected.lastOrderDate
      }].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-lg p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: stat.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-foreground", children: stat.value })
      ] }, stat.label)) }),
      selected.favoriteItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "Favorite Items" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: selected.favoriteItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium", children: item }, item)) })
      ] })
    ] }) })
  ] });
}
export {
  CustomersPage as component
};
