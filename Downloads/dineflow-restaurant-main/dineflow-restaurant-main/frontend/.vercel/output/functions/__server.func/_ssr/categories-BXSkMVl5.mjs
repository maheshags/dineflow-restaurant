import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { M as Modal } from "./Modal-BaJQJPEb.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { T as TriangleAlert } from "../_libs/lucide-react.mjs";
function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = "Delete", variant = "destructive", isLoading = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open, onClose, title, size: "sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-12 h-12 rounded-full flex items-center justify-center mb-4 ${variant === "destructive" ? "bg-destructive/10" : "bg-primary/10"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: `w-6 h-6 ${variant === "destructive" ? "text-destructive" : "text-primary"}` }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: message }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6 w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, disabled: isLoading, className: "flex-1 h-10 rounded-lg border border-input bg-background text-sm font-medium hover:bg-accent transition-colors disabled:opacity-50", children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            onConfirm();
            if (!isLoading) onClose();
          },
          disabled: isLoading,
          className: `flex-1 h-10 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${variant === "destructive" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`,
          children: isLoading ? "Deleting..." : confirmLabel
        }
      )
    ] })
  ] }) });
}
const getDataArray = (data) => {
  if (Array.isArray(data)) return data;
  return data?.data || data?.categories || [];
};
const getDataObject = (data) => data?.data || data?.category || data;
const transformCategory = (category) => {
  return {
    id: category._id,
    name: category.name,
    description: category.description,
    image: category.image || "📦",
    active: category.active !== false && category.status !== false,
    itemCount: category.itemCount || 0,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt
  };
};
const transformCategoryToBackend = (category) => ({
  name: category.name,
  description: category.description,
  image: category.image,
  active: category.active !== false
});
const categoriesService = {
  // Get all categories
  async getCategories() {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch categories: ${response.statusText}`);
      }
      const data = await response.json();
      const categories = getDataArray(data);
      return categories.map(transformCategory);
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },
  // Add new category
  async addCategory(categoryData) {
    try {
      const payload = transformCategoryToBackend(categoryData);
      const response = await fetch(`${API_BASE_URL}/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to add category");
      }
      const data = await response.json();
      return transformCategory(getDataObject(data));
    } catch (error) {
      console.error("Error adding category:", error);
      throw error;
    }
  },
  // Update category
  async updateCategory(id, categoryData) {
    try {
      const payload = transformCategoryToBackend(categoryData);
      const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update category");
      }
      const data = await response.json();
      return transformCategory(getDataObject(data));
    } catch (error) {
      console.error("Error updating category:", error);
      throw error;
    }
  },
  // Delete category
  async deleteCategory(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete category");
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      throw error;
    }
  }
};
export {
  ConfirmDialog as C,
  categoriesService as c
};
