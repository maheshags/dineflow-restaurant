import { j as jsxRuntimeExports } from "../_libs/react.mjs";
const variantMap = {
  default: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  destructive: "bg-destructive/10 text-destructive",
  info: "bg-info/10 text-info",
  muted: "bg-muted text-muted-foreground"
};
const statusToVariant = {
  // Order status
  pending: "warning",
  new: "info",
  accepted: "default",
  preparing: "warning",
  ready: "info",
  assigned: "default",
  picked: "info",
  "out-for-delivery": "warning",
  out_for_delivery: "warning",
  delivered: "success",
  completed: "success",
  cancelled: "destructive",
  // Payment status
  paid: "success",
  failed: "destructive",
  refunded: "muted",
  // Stock status
  "in-stock": "success",
  "low-stock": "warning",
  "out-of-stock": "destructive",
  // General
  active: "success",
  inactive: "muted",
  published: "success",
  hidden: "muted",
  flagged: "destructive"
};
function StatusBadge({ status, variant }) {
  const v = variant || statusToVariant[status] || "default";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${variantMap[v]}`, children: status.replace(/[-_]/g, " ") });
}
export {
  StatusBadge as S
};
