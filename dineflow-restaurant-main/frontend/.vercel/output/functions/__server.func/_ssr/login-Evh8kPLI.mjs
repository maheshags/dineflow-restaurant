import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { u as useDeliveryAuth } from "./use-delivery-auth-DxgwTDpm.mjs";
import "../_libs/sonner.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { B as Bike, v as Phone, K as Lock, E as EyeOff, m as Eye } from "../_libs/lucide-react.mjs";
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
import "./delivery-BUHJ5j9e.mjs";
import "./router-C-sAzpgm.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function DeliveryLoginPage() {
  const navigate = useNavigate();
  const {
    signIn
  } = useDeliveryAuth();
  const [phone, setPhone] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [show, setShow] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await signIn(phone, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Login failed");
      return;
    }
    navigate({
      to: "/delivery"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[oklch(0.16_0.012_260)] text-[oklch(0.95_0.005_260)] flex justify-center font-body", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[480px] min-h-screen bg-[oklch(0.18_0.012_260)] flex flex-col px-6 pt-14", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 12
    }, animate: {
      opacity: 1,
      y: 0
    }, transition: {
      duration: 0.4
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bike, { className: "w-8 h-8" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold", children: "Delivery Partner" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.65_0.01_260)] mt-1", children: "Sign in to view your assigned orders" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "mt-10 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[oklch(0.65_0.01_260)] mb-1.5 block", children: "Phone Number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[oklch(0.6_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "tel", value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "9000000001", className: "w-full h-12 rounded-xl bg-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)] pl-10 pr-3 text-sm text-[oklch(0.95_0.005_260)] placeholder:text-[oklch(0.5_0.01_260)] focus:outline-none focus:border-primary transition-colors" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[oklch(0.65_0.01_260)] mb-1.5 block", children: "Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[oklch(0.6_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: show ? "text" : "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: "••••••••", className: "w-full h-12 rounded-xl bg-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)] pl-10 pr-10 text-sm text-[oklch(0.95_0.005_260)] placeholder:text-[oklch(0.5_0.01_260)] focus:outline-none focus:border-primary transition-colors" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShow((s) => !s), className: "absolute right-3 top-1/2 -translate-y-1/2 text-[oklch(0.6_0.01_260)]", children: show ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" }) })
        ] })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
        opacity: 0
      }, animate: {
        opacity: 1
      }, className: "text-sm text-destructive", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading || !phone || !password, className: "w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2", children: loading ? "Signing in..." : "Sign In" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 p-3 rounded-xl bg-[oklch(0.22_0.015_260)] border border-[oklch(0.28_0.015_260)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[oklch(0.65_0.01_260)] mb-1", children: "Demo credentials" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[oklch(0.85_0.005_260)]", children: [
        "Phone: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: "9000000001" }),
        " · Password: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: "pass1234" })
      ] })
    ] })
  ] }) });
}
export {
  DeliveryLoginPage as component
};
