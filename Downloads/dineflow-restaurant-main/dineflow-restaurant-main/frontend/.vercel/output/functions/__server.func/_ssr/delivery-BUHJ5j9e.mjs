import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
const TOKEN_KEY = "deliveryToken";
const USER_KEY = "deliveryUser";
const toFrontendStatus = (status) => status === "out_for_delivery" ? "out-for-delivery" : status || "assigned";
const toBackendStatus = (status) => status === "out-for-delivery" ? "out_for_delivery" : status;
const authHeaders = () => ({
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem(TOKEN_KEY) || ""}`
});
const getDataArray = (data) => {
  if (Array.isArray(data)) return data;
  return data?.data || data?.orders || [];
};
const getDataObject = (data) => data?.data || data?.user || data;
const transformDeliveryUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  password: "",
  vehicle: user.vehicle || "Bike",
  status: user.status || "active",
  joinedDate: user.createdAt || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
  totalDeliveries: user.totalDeliveries || 0,
  rating: user.rating || 4.5
});
const transformDeliveryOrder = (order) => {
  const customer = order.customerDetails || {};
  return {
    id: order._id,
    customerId: "",
    customerName: customer.name || "Customer",
    customerPhone: customer.phone || "",
    items: (order.items || []).map((item) => ({
      foodId: item.food || item._id || "",
      foodName: item.name || "Food item",
      quantity: item.quantity,
      price: item.price
    })),
    totalAmount: order.totalAmount || 0,
    paymentMethod: order.paymentMethod || "cash",
    paymentStatus: order.paymentStatus || "pending",
    orderStatus: toFrontendStatus(order.orderStatus),
    notes: customer.instructions || "",
    diningType: "delivery",
    deliveryAddress: customer.address || customer.location || "",
    deliveryPersonId: order.assignedDeliveryPerson || null,
    deliveryPersonName: null,
    createdAt: order.createdAt || order.placedAt || (/* @__PURE__ */ new Date()).toISOString(),
    updatedAt: order.updatedAt || order.createdAt || order.placedAt || (/* @__PURE__ */ new Date()).toISOString()
  };
};
const deliveryService = {
  async login(phone, password) {
    const response = await fetch(`${API_BASE_URL}/auth/delivery-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, password })
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }
    return {
      token: data.token,
      user: transformDeliveryUser(data.user)
    };
  },
  async getProfile() {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: "GET",
      headers: authHeaders()
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to load profile");
    }
    return transformDeliveryUser(getDataObject(data));
  },
  async getOrders() {
    const response = await fetch(`${API_BASE_URL}/delivery/orders`, {
      method: "GET",
      headers: authHeaders()
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to load delivery orders");
    }
    return getDataArray(data).map(transformDeliveryOrder);
  },
  async updateOrderStatus(id, status) {
    const response = await fetch(`${API_BASE_URL}/delivery/orders/${id}/status`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ orderStatus: toBackendStatus(status) })
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to update order status");
    }
    return transformDeliveryOrder(getDataObject(data));
  },
  storeSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem("delivery_person_id", user.id);
  },
  clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem("delivery_person_id");
  },
  getStoredUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  getStoredToken() {
    return localStorage.getItem(TOKEN_KEY);
  }
};
export {
  deliveryService as d
};
