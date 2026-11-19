import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { F as FilterBar, S as SelectFilter } from "./FilterBar-CxATbCOq.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { M as Modal } from "./Modal-BaJQJPEb.mjs";
import { c as categoriesService, C as ConfirmDialog } from "./categories-BXSkMVl5.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { f as foodsService } from "./foods-CuzhxnoT.mjs";
import { z as Loader, a6 as Grid3x3, a7 as List, G as Plus, f as Star, a8 as SquarePen, a0 as Trash2 } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
function MenuPage() {
  const [foods, setFoods] = reactExports.useState([]);
  const [categories, setCategories] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const [catFilter, setCatFilter] = reactExports.useState("");
  const [availFilter, setAvailFilter] = reactExports.useState("");
  const [viewMode, setViewMode] = reactExports.useState("grid");
  const [editItem, setEditItem] = reactExports.useState(null);
  const [showForm, setShowForm] = reactExports.useState(false);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const [isDeleting, setIsDeleting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [foodsData, categoriesData] = await Promise.all([foodsService.getFoods(), categoriesService.getCategories()]);
      setFoods(foodsData);
      setCategories(categoriesData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load data";
      setError(errorMessage);
      console.error("Error fetching data:", err);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const filtered = foods.filter((f) => {
    if (search && !f.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter && f.category !== catFilter) return false;
    if (availFilter === "available" && !f.availability) return false;
    if (availFilter === "unavailable" && f.availability) return false;
    return true;
  });
  const handleSave = async (item) => {
    setIsSubmitting(true);
    try {
      if (editItem) {
        const updated = await foodsService.updateFood(editItem.id, item);
        setFoods((prev) => prev.map((f) => f.id === updated.id ? updated : f));
        toast.success("Food item updated");
      } else {
        const newFood = await foodsService.addFood(item);
        setFoods((prev) => [...prev, newFood]);
        toast.success("Food item added");
      }
      setShowForm(false);
      setEditItem(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to save food";
      toast.error(errorMessage);
      console.error("Error saving food:", err);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      await foodsService.deleteFood(deleteId);
      setFoods((prev) => prev.filter((f) => f.id !== deleteId));
      toast.success("Food item deleted");
      setDeleteId(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to delete food";
      toast.error(errorMessage);
      console.error("Error deleting food:", err);
    } finally {
      setIsDeleting(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Menu Management", subtitle: `${filtered.length} items` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-destructive", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchData, className: "text-sm font-medium text-destructive hover:underline", children: "Retry" })
      ] }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-8 h-8 text-muted-foreground animate-spin mx-auto mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading menu items..." })
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(FilterBar, { searchValue: search, onSearchChange: setSearch, searchPlaceholder: "Search menu items...", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: catFilter, onChange: setCatFilter, placeholder: "All Categories", options: categories.map((c) => ({
              value: c.name,
              label: c.name
            })) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: availFilter, onChange: setAvailFilter, placeholder: "All Status", options: [{
              value: "available",
              label: "Available"
            }, {
              value: "unavailable",
              label: "Unavailable"
            }] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex border border-input rounded-lg overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setViewMode("grid"), className: `w-9 h-9 flex items-center justify-center ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-accent"} transition-colors`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setViewMode("table"), className: `w-9 h-9 flex items-center justify-center ${viewMode === "table" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-accent"} transition-colors`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-4 h-4" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
              setEditItem(null);
              setShowForm(true);
            }, className: "h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              " Add Item"
            ] })
          ] })
        ] }),
        viewMode === "grid" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: filtered.map((food) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden hover:shadow-md transition-shadow group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-40 overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: food.image, alt: food.name, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" }),
            food.bestseller && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3", fill: "currentColor" }),
              " Bestseller"
            ] }),
            !food.availability && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full", children: "Unavailable" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-sm", children: food.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: food.category })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-primary", children: [
                "₹",
                food.price
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-warning fill-warning" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: food.rating }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "· Stock: ",
                  food.stock
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                  setEditItem(food);
                  setShowForm(true);
                }, className: "w-7 h-7 rounded-md hover:bg-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDeleteId(food.id), className: "w-7 h-7 rounded-md hover:bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 text-destructive" }) })
              ] })
            ] })
          ] })
        ] }, food.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/30", children: ["Image", "Name", "Category", "Price", "Stock", "Rating", "Status", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase", children: h }, h)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((food) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50 hover:bg-accent/30 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: food.image, alt: food.name, className: "w-10 h-10 rounded-lg object-cover" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-medium text-foreground", children: food.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-muted-foreground", children: food.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2 font-semibold text-foreground", children: [
              "₹",
              food.price
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: food.stock }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 text-warning fill-warning" }),
              food.rating
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: food.availability ? "active" : "inactive" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
                setEditItem(food);
                setShowForm(true);
              }, className: "w-7 h-7 rounded-md hover:bg-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDeleteId(food.id), className: "w-7 h-7 rounded-md hover:bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 text-destructive" }) })
            ] }) })
          ] }, food.id)) })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: showForm, onClose: () => {
      setShowForm(false);
      setEditItem(null);
    }, title: editItem ? "Edit Food Item" : "Add Food Item", size: "lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FoodForm, { item: editItem, categories, isSubmitting, onSave: handleSave, onCancel: () => {
      setShowForm(false);
      setEditItem(null);
    } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmDialog, { open: !!deleteId, isLoading: isDeleting, onClose: () => setDeleteId(null), onConfirm: handleDelete, title: "Delete Food Item", message: "Are you sure you want to delete this item? This action cannot be undone." })
  ] });
}
function FoodForm({
  item,
  categories,
  isSubmitting,
  onSave,
  onCancel
}) {
  const [form, setForm] = reactExports.useState(item || {
    name: "",
    category: "",
    categoryId: "",
    description: "",
    price: 0,
    stock: 0,
    image: "",
    availability: true,
    bestseller: false,
    rating: 0,
    totalOrders: 0
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };
  const update = (key, value) => setForm((prev) => ({
    ...prev,
    [key]: value
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-foreground mb-1", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.name || "", onChange: (e) => update("name", e.target.value), required: true, className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-foreground mb-1", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.category || "", onChange: (e) => {
          const category = categories.find((c) => c.name === e.target.value);
          setForm((prev) => ({
            ...prev,
            category: e.target.value,
            categoryId: category?.id || ""
          }));
        }, required: true, className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select category" }),
          categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.name, children: c.name }, c.id))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-foreground mb-1", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: form.description || "", onChange: (e) => update("description", e.target.value), rows: 2, className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-foreground mb-1", children: "Price (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: form.price || "", onChange: (e) => update("price", Number(e.target.value)), required: true, className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-foreground mb-1", children: "Stock" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: form.stock || "", onChange: (e) => update("stock", Number(e.target.value)), className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium text-foreground mb-1", children: "Image URL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.image || "", onChange: (e) => update("image", e.target.value), className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: form.availability ?? true, onChange: (e) => update("availability", e.target.checked), className: "w-4 h-4 rounded accent-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Available" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: form.bestseller ?? false, onChange: (e) => update("bestseller", e.target.checked), className: "w-4 h-4 rounded accent-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Bestseller" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onCancel, disabled: isSubmitting, className: "flex-1 h-10 rounded-lg border border-input bg-background text-sm font-medium hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed", children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: isSubmitting, className: "flex-1 h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2", children: isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-4 h-4 animate-spin" }),
        item ? "Updating..." : "Adding..."
      ] }) : `${item ? "Update" : "Add"} Item` })
    ] })
  ] });
}
export {
  MenuPage as component
};
