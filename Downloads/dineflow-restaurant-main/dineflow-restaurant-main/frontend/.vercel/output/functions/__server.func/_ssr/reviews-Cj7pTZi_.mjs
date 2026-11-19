import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as TopNavbar } from "./TopNavbar-CvCafRM-.mjs";
import { S as StatCard } from "./StatCard-BlFD9BZW.mjs";
import { F as FilterBar, S as SelectFilter } from "./FilterBar-CxATbCOq.mjs";
import { S as StatusBadge } from "./StatusBadge-BsAwEDZz.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
import { z as Loader, f as Star, a4 as MessageSquare, T as TriangleAlert } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
const transformRating = (rating) => {
  return {
    id: rating._id,
    customerId: rating.user?._id || "unknown",
    customerName: rating.user?.name || "Anonymous",
    foodId: rating.food?._id || "unknown",
    foodName: rating.food?.name || "Unknown Item",
    rating: rating.rating,
    text: rating.review || rating.comment || "",
    date: new Date(rating.createdAt).toISOString().split("T")[0],
    // Format as YYYY-MM-DD
    status: "published"
    // Default status from backend
  };
};
const reviewsService = {
  /**
   * Fetch all reviews/ratings from the backend
   */
  async getReviews() {
    try {
      const response = await fetch(`${API_BASE_URL}/ratings`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch reviews: ${response.statusText}`);
      }
      const data = await response.json();
      const ratings = Array.isArray(data) ? data : data.data || data.ratings || [];
      return ratings.map(transformRating);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      throw error;
    }
  },
  /**
   * Get average rating across all reviews
   */
  calculateAverageRating(reviews) {
    if (reviews.length === 0) return "0.0";
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    const average = (sum / reviews.length).toFixed(1);
    return average;
  },
  /**
   * Count low-rated reviews (rating <= 2)
   */
  countLowRated(reviews) {
    return reviews.filter((review) => review.rating <= 2).length;
  },
  /**
   * Get unique food names from reviews for filtering
   */
  getUniqueFoodNames(reviews) {
    return [...new Set(reviews.map((r) => r.foodName))];
  }
};
function ReviewsPage() {
  const [reviews, setReviews] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const [ratingFilter, setRatingFilter] = reactExports.useState("");
  const [foodFilter, setFoodFilter] = reactExports.useState("");
  reactExports.useEffect(() => {
    fetchReviews();
  }, []);
  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await reviewsService.getReviews();
      setReviews(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch reviews";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };
  const filtered = reviews.filter((r) => {
    if (search && !r.customerName.toLowerCase().includes(search.toLowerCase()) && !r.text.toLowerCase().includes(search.toLowerCase())) return false;
    if (ratingFilter && r.rating !== Number(ratingFilter)) return false;
    if (foodFilter && r.foodName !== foodFilter) return false;
    return true;
  });
  const avgRating = reviewsService.calculateAverageRating(reviews);
  const lowRated = reviewsService.countLowRated(reviews);
  const foodNames = reviewsService.getUniqueFoodNames(reviews);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopNavbar, { title: "Ratings & Reviews", subtitle: "Customer feedback" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-destructive", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: fetchReviews, className: "text-sm font-medium text-destructive hover:underline", children: "Retry" })
      ] }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Loader, { className: "w-8 h-8 text-muted-foreground animate-spin mx-auto mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading reviews..." })
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Average Rating", value: avgRating, icon: Star, variant: "primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Total Reviews", value: reviews.length, icon: MessageSquare }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { title: "Low Rated", value: lowRated, icon: TriangleAlert, variant: "destructive" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(FilterBar, { searchValue: search, onSearchChange: setSearch, searchPlaceholder: "Search reviews...", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: ratingFilter, onChange: setRatingFilter, placeholder: "All Ratings", options: [1, 2, 3, 4, 5].map((r) => ({
            value: String(r),
            label: `${r} Star${r > 1 ? "s" : ""}`
          })) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectFilter, { value: foodFilter, onChange: setFoodFilter, placeholder: "All Items", options: foodNames.map((n) => ({
            value: n,
            label: n
          })) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No reviews match your filters" }) }) : filtered.map((review) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm", children: review.customerName.charAt(0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: review.customerName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  review.foodName,
                  " · ",
                  review.date
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `w-3.5 h-3.5 ${s <= review.rating ? "text-warning fill-warning" : "text-muted"}` }, s)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: review.status })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-3 leading-relaxed", children: review.text })
        ] }, review.id)) })
      ] })
    ] })
  ] });
}
export {
  ReviewsPage as component
};
