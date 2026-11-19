import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { S as StatCard } from "./StatCard-BlFD9BZW.mjs";
import { F as FilterBar, S as SelectFilter } from "./FilterBar-CxATbCOq.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { z as Loader, P as Package, T as TriangleAlert, a9 as CircleX, _ as Minus, G as Plus } from "../_libs/lucide-react.mjs";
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
const transformInventoryItem = (item) => {
  const stock = item.currentStock || 0;
  const minThreshold = item.minThreshold || 10;
  let status;
  if (stock === 0) {
    status = "out-of-stock";
  } else if (stock <= minThreshold) {
    status = "low-stock";
  } else {
    status = "in-stock";
  }
  return {
    id: item._id,
    foodId: item.foodId || item._id,
    foodName: item.foodName,
    category: item.category,
    currentStock: stock,
    minThreshold,
    status,
    lastUpdated: item.updatedAt || item.lastUpdated || (/* @__PURE__ */ new Date()).toISOString()
  };
};
const inventoryService = {
  /**
   * Fetch all inventory items from the backend
   */
  async getInventory() {
    try {
      const response = await fetch(`${API_BASE_URL}/inventory`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch inventory: ${response.statusText}`);
      }
      const data = await response.json();
      const items = Array.isArray(data) ? data : data.inventory || [];
      return items.map(transformInventoryItem);
    } catch (error) {
      console.error("Error fetching inventory:", error);
      throw error;
    }
  },
  /**
   * Update an inventory item with new stock and/or threshold values
   */
  async updateInventoryItem(id, updateData) {
    try {
      const response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        },
        body: JSON.stringify(updateData)
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update inventory item");
      }
      const data = await response.json();
      return transformInventoryItem(data.inventory || data);
    } catch (error) {
      console.error("Error updating inventory item:", error);
      throw error;
    }
  },
  /**
   * Update only the stock quantity for an inventory item
   * Tries PATCH first, falls back to PUT if not available
   */
  async updateStock(id, stock) {
    try {
      let response;
      try {
        response = await fetch(`${API_BASE_URL}/inventory/${id}/stock`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
          },
          body: JSON.stringify({ stock })
        });
      } catch {
        response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
          },
          body: JSON.stringify({ currentStock: stock })
        });
      }
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update stock");
      }
      const data = await response.json();
      return transformInventoryItem(data.inventory || data);
    } catch (error) {
      console.error("Error updating stock:", error);
      throw error;
    }
  },
  /**
   * Get inventory items that are below the specified threshold
   */
  async getLowStockItems(threshold) {
    try {
      const query = threshold ? `?threshold=${threshold}` : "";
      const response = await fetch(`${API_BASE_URL}/inventory/low-stock${query}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch low stock items: ${response.statusText}`);
      }
      const data = await response.json();
      const items = Array.isArray(data) ? data : data.inventory || [];
      return items.map(transformInventoryItem);
    } catch (error) {
      console.error("Error fetching low stock items:", error);
      throw error;
    }
  }
};
function InventoryPage() {
  const [items, setItems] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("");
  const [isUpdating, setIsUpdating] = reactExports.useState(null);
  reactExports.useEffect(() => {
    fetchInventory();
  }, []);
  const fetchInventory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await inventoryService.getInventory();
      setItems(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch inventory";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };
  const filtered = items.filter((i) => {
    if (search && !i.foodName.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter && i.status !== statusFilter) return false;
    return true;
  });
  const updateStock = async (id, delta) => {
    try {
      setIsUpdating(id);
      const item = items.find((i) => i.id === id);
      if (!item) return;
      const newStock = Math.max(0, item.currentStock + delta);
      const updated = await inventoryService.updateStock(id, newStock);
      setItems((prev) => prev.map((i) => i.id === id ? updated : i));
      toast.success("Stock updated");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update stock";
      toast.error(message);
    } finally {
      setIsUpdating(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Inventory", subtitle: "Manage stock levels" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-destructive", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchInventory, className: "text-sm font-medium text-destructive hover:underline", children: "Retry" })
      ] }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-8 h-8 text-muted-foreground animate-spin mx-auto mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading inventory..." })
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Total Items", value: items.length, icon: Package }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Low Stock", value: items.filter((i) => i.status === "low-stock").length, icon: TriangleAlert, variant: "warning" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Out of Stock", value: items.filter((i) => i.status === "out-of-stock").length, icon: CircleX, variant: "destructive" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FilterBar, { searchValue: search, onSearchChange: setSearch, searchPlaceholder: "Search inventory...", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: statusFilter, onChange: setStatusFilter, placeholder: "All Status", options: [{
          value: "in-stock",
          label: "In Stock"
        }, {
          value: "low-stock",
          label: "Low Stock"
        }, {
          value: "out-of-stock",
          label: "Out of Stock"
        }] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/30", children: ["Item", "Category", "Current Stock", "Min Threshold", "Status", "Last Updated", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase", children: h }, h)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50 hover:bg-accent/30 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: item.foodName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: item.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: item.currentStock }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: item.minThreshold }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: item.status }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: new Date(item.lastUpdated).toLocaleString() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStock(item.id, -5), disabled: isUpdating === item.id, className: "w-7 h-7 rounded-md border border-input hover:bg-accent flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStock(item.id, 5), disabled: isUpdating === item.id, className: "w-7 h-7 rounded-md border border-input hover:bg-accent flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateStock(item.id, 50 - item.currentStock), disabled: isUpdating === item.id, className: "h-7 px-2 rounded-md border border-input hover:bg-accent text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors", children: isUpdating === item.id ? "Updating..." : "Restock" })
            ] }) })
          ] }, item.id)) })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  InventoryPage as component
};
