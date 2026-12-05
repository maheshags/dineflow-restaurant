import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { M as Modal } from "./Modal-BaJQJPEb.mjs";
import { C as ConfirmDialog, c as categoriesService } from "./categories-BXSkMVl5.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { G as Plus, a8 as SquarePen, a0 as Trash2 } from "../_libs/lucide-react.mjs";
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
function CategoriesPage() {
  const [cats, setCats] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editItem, setEditItem] = reactExports.useState(null);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const [isDeleting, setIsDeleting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await categoriesService.getCategories();
        setCats(data);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to fetch categories";
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);
  const handleSave = async (cat) => {
    try {
      setIsSaving(true);
      if (editItem) {
        const updated = await categoriesService.updateCategory(editItem.id, cat);
        setCats((prev) => prev.map((c) => c.id === editItem.id ? updated : c));
        toast.success("Category updated");
      } else {
        const added = await categoriesService.addCategory(cat);
        setCats((prev) => [...prev, added]);
        toast.success("Category added");
      }
      setShowForm(false);
      setEditItem(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save category";
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };
  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      setIsDeleting(true);
      await categoriesService.deleteCategory(deleteId);
      setCats((prev) => prev.filter((c) => c.id !== deleteId));
      setDeleteId(null);
      toast.success("Category deleted");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete category";
      toast.error(message);
    } finally {
      setIsDeleting(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Categories", subtitle: `${cats.length} categories` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
        setEditItem(null);
        setShowForm(true);
      }, className: "h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
        " Add Category"
      ] }) }),
      loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading categories..." })
      ] }) }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-destructive font-medium", children: [
        "Error: ",
        error
      ] }) }),
      !loading && cats.length === 0 && !error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No categories yet. Create one to get started." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: cats.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { image: cat.image, name: cat.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: cat.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: cat.description })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: cat.active ? "active" : "inactive" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-4 pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            cat.itemCount,
            " items"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
              setEditItem(cat);
              setShowForm(true);
            }, className: "w-7 h-7 rounded-md hover:bg-accent flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setDeleteId(cat.id), className: "w-7 h-7 rounded-md hover:bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 text-destructive" }) })
          ] })
        ] })
      ] }, cat.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open: showForm, onClose: () => {
      setShowForm(false);
      setEditItem(null);
    }, title: editItem ? "Edit Category" : "Add Category", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryForm, { item: editItem, onSave: handleSave, onCancel: () => {
      setShowForm(false);
      setEditItem(null);
    }, isSaving }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmDialog, { open: !!deleteId, onClose: () => setDeleteId(null), onConfirm: handleDelete, title: "Delete Category", message: "Are you sure? All items in this category may need reassignment.", isLoading: isDeleting })
  ] });
}
function CategoryForm({
  item,
  onSave,
  onCancel,
  isSaving
}) {
  const [form, setForm] = reactExports.useState(item || {
    name: "",
    description: "",
    image: "📦",
    active: true,
    itemCount: 0
  });
  const update = (k, v) => setForm((p) => ({
    ...p,
    [k]: v
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
    e.preventDefault();
    onSave(form);
  }, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium mb-1", children: "Name" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.name || "", onChange: (e) => update("name", e.target.value), required: true, disabled: isSaving, className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 disabled:opacity-50" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium mb-1", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: form.description || "", onChange: (e) => update("description", e.target.value), rows: 2, disabled: isSaving, className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none disabled:opacity-50" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium mb-1", children: "Emoji/Icon or Image URL" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.image || "", onChange: (e) => update("image", e.target.value), disabled: isSaving, className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 disabled:opacity-50" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: form.active ?? true, onChange: (e) => update("active", e.target.checked), disabled: isSaving, className: "w-4 h-4 rounded accent-primary disabled:opacity-50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Active" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onCancel, disabled: isSaving, className: "flex-1 h-10 rounded-lg border border-input bg-background text-sm font-medium hover:bg-accent transition-colors disabled:opacity-50", children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: isSaving, className: "flex-1 h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50", children: isSaving ? "Saving..." : item ? "Update" : "Add" })
    ] })
  ] });
}
function CategoryIcon({
  image,
  name
}) {
  const value = image?.trim();
  const isUrl = !!value && /^https?:\/\//i.test(value);
  if (isUrl) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: value, alt: name, className: "w-12 h-12 rounded-lg object-cover border border-border bg-muted shrink-0", loading: "lazy" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-3xl shrink-0", children: value || "📦" });
}
export {
  CategoriesPage as component
};
