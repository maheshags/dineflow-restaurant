import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { F as FilterBar, S as SelectFilter } from "./FilterBar-CxATbCOq.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { M as Modal } from "./Modal-BaJQJPEb.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { d as deliveryTeamService } from "./delivery-team-Bb71LN3P.mjs";
import { o as ordersService } from "./orders-D4qPYW8J.mjs";
import { B as Bike, $ as ShieldCheck, G as Plus, v as Phone, J as Mail, f as Star, aa as Pencil, a0 as Trash2 } from "../_libs/lucide-react.mjs";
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
const blank = {
  name: "",
  email: "",
  phone: "",
  password: "",
  vehicle: "",
  status: "active"
};
function DeliveryTeamPage() {
  const [deliveryPersons, setDeliveryPersons] = reactExports.useState([]);
  const [orders, setOrders] = reactExports.useState([]);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(blank);
  reactExports.useEffect(() => {
    loadData();
  }, []);
  const loadData = async () => {
    try {
      const [teamData, ordersData] = await Promise.all([deliveryTeamService.getDeliveryPersons(), ordersService.getAdminOrders()]);
      setDeliveryPersons(teamData);
      setOrders(ordersData);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load delivery team");
    }
  };
  const filtered = deliveryPersons.filter((d) => {
    if (statusFilter && d.status !== statusFilter) return false;
    if (search) {
      const s = search.toLowerCase();
      return d.name.toLowerCase().includes(s) || d.phone.includes(s) || d.email.toLowerCase().includes(s);
    }
    return true;
  });
  const active = deliveryPersons.filter((d) => d.status === "active");
  const activeAssignments = (id) => orders.filter((o) => o.deliveryPersonId === id && !["delivered", "completed", "cancelled"].includes(o.orderStatus)).length;
  const openAdd = () => {
    setEditing(null);
    setForm(blank);
    setOpen(true);
  };
  const openEdit = (d) => {
    setEditing(d);
    setForm({
      name: d.name,
      email: d.email,
      phone: d.phone,
      password: d.password,
      vehicle: d.vehicle,
      status: d.status
    });
    setOpen(true);
  };
  const submit = async () => {
    if (!form.name || !form.email || !form.phone || !editing && !form.password) {
      toast.error("Name, email, phone and password are required");
      return;
    }
    try {
      if (editing) {
        const updated = await deliveryTeamService.updateDeliveryPerson(editing.id, form);
        setDeliveryPersons((prev) => prev.map((d) => d.id === editing.id ? updated : d));
        toast.success("Delivery person updated");
      } else {
        const added = await deliveryTeamService.addDeliveryPerson(form);
        setDeliveryPersons((prev) => [added, ...prev]);
        toast.success("Delivery person added");
      }
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save delivery person");
    }
  };
  const remove = async (d) => {
    if (activeAssignments(d.id) > 0) {
      toast.error("Cannot remove — has active orders assigned");
      return;
    }
    try {
      await deliveryTeamService.deleteDeliveryPerson(d.id);
      setDeliveryPersons((prev) => prev.filter((person) => person.id !== d.id));
      toast.success("Removed");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to remove delivery person");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Delivery Team", subtitle: `${deliveryPersons.length} members · ${active.length} active` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: "Total Members", value: deliveryPersons.length, icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-5 h-5" }), tone: "default" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: "Active", value: active.length, icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5" }), tone: "success" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: "On Delivery", value: orders.filter((o) => o.orderStatus === "out-for-delivery").length, icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-5 h-5" }), tone: "warning" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: "Delivered Today", value: orders.filter((o) => o.orderStatus === "delivered" || o.orderStatus === "completed").length, icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5" }), tone: "info" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FilterBar, { searchValue: search, onSearchChange: setSearch, searchPlaceholder: "Search by name, phone, email...", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: statusFilter, onChange: setStatusFilter, placeholder: "All Status", options: [{
          value: "active",
          label: "Active"
        }, {
          value: "inactive",
          label: "Inactive"
        }] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: openAdd, className: "h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          " Add Delivery Person"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground", children: "All Delivery Persons" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/30", children: ["Person", "Contact", "Vehicle", "Active Orders", "Deliveries", "Rating", "Status", "Actions"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider", children: h }, h)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            filtered.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50 hover:bg-accent/30 transition-colors", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center font-semibold", children: d.name.split(" ").map((n) => n[0]).slice(0, 2).join("") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: d.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "Joined ",
                    new Date(d.joinedDate).toLocaleDateString()
                  ] })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
                  " ",
                  d.phone
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3 h-3" }),
                  " ",
                  d.email
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: d.vehicle }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground", children: activeAssignments(d.id) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: d.totalDeliveries }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-warning", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-warning" }),
                " ",
                d.rating.toFixed(1)
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: d.status }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => openEdit(d), className: "w-8 h-8 rounded-lg hover:bg-accent flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(d), className: "w-8 h-8 rounded-lg hover:bg-destructive/10 flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4 text-destructive" }) })
              ] }) })
            ] }, d.id)),
            filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "px-4 py-8 text-center text-sm text-muted-foreground", children: "No delivery persons found" }) })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-success" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground", children: "Active Delivery Persons" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: [
          active.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border p-4 hover:border-primary/40 transition-colors", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center font-semibold text-lg", children: d.name.split(" ").map((n) => n[0]).slice(0, 2).join("") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground truncate", children: d.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: d.vehicle })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-warning text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-warning" }),
                " ",
                d.rating.toFixed(1)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-2 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Active" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: activeAssignments(d.id) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-2 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Total" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: d.totalDeliveries })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-1.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
              " ",
              d.phone
            ] })
          ] }, d.id)),
          active.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "col-span-full text-sm text-muted-foreground text-center py-6", children: "No active delivery persons." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Modal, { open, onClose: () => setOpen(false), title: editing ? "Edit Delivery Person" : "Add Delivery Person", size: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full Name", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.name, onChange: (e) => setForm({
        ...form,
        name: e.target.value
      }), className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Phone", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.phone, onChange: (e) => setForm({
          ...form,
          phone: e.target.value
        }), className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Password (used for delivery app login)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.password, onChange: (e) => setForm({
        ...form,
        password: e.target.value
      }), className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Vehicle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.vehicle, onChange: (e) => setForm({
        ...form,
        vehicle: e.target.value
      }), placeholder: "Bike — KA01 AB 1234", className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Status", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.status, onChange: (e) => setForm({
        ...form,
        status: e.target.value
      }), className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "active", children: "Active" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "inactive", children: "Inactive" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(false), className: "h-10 px-4 rounded-lg border border-input text-sm font-medium hover:bg-accent", children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: submit, className: "h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90", children: editing ? "Save Changes" : "Add Person" })
      ] })
    ] }) })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs font-medium text-muted-foreground mb-1 block", children: label }),
    children
  ] });
}
function KpiCard({
  label,
  value,
  icon,
  tone
}) {
  const map = {
    default: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    info: "bg-info/10 text-info"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 flex items-center gap-3 shadow-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-10 h-10 rounded-lg flex items-center justify-center ${map[tone]}`, children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground", children: value })
    ] })
  ] });
}
export {
  DeliveryTeamPage as component
};
