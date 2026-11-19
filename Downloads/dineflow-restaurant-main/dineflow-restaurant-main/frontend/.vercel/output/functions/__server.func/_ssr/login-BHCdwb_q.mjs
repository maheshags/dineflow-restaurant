import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useUserAuth } from "./use-user-auth-D_pd2rsW.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import "../_libs/sonner.mjs";
import { O as ArrowLeft, U as UtensilsCrossed, a as User, v as Phone, n as LoaderCircle, $ as ShieldCheck } from "../_libs/lucide-react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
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
function UserLoginPage() {
  const navigate = useNavigate();
  const {
    signIn
  } = useUserAuth();
  const [step, setStep] = reactExports.useState("phone");
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [otp, setOtp] = reactExports.useState(["", "", "", ""]);
  const [sending, setSending] = reactExports.useState(false);
  const [verifying, setVerifying] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [resendIn, setResendIn] = reactExports.useState(0);
  const otpRefs = reactExports.useRef([]);
  reactExports.useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1e3);
    return () => clearTimeout(t);
  }, [resendIn]);
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your name");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number");
      return;
    }
    setSending(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send OTP");
      setSending(false);
      setStep("otp");
      setResendIn(30);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      setSending(false);
      setError(err instanceof Error ? err.message : "An error occurred");
    }
  };
  const handleOtpChange = (i, val) => {
    const v = val.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[i] = v;
    setOtp(next);
    setError("");
    if (v && i < 3) otpRefs.current[i + 1]?.focus();
  };
  const handleOtpKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      otpRefs.current[i - 1]?.focus();
    }
  };
  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    const code = otp.join("");
    if (code.length !== 4) {
      setError("Enter the 4-digit code");
      return;
    }
    setVerifying(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          otp: code
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid OTP");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      signIn(phone, name.trim());
      navigate({
        to: "/user/loading"
      });
    } catch (err) {
      setVerifying(false);
      setError(err instanceof Error ? err.message : "Invalid OTP. Hint: 1234");
      setOtp(["", "", "", ""]);
      otpRefs.current[0]?.focus();
    }
  };
  const handleResend = async () => {
    if (resendIn > 0) return;
    setSending(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to resend OTP");
      setSending(false);
      setResendIn(30);
      setOtp(["", "", "", ""]);
      otpRefs.current[0]?.focus();
    } catch (err) {
      setSending(false);
      setError(err instanceof Error ? err.message : "An error occurred");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[100dvh] bg-[oklch(0.16_0.012_260)] text-[oklch(0.95_0.005_260)] flex justify-center font-body", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[480px] min-h-[100dvh] bg-[oklch(0.18_0.012_260)] relative flex flex-col shadow-2xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-32 left-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 px-5 pt-6 pb-4 flex items-center", children: step === "otp" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
      setStep("phone");
      setOtp(["", "", "", ""]);
      setError("");
    }, className: "w-10 h-10 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center", "aria-label": "Back", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-6 pt-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        scale: 0.9
      }, animate: {
        opacity: 1,
        scale: 1
      }, transition: {
        duration: 0.4
      }, className: "w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.70_0.18_55)] flex items-center justify-center shadow-lg shadow-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-8 h-8 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl mt-5 leading-tight", children: step === "phone" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Welcome to",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Spice Garden" })
      ] }) : "Verify it’s you" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.65_0.01_260)] mt-2", children: step === "phone" ? "Sign in with your phone to start ordering delicious meals." : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "We’ve sent a 4-digit code to ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[oklch(0.9_0.01_260)] font-medium", children: [
          "+91 ",
          phone
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 px-6 mt-8 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: step === "phone" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.form, { onSubmit: handleSendOtp, initial: {
      opacity: 0,
      x: -20
    }, animate: {
      opacity: 1,
      x: 0
    }, exit: {
      opacity: 0,
      x: -20
    }, transition: {
      duration: 0.25
    }, className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-2", children: "Your name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-2xl px-4 h-14 focus-within:border-primary/60 transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-[oklch(0.3_0.012_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: name, onChange: (e) => {
            setName(e.target.value.slice(0, 40));
            setError("");
          }, placeholder: "e.g. Aarav Sharma", className: "flex-1 bg-transparent outline-none text-base placeholder:text-[oklch(0.45_0.01_260)]", autoFocus: true })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-2", children: "Phone number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-2xl px-4 h-14 focus-within:border-primary/60 transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-[oklch(0.85_0.01_260)]", children: "+91" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-[oklch(0.3_0.012_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "tel", inputMode: "numeric", maxLength: 10, value: phone, onChange: (e) => {
            setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
            setError("");
          }, placeholder: "98765 43210", className: "flex-1 bg-transparent outline-none text-base placeholder:text-[oklch(0.45_0.01_260)] tracking-wider" })
        ] })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive font-medium px-1", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: sending, className: "w-full h-14 rounded-2xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-primary/30", children: sending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
        " Sending OTP..."
      ] }) : "Send OTP" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-[oklch(0.55_0.01_260)] text-center leading-relaxed pt-2", children: [
        "By continuing, you agree to our",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Terms" }),
        " &",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Privacy Policy" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[oklch(0.6_0.01_260)]", children: [
        "New here?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/signup", className: "text-primary font-semibold hover:underline", children: "Create an account" })
      ] }) })
    ] }, "phone") : /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.form, { onSubmit: handleVerify, initial: {
      opacity: 0,
      x: 20
    }, animate: {
      opacity: 1,
      x: 0
    }, exit: {
      opacity: 0,
      x: 20
    }, transition: {
      duration: 0.25
    }, className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-3", children: "Enter OTP" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between gap-3", children: otp.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: (el) => {
          otpRefs.current[i] = el;
        }, type: "tel", inputMode: "numeric", maxLength: 1, value: d, onChange: (e) => handleOtpChange(i, e.target.value), onKeyDown: (e) => handleOtpKey(i, e), className: "w-full aspect-square max-w-[68px] rounded-2xl bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] text-center text-2xl font-display font-bold text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition" }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-xl px-3 py-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-primary shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[oklch(0.8_0.01_260)]", children: [
          "Demo OTP is ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: "1234" })
        ] })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive font-medium px-1", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: verifying, className: "w-full h-14 rounded-2xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-primary/30", children: verifying ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
        " Verifying..."
      ] }) : "Verify & Continue" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: handleResend, disabled: resendIn > 0 || sending, className: "text-sm text-[oklch(0.65_0.01_260)] disabled:opacity-50", children: [
        "Didn’t receive the code?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: resendIn > 0 ? `Resend in ${resendIn}s` : "Resend OTP" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[oklch(0.6_0.01_260)]", children: [
        "New user?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/signup", className: "text-primary font-semibold hover:underline", children: "Create an account" })
      ] }) })
    ] }, "otp") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 px-6 pb-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[oklch(0.45_0.01_260)]", children: "Spice Garden · Order. Track. Enjoy." }) })
  ] }) });
}
export {
  UserLoginPage as component
};
