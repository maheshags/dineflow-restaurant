import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { u as useUserAuth } from "./use-user-auth-D_pd2rsW.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { U as UtensilsCrossed, t as CircleCheck, a as User, J as Mail, v as Phone, K as Lock, E as EyeOff, m as Eye, n as LoaderCircle } from "../_libs/lucide-react.mjs";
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
function UserSignupPage() {
  const navigate = useNavigate();
  const {
    signIn
  } = useUserAuth();
  const [formData, setFormData] = reactExports.useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const [success, setSuccess] = reactExports.useState(false);
  const [phoneError, setPhoneError] = reactExports.useState("");
  const [toastShown, setToastShown] = reactExports.useState(false);
  const validatePhone = (phone) => {
    const digits = phone.replace(/\D/g, "");
    if (!digits) {
      return "";
    }
    if (/^[6-9]\d{9}$/.test(digits)) {
      return "";
    }
    if (digits.length !== 10) {
      return "Phone number must be 10 digits";
    }
    return "Invalid phone number";
  };
  reactExports.useEffect(() => {
    const timeout = setTimeout(() => {
      setPhoneError(validatePhone(formData.phone));
    }, 500);
    return () => clearTimeout(timeout);
  }, [formData.phone]);
  const handleChange = (e) => {
    const {
      name,
      value
    } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (formData.name.trim().length > 50) {
      newErrors.name = "Name must be less than 50 characters";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address";
      }
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (formData.phone.trim() && phoneError) {
      newErrors.phone = phoneError;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/user-register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
          phone: formData.phone.trim(),
          address: ""
          // Default empty address, can be added later
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      signIn(data.user.phone, data.user.name);
      setSuccess(true);
      setTimeout(() => {
        navigate({
          to: "/user"
        });
      }, 2e3);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[oklch(0.16_0.012_260)] text-[oklch(0.95_0.005_260)] flex items-center justify-center py-10 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[480px] bg-[oklch(0.18_0.012_260)] rounded-3xl shadow-2xl overflow-hidden relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-64 h-64 rounded-full bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-8 pt-8 pb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        scale: 0.9
      }, animate: {
        opacity: 1,
        scale: 1
      }, transition: {
        duration: 0.4
      }, className: "w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.70_0.18_55)] flex items-center justify-center shadow-lg shadow-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UtensilsCrossed, { className: "w-10 h-10 text-primary-foreground" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-center mb-2", children: "Create your account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.65_0.01_260)] text-center", children: "Join Spice Garden and start ordering delicious meals" }),
      success && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 p-3 bg-green-900/20 border border-green-500/30 rounded-lg flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-green-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-green-400", children: "Account created successfully! Redirecting..." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 px-8 pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-2", children: "Full Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-3 w-4 h-4 text-[oklch(0.5_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-[oklch(0.3_0.012_260)] ml-9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "name", value: formData.name, onChange: handleChange, placeholder: "e.g. Aarav Sharma", className: "w-full bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 py-3 pl-12 text-sm outline-none focus:border-primary/60 focus:bg-[oklch(0.25_0.012_260)] transition-all placeholder:text-[oklch(0.45_0.01_260)]", disabled: success })
        ] }),
        errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1 ml-12", children: errors.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-2", children: "Email Address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 w-4 h-4 text-[oklch(0.5_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-[oklch(0.3_0.012_260)] ml-9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", name: "email", value: formData.email, onChange: handleChange, placeholder: "your.email@example.com", className: "w-full bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 py-3 pl-12 text-sm outline-none focus:border-primary/60 focus:bg-[oklch(0.25_0.012_260)] transition-all placeholder:text-[oklch(0.45_0.01_260)]", disabled: success })
        ] }),
        errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1 ml-12", children: errors.email })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-2", children: "Phone Number (Optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 w-4 h-4 text-[oklch(0.5_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-[oklch(0.3_0.012_260)] ml-9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "tel", name: "phone", value: formData.phone, onChange: handleChange, placeholder: "98765 43210", className: "w-full bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 py-3 pl-12 text-sm outline-none focus:border-primary/60 focus:bg-[oklch(0.25_0.012_260)] transition-all placeholder:text-[oklch(0.45_0.01_260)]", disabled: success })
        ] }),
        phoneError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1 ml-12", children: phoneError }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.55_0.01_260)] mt-1 ml-12", children: "Indian mobile numbers only (10 digits)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-2", children: "Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute left-3 w-4 h-4 text-[oklch(0.5_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-[oklch(0.3_0.012_260)] ml-9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: showPassword ? "text" : "password", name: "password", value: formData.password, onChange: handleChange, placeholder: "Minimum 6 characters", className: "w-full bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 py-3 pl-12 pr-12 text-sm outline-none focus:border-primary/60 focus:bg-[oklch(0.25_0.012_260)] transition-all placeholder:text-[oklch(0.45_0.01_260)]", disabled: success }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowPassword(!showPassword), className: "absolute right-3 text-[oklch(0.5_0.01_260)] hover:text-[oklch(0.85_0.01_260)] transition-colors", children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" }) })
        ] }),
        errors.password && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1 ml-12", children: errors.password })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-xs font-medium uppercase tracking-wider text-[oklch(0.6_0.01_260)] mb-2", children: "Confirm Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "absolute left-3 w-4 h-4 text-[oklch(0.5_0.01_260)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-6 bg-[oklch(0.3_0.012_260)] ml-9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: showConfirmPassword ? "text" : "password", name: "confirmPassword", value: formData.confirmPassword, onChange: handleChange, placeholder: "Repeat your password", className: "w-full bg-[oklch(0.22_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 py-3 pl-12 pr-12 text-sm outline-none focus:border-primary/60 focus:bg-[oklch(0.25_0.012_260)] transition-all placeholder:text-[oklch(0.45_0.01_260)]", disabled: success }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowConfirmPassword(!showConfirmPassword), className: "absolute right-3 text-[oklch(0.5_0.01_260)] hover:text-[oklch(0.85_0.01_260)] transition-colors", children: showConfirmPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" }) })
        ] }),
        errors.confirmPassword && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1 ml-12", children: errors.confirmPassword })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading || success, className: "w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg shadow-primary/30", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }),
        " Creating account..."
      ] }) : success ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
        " Account created!"
      ] }) : "Create Account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-[oklch(0.55_0.01_260)] leading-relaxed", children: "By creating an account, you agree to our Terms & Privacy Policy" }) })
    ] }) })
  ] }) });
}
export {
  UserSignupPage as component
};
