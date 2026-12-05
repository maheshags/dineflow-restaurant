import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as deliveryService } from "./delivery-BUHJ5j9e.mjs";
const Ctx = reactExports.createContext(null);
function DeliveryAuthProvider({ children }) {
  const [user, setUser] = reactExports.useState(() => {
    if (typeof window === "undefined") return null;
    return deliveryService.getStoredUser();
  });
  const [token, setToken] = reactExports.useState(() => {
    if (typeof window === "undefined") return null;
    return deliveryService.getStoredToken();
  });
  const signIn = async (phone, password) => {
    try {
      const session = await deliveryService.login(phone.trim(), password);
      deliveryService.storeSession(session.token, session.user);
      setToken(session.token);
      setUser(session.user);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "Login failed"
      };
    }
  };
  const signOut = () => {
    deliveryService.clearSession();
    setToken(null);
    setUser(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx.Provider, { value: { isAuthed: !!token && !!user, personId: user?.id || null, user, signIn, signOut }, children });
}
function useDeliveryAuth() {
  const ctx = reactExports.useContext(Ctx);
  if (!ctx) throw new Error("useDeliveryAuth must be used inside DeliveryAuthProvider");
  return ctx;
}
export {
  DeliveryAuthProvider as D,
  useDeliveryAuth as u
};
