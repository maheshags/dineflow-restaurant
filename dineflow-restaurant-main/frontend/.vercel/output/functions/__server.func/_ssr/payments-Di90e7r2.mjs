import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { p as paymentsService } from "./payments-DzMLVPFT.mjs";
import { z as Loader, o as Smartphone, V as Save, a5 as QrCode, a3 as Upload, X, u as Banknote, g as CreditCard, m as Eye } from "../_libs/lucide-react.mjs";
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
const DEFAULT_SETTINGS = {
  upiId: "",
  qrCodeImage: "",
  upiEnabled: true,
  qrEnabled: false,
  cashEnabled: true,
  cardEnabled: true,
  instructions: "Scan the QR code or use UPI ID to complete payment before placing your order."
};
function PaymentsPage() {
  const [settings, setSettings] = reactExports.useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = reactExports.useState(true);
  const [saving, setSaving] = reactExports.useState(false);
  const qrFileInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const data = await paymentsService.getSettings();
        setSettings({
          ...DEFAULT_SETTINGS,
          ...data
        });
      } catch (err) {
        console.error("Failed to load payment settings:", err);
        toast.error("Could not load payment settings. Using defaults.");
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);
  const update = (key, value) => setSettings((prev) => ({
    ...prev,
    [key]: value
  }));
  const handleQrFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file (PNG, JPG, SVG, etc.)");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      update("qrCodeImage", reader.result);
      toast.success("QR image loaded — click Save to persist");
    };
    reader.onerror = () => toast.error("Failed to read image file");
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const handleSave = async (section) => {
    try {
      setSaving(true);
      const saved = await paymentsService.updateSettings(settings);
      setSettings({
        ...DEFAULT_SETTINGS,
        ...saved
      });
      toast.success(section ? `${section} saved` : "Payment settings saved");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save settings";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Payment Settings", subtitle: "Manage payment methods" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-8 h-8 text-muted-foreground animate-spin mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading payment settings…" })
      ] }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Payment Settings", subtitle: "Manage payment methods" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-4xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "UPI Setup" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Configure your UPI payment ID" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-sm font-medium mb-1", children: "UPI ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: settings.upiId, onChange: (e) => update("upiId", e.target.value), placeholder: "yourname@upi", className: "w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Format: username@bankname or phone@upi" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleSave("UPI ID"), disabled: saving, className: "h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed", children: [
            saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
            "Save UPI ID"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-5 h-5 text-info" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "QR Code Setup" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Upload your payment QR code" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: qrFileInputRef, type: "file", accept: "image/*", className: "hidden", onChange: handleQrFileChange }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onClick: () => qrFileInputRef.current?.click(), title: "Click to upload QR image", className: "w-40 h-40 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center bg-muted/30 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors relative group", children: settings.qrCodeImage ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: settings.qrCodeImage, alt: "QR Code", className: "w-full h-full object-contain rounded-lg" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-6 h-6 text-white" }) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-6 h-6 text-muted-foreground mb-2 group-hover:text-primary transition-colors" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground group-hover:text-primary transition-colors", children: "Click to upload" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => qrFileInputRef.current?.click(), className: "h-9 px-4 rounded-lg border border-input text-sm font-medium hover:bg-accent transition-colors flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
              " Upload QR Code"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "PNG, JPG, SVG · max 2 MB" }),
            settings.qrCodeImage && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => {
              update("qrCodeImage", "");
              toast.success("QR image removed — click Save to persist");
            }, className: "h-9 px-4 rounded-lg border border-destructive text-destructive text-sm font-medium hover:bg-destructive/10 transition-colors flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }),
              " Remove"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4", children: "Payment Methods" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [{
          key: "upiEnabled",
          label: "UPI Payments",
          icon: Smartphone,
          desc: "Accept payments via UPI"
        }, {
          key: "qrEnabled",
          label: "QR Code Payments",
          icon: QrCode,
          desc: "Accept payments via QR code scan"
        }, {
          key: "cashEnabled",
          label: "Cash on Delivery",
          icon: Banknote,
          desc: "Accept cash payments"
        }, {
          key: "cardEnabled",
          label: "Card Payments",
          icon: CreditCard,
          desc: "Accept debit/credit card payments"
        }].map((method) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(method.icon, { className: "w-5 h-5 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: method.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: method.desc })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => update(method.key, !settings[method.key]), className: `w-11 h-6 rounded-full transition-colors relative ${settings[method.key] ? "bg-primary" : "bg-muted"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-0.5 w-5 h-5 rounded-full bg-card shadow transition-transform ${settings[method.key] ? "translate-x-5.5" : "translate-x-0.5"}` }) })
        ] }, method.key)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleSave("Payment methods"), disabled: saving, className: "mt-4 h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed", children: [
          saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
          "Save Methods"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4", children: "Payment Instructions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: settings.instructions, onChange: (e) => update("instructions", e.target.value), rows: 3, className: "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none", placeholder: "Enter payment instructions for customers..." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: 'Example: "Scan the QR code and complete payment before placing order"' }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => handleSave("Instructions"), disabled: saving, className: "h-9 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2 mt-3 disabled:opacity-60 disabled:cursor-not-allowed", children: [
          saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
          "Save Instructions"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-5 h-5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Payment Preview" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-xl p-6 max-w-sm mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground text-center mb-4", children: "Payment Details" }),
          settings.upiEnabled && settings.upiId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-lg p-3 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "UPI ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: settings.upiId })
          ] }),
          settings.qrEnabled && settings.qrCodeImage && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background rounded-lg p-3 mb-3 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: settings.qrCodeImage, alt: "QR", className: "w-32 h-32 object-contain" }) }),
          settings.instructions && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-2", children: settings.instructions })
        ] })
      ] })
    ] })
  ] });
}
export {
  PaymentsPage as component
};
