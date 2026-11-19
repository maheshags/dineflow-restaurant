import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
const UserAuthContext = reactExports.createContext(null);
const PHONE_KEY = "user_phone";
const NAME_KEY = "user_name";
function UserAuthProvider({ children }) {
  const [phone, setPhone] = reactExports.useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(PHONE_KEY);
    }
    return null;
  });
  const [name, setName] = reactExports.useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(NAME_KEY);
    }
    return null;
  });
  const signIn = (p, n) => {
    setPhone(p);
    setName(n);
    if (typeof window !== "undefined") {
      localStorage.setItem(PHONE_KEY, p);
      localStorage.setItem(NAME_KEY, n);
    }
  };
  const signOut = () => {
    setPhone(null);
    setName(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(PHONE_KEY);
      localStorage.removeItem(NAME_KEY);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(UserAuthContext.Provider, { value: { isAuthed: !!phone, phone, name, signIn, signOut }, children });
}
function useUserAuth() {
  const ctx = reactExports.useContext(UserAuthContext);
  if (!ctx) throw new Error("useUserAuth must be inside UserAuthProvider");
  return ctx;
}
export {
  UserAuthProvider as U,
  useUserAuth as u
};
