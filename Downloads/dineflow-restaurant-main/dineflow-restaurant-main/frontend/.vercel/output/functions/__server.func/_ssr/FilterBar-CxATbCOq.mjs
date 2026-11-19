import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { r as Search } from "../_libs/lucide-react.mjs";
function FilterBar({ searchValue, onSearchChange, searchPlaceholder = "Search...", children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px] max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          value: searchValue,
          onChange: (e) => onSearchChange(e.target.value),
          placeholder: searchPlaceholder,
          className: "w-full h-10 rounded-lg border border-input bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition"
        }
      )
    ] }),
    children
  ] });
}
function SelectFilter({ value, onChange, options, placeholder }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "select",
    {
      value,
      onChange: (e) => onChange(e.target.value),
      className: "h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition appearance-none cursor-pointer",
      children: [
        placeholder && /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: placeholder }),
        options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
      ]
    }
  );
}
export {
  FilterBar as F,
  SelectFilter as S
};
