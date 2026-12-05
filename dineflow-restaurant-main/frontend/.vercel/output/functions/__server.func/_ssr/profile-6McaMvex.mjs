import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { n as LoaderCircle, p as CircleAlert, O as ArrowLeft, Q as Award, R as Pen, M as MapPin, V as Save, W as Key, k as ChevronRight, j as LogOut } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function UserProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = reactExports.useState(null);
  const [dashboard, setDashboard] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [editForm, setEditForm] = reactExports.useState({
    name: "",
    phone: "",
    address: ""
  });
  const [savingProfile, setSavingProfile] = reactExports.useState(false);
  const [isChangingPass, setIsChangingPass] = reactExports.useState(false);
  const [passForm, setPassForm] = reactExports.useState({
    oldPassword: "",
    newPassword: ""
  });
  const [savingPass, setSavingPass] = reactExports.useState(false);
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate({
          to: "/user/login"
        });
        return;
      }
      const [profileRes, dashRes] = await Promise.all([fetch(`${API_BASE_URL}/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }), fetch(`${API_BASE_URL}/user/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })]);
      const pData = await profileRes.json();
      const dData = await dashRes.json();
      if (!profileRes.ok) throw new Error(pData.message || "Error fetching profile");
      setProfile(pData.data);
      setDashboard(dData.data);
      setEditForm({
        name: pData.data.name || "",
        phone: pData.data.phone || "",
        address: pData.data.address || ""
      });
    } catch (e) {
      setError(e.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    fetchData();
  }, [navigate]);
  const handleUpdateProfile = async () => {
    setSavingProfile(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/user/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(editForm)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update user");
      setProfile(data.data);
      toast.success("Profile updated successfully");
      setIsEditing(false);
      const lUser = JSON.parse(localStorage.getItem("user") || "{}");
      localStorage.setItem("user", JSON.stringify({
        ...lUser,
        name: editForm.name
      }));
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSavingProfile(false);
    }
  };
  const handleChangePassword = async () => {
    if (!passForm.oldPassword || !passForm.newPassword) {
      toast.error("Both password fields are required");
      return;
    }
    setSavingPass(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/user/change-password`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(passForm)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to change password");
      toast.success("Password updated successfully");
      setIsChangingPass(false);
      setPassForm({
        oldPassword: "",
        newPassword: ""
      });
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSavingPass(false);
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate({
      to: "/user/login"
    });
  };
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-primary animate-spin" }) });
  }
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-9 h-9 text-destructive mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg mt-5 text-destructive", children: "Dashboard Error" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)] mt-1", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => window.location.reload(), className: "mt-6 px-6 py-3 rounded-full bg-[oklch(0.24_0.012_260)] text-sm font-semibold", children: "Retry" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-30 bg-[oklch(0.18_0.012_260)]/95 backdrop-blur-xl border-b border-[oklch(0.26_0.012_260)] px-5 pt-6 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user", className: "w-9 h-9 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg flex-1", children: "Profile" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 pt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: !isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 10
    }, animate: {
      opacity: 1,
      y: 0
    }, exit: {
      opacity: 0,
      scale: 0.95
    }, className: "bg-gradient-to-br from-primary/20 to-[oklch(0.22_0.012_260)] rounded-3xl p-5 border border-primary/30 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-8 -top-8 w-32 h-32 rounded-full bg-primary/20 blur-2xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-2xl uppercase", children: profile?.name?.charAt(0) || "U" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg", children: profile?.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[oklch(0.7_0.01_260)] truncate", children: profile?.email || profile?.phone }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3 h-3 text-warning" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-warning", children: profile?.role?.toUpperCase() })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setIsEditing(true), className: "w-6 h-6 bg-primary/20 rounded text-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3 h-3" }) })
          ] })
        ] })
      ] }),
      profile?.address && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "relative mt-4 text-xs text-[oklch(0.7_0.01_260)] flex items-start gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 mt-0.5 text-primary shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: profile.address })
      ] })
    ] }, "view") : /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      scale: 0.95
    }, animate: {
      opacity: 1,
      scale: 1
    }, exit: {
      opacity: 0,
      y: -10
    }, className: "bg-[oklch(0.22_0.012_260)] rounded-3xl p-5 border border-[oklch(0.26_0.012_260)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm mb-4", children: "Edit Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] text-[oklch(0.6_0.01_260)] ml-1", children: "Full Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: editForm.name, onChange: (e) => setEditForm({
            ...editForm,
            name: e.target.value
          }), className: "w-full bg-[oklch(0.18_0.012_260)] border border-[oklch(0.26_0.012_260)] rounded-xl px-4 h-10 text-sm outline-none mt-1 focus:border-primary transition-colors" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] text-[oklch(0.6_0.01_260)] ml-1", children: "Phone Number" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "tel", value: editForm.phone, onChange: (e) => setEditForm({
            ...editForm,
            phone: e.target.value
          }), className: "w-full bg-[oklch(0.18_0.012_260)] border border-[oklch(0.26_0.012_260)] rounded-xl px-4 h-10 text-sm outline-none mt-1 focus:border-primary transition-colors" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] text-[oklch(0.6_0.01_260)] ml-1", children: "Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: editForm.address, onChange: (e) => setEditForm({
            ...editForm,
            address: e.target.value
          }), className: "w-full bg-[oklch(0.18_0.012_260)] border border-[oklch(0.26_0.012_260)] rounded-xl px-4 h-10 text-sm outline-none mt-1 focus:border-primary transition-colors" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setIsEditing(false), className: "flex-1 py-2.5 rounded-xl text-sm font-semibold border border-[oklch(0.3_0.01_260)]", children: "Cancel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleUpdateProfile, disabled: savingProfile, className: "flex-1 py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground flex items-center justify-center gap-2", children: savingProfile ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
            " Save"
          ] }) })
        ] })
      ] })
    ] }, "edit") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5 mt-4 grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Total Orders", value: dashboard?.totalOrders?.toString() || "0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Total Spent", value: `₹${dashboard?.totalSpent || "0"}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Delivered", value: dashboard?.stats?.delivered?.toString() || "0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Pending", value: dashboard?.stats?.pending?.toString() || "0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Cancelled", value: dashboard?.stats?.cancelled?.toString() || "0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Saved Foods", value: dashboard?.favoriteFoods?.length?.toString() || "0" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5 mt-6 space-y-2 pb-24", children: [
      profile?.email ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setIsChangingPass(!isChangingPass), className: "w-full flex items-center gap-3 bg-[oklch(0.22_0.012_260)] hover:bg-[oklch(0.24_0.012_260)] rounded-2xl p-3.5 border border-[oklch(0.26_0.012_260)] transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: "Change Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.6_0.01_260)]", children: "Update your security" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: `w-4 h-4 text-[oklch(0.5_0.01_260)] transition-transform ${isChangingPass ? "rotate-90" : ""}` })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isChangingPass && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 0,
          height: 0
        }, animate: {
          opacity: 1,
          height: "auto"
        }, exit: {
          opacity: 0,
          height: 0
        }, className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 bg-[oklch(0.22_0.012_260)] rounded-2xl p-4 border border-[oklch(0.26_0.012_260)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", placeholder: "Old Password", value: passForm.oldPassword, onChange: (e) => setPassForm({
            ...passForm,
            oldPassword: e.target.value
          }), className: "w-full bg-[oklch(0.18_0.012_260)] border border-[oklch(0.26_0.012_260)] rounded-xl px-4 h-10 text-sm outline-none mb-3 focus:border-primary transition-colors" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", placeholder: "New Password", value: passForm.newPassword, onChange: (e) => setPassForm({
            ...passForm,
            newPassword: e.target.value
          }), className: "w-full bg-[oklch(0.18_0.012_260)] border border-[oklch(0.26_0.012_260)] rounded-xl px-4 h-10 text-sm outline-none mb-3 focus:border-primary transition-colors" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleChangePassword, disabled: savingPass, className: "w-full py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground flex items-center justify-center gap-2", children: savingPass ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : "Update Security" })
        ] }) }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex items-center gap-3 bg-[oklch(0.22_0.012_260)] opacity-60 rounded-2xl p-3.5 border border-[oklch(0.26_0.012_260)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: "Change Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.6_0.01_260)]", children: "Password login not enabled" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleLogout, className: "w-full flex items-center gap-3 bg-destructive/10 hover:bg-destructive/15 rounded-2xl p-3.5 border border-destructive/20 transition-colors mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-destructive/20 text-destructive flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-destructive", children: "Log Out" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[10px] text-[oklch(0.5_0.01_260)] py-4", children: "Spice Garden v1.0.0" })
    ] })
  ] });
}
function Stat({
  label,
  value,
  icon
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[oklch(0.22_0.012_260)] rounded-2xl p-3 border border-[oklch(0.26_0.012_260)] text-center shadow-lg shadow-black/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-base flex items-center justify-center gap-1", children: [
      icon,
      value
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.6_0.01_260)] mt-0.5", children: label })
  ] });
}
export {
  UserProfile as component
};
