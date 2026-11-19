import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useUserAuth } from "./use-user-auth-D_pd2rsW.mjs";
import { p as paymentsService } from "./payments-DzMLVPFT.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { n as LoaderCircle, p as CircleAlert, t as CircleCheck, O as ArrowLeft, M as MapPin, N as Navigation, o as Smartphone, u as Banknote } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
const defaultPaymentSettings = {
  upiEnabled: true,
  qrEnabled: false,
  cashEnabled: true,
  cardEnabled: true
};
const getPaymentMethods = (paymentSettings) => {
  const methods = [];
  if (paymentSettings.upiEnabled) {
    methods.push({
      id: "upi",
      label: "UPI",
      desc: "Pay via Google Pay, PhonePe",
      icon: Smartphone
    });
  }
  if (paymentSettings.cashEnabled) {
    methods.push({
      id: "cash",
      label: "Cash on Delivery",
      desc: "Pay when you receive",
      icon: Banknote
    });
  }
  return methods;
};
function Checkout() {
  const navigate = useNavigate();
  const {
    name: authName,
    phone: authPhone
  } = useUserAuth();
  const [cartData, setCartData] = reactExports.useState(null);
  const [pageLoading, setPageLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  const [paymentId, setPaymentId] = reactExports.useState("upi");
  const [placing, setPlacing] = reactExports.useState(false);
  const [placed, setPlaced] = reactExports.useState(false);
  const [details, setDetails] = reactExports.useState({
    name: authName || "",
    phone: authPhone || "",
    location: "",
    address: "",
    instructions: ""
  });
  const [coords, setCoords] = reactExports.useState(null);
  const [locating, setLocating] = reactExports.useState(false);
  const [paymentSettings, setPaymentSettings] = reactExports.useState(defaultPaymentSettings);
  const paymentMethods = getPaymentMethods(paymentSettings);
  reactExports.useEffect(() => {
    const initializeApp = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate({
            to: "/user/login"
          });
          return;
        }
        const cartRes = await fetch(`${API_BASE_URL}/cart`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const cartData2 = await cartRes.json();
        if (!cartRes.ok) throw new Error(cartData2.message || "Failed to fetch cart");
        setCartData({
          items: cartData2.data?.items || [],
          totalAmount: cartData2.data?.totalAmount || 0
        });
        try {
          const settings = await paymentsService.getSettings();
          setPaymentSettings({
            upiEnabled: settings.upiEnabled || defaultPaymentSettings.upiEnabled,
            qrEnabled: settings.qrEnabled || defaultPaymentSettings.qrEnabled,
            cashEnabled: settings.cashEnabled || defaultPaymentSettings.cashEnabled,
            cardEnabled: settings.cardEnabled || defaultPaymentSettings.cardEnabled
          });
        } catch (err) {
          console.error("Failed to fetch payment settings:", err);
          setPaymentSettings(defaultPaymentSettings);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error loading app data");
      } finally {
        setPageLoading(false);
      }
    };
    initializeApp();
  }, [navigate]);
  const items = cartData?.items || [];
  const subtotal = cartData?.totalAmount || 0;
  const totalItems = items.reduce((acc, curr) => acc + curr.quantity, 0);
  const deliveryFee = subtotal > 0 ? 29 : 0;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;
  const handleFetchLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      const {
        latitude,
        longitude
      } = position.coords;
      setCoords({
        latitude,
        longitude
      });
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await res.json();
        if (data && data.address) {
          const addr = data.address;
          const area = addr.suburb || addr.neighbourhood || addr.city_district || "";
          const city = addr.city || addr.town || addr.state || "";
          const formattedLoc = area && city ? `${area}, ${city}` : city || area || "Current Location";
          setDetails((prev) => ({
            ...prev,
            location: formattedLoc
          }));
        }
      } catch (e) {
        console.error(e);
      }
      toast.success("Location added successfully");
      setLocating(false);
    }, () => {
      toast.error("Location permission denied. Please enter manually.");
      setLocating(false);
    });
  };
  const handlePlace = async () => {
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (!details.name.trim() || !details.phone.trim()) {
      toast.error("Name and phone number are required");
      return;
    }
    if (!details.location.trim() || !details.address.trim()) {
      toast.error("Location map-area and complete house address are securely required");
      return;
    }
    setPlacing(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/orders/place`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          customerDetails: {
            name: details.name.trim(),
            phone: details.phone.trim(),
            location: details.location.trim(),
            address: details.address.trim(),
            instructions: details.instructions.trim(),
            coordinates: coords || {
              latitude: 0,
              longitude: 0
            }
          },
          paymentMethod: paymentId
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to place order");
      }
      toast.success("Order placed successfully!");
      setPlaced(true);
      setTimeout(() => {
        navigate({
          to: "/user/orders"
        });
      }, 1800);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Error placing order");
      setPlacing(false);
    }
  };
  if (pageLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[80vh] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-primary animate-spin" }) });
  }
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-9 h-9 text-destructive" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg mt-5 text-destructive", children: "Error loading checkout" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.6_0.01_260)] mt-1", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => window.location.reload(), className: "inline-block mt-6 px-6 py-3 rounded-full bg-[oklch(0.24_0.012_260)] text-sm font-semibold", children: "Retry" })
    ] });
  }
  if (placed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[80vh] flex flex-col items-center justify-center px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        scale: 0
      }, animate: {
        scale: 1
      }, transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
      }, className: "w-24 h-24 rounded-full bg-success/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-14 h-14 text-success" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl mt-6", children: "Order Placed! 🎉" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.65_0.01_260)] mt-2", children: "Your delicious food is being prepared." })
    ] });
  }
  if (paymentMethods.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[oklch(0.16_0.012_260)] text-[oklch(0.95_0.005_260)] flex items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[480px] bg-[oklch(0.18_0.012_260)] rounded-3xl shadow-2xl p-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-destructive" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl mb-4", children: "Payment Not Available" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[oklch(0.65_0.01_260)] leading-relaxed mb-6", children: "No payment methods are currently enabled. Please contact the restaurant directly to place your order." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/cart", className: "inline-block px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors", children: "Go to Cart" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-30 bg-[oklch(0.18_0.012_260)]/95 backdrop-blur-xl border-b border-[oklch(0.26_0.012_260)] px-5 pt-6 pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/cart", className: "w-9 h-9 rounded-full bg-[oklch(0.24_0.012_260)] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg flex-1", children: "Checkout" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-4 space-y-5 pb-32", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-sm mb-2 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
          " Delivery Details"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 bg-[oklch(0.22_0.012_260)] rounded-2xl p-4 border border-[oklch(0.26_0.012_260)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Name", value: details.name, onChange: (e) => setDetails({
              ...details,
              name: e.target.value
            }), className: "w-full bg-[oklch(0.24_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 h-11 text-sm outline-none focus:border-primary transition-colors" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "tel", placeholder: "Phone", value: details.phone, onChange: (e) => setDetails({
              ...details,
              phone: e.target.value
            }), className: "w-full bg-[oklch(0.24_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 h-11 text-sm outline-none focus:border-primary transition-colors" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 pt-2 border-t border-[oklch(0.28_0.012_260)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleFetchLocation, disabled: locating, className: "flex items-center justify-center gap-2 w-full bg-primary/10 text-primary border border-primary/20 rounded-xl px-4 h-11 text-sm font-semibold hover:bg-primary/20 disabled:opacity-50 transition-colors", children: [
              locating ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-4 h-4" }),
              locating ? "getting location..." : "Use Current Location"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Area Location (e.g. Indiranagar)", value: details.location, onChange: (e) => setDetails({
              ...details,
              location: e.target.value
            }), className: "w-full bg-[oklch(0.24_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 h-11 text-sm outline-none focus:border-primary transition-colors" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Complete Address (House no, Street)", value: details.address, onChange: (e) => setDetails({
              ...details,
              address: e.target.value
            }), rows: 2, className: "w-full bg-[oklch(0.24_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 py-3 text-sm outline-none focus:border-primary transition-colors resize-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Delivery Instructions (Optional)", value: details.instructions, onChange: (e) => setDetails({
              ...details,
              instructions: e.target.value
            }), className: "w-full bg-[oklch(0.24_0.012_260)] border border-[oklch(0.28_0.012_260)] rounded-xl px-4 h-11 text-sm outline-none focus:border-primary transition-colors" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm mb-2", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[oklch(0.22_0.012_260)] rounded-2xl p-4 border border-[oklch(0.26_0.012_260)] space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-[oklch(0.6_0.01_260)] border-b border-[oklch(0.28_0.012_260)] pb-2 mb-2", children: [
            totalItems,
            " items • ₹",
            subtotal,
            " subtotal"
          ] }),
          items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[oklch(0.6_0.01_260)] text-center py-2", children: "No items in cart" }) : items.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[oklch(0.85_0.01_260)] truncate max-w-[200px]", children: [
              l.food?.name,
              " × ",
              l.quantity
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
              "₹",
              (l.food?.price || 0) * l.quantity
            ] })
          ] }, l._id || l.id || Math.random()))
        ] })
      ] }),
      paymentMethods.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-destructive/10 text-destructive rounded-2xl p-4 border border-destructive/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm mb-2", children: "Payment Not Available" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "No payment methods are currently enabled. Please contact the restaurant for assistance with placing your order." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm mb-2", children: "Payment Method" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: paymentMethods.map((p) => {
          const active = paymentId === p.id;
          const Icon = p.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setPaymentId(p.id), className: `w-full text-left flex items-center gap-3 p-3 rounded-2xl border transition ${active ? "border-primary bg-primary/10" : "border-[oklch(0.26_0.012_260)] bg-[oklch(0.22_0.012_260)]"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-9 h-9 rounded-xl flex items-center justify-center ${active ? "bg-primary text-primary-foreground" : "bg-[oklch(0.26_0.012_260)] text-[oklch(0.7_0.01_260)]"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", children: p.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[oklch(0.65_0.01_260)]", children: p.desc })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-4 h-4 rounded-full border-2 ${active ? "border-primary bg-primary" : "border-[oklch(0.4_0.01_260)]"}` })
          ] }, p.id);
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-[oklch(0.22_0.012_260)] rounded-2xl p-4 border border-[oklch(0.26_0.012_260)] space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm mb-1", children: "Bill Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Item Total", value: `₹${subtotal}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Delivery Fee", value: `₹${deliveryFee}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Taxes & Charges", value: `₹${taxes}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[oklch(0.28_0.012_260)] pt-2 mt-1 flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm", children: "Grand Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary text-base", children: [
            "₹",
            total
          ] })
        ] })
      ] })
    ] }),
    paymentMethods.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 z-30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handlePlace, disabled: placing || items.length === 0, className: "w-full py-4 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-sm shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2", children: placing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }),
      " Placing Order…"
    ] }) : `Place Order • ₹${total}` }) })
  ] });
}
function Row({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(0.7_0.01_260)]", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: value })
  ] });
}
export {
  Checkout as component
};
