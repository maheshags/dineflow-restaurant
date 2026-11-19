import { A as API_BASE_URL } from "./router-C-sAzpgm.mjs";
const transformDeliveryPerson = (person) => {
  return {
    id: person._id,
    name: person.name,
    email: person.email,
    phone: person.phone,
    password: "",
    // Don't expose password
    address: person.address || "",
    vehicle: person.vehicle || "Bike",
    status: person.status || "active",
    joinedDate: person.createdAt || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
    totalDeliveries: person.totalDeliveries || 0,
    rating: person.rating || 4.5
  };
};
const transformDeliveryToBackend = (person) => ({
  name: person.name,
  email: person.email,
  password: person.password,
  phone: person.phone,
  address: person.address,
  vehicle: person.vehicle,
  status: person.status
});
const deliveryTeamService = {
  // Get all delivery persons
  async getDeliveryPersons() {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/delivery-team`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch delivery team: ${response.statusText}`);
      }
      const data = await response.json();
      const persons = Array.isArray(data) ? data : data.data || [];
      return persons.map(transformDeliveryPerson);
    } catch (error) {
      console.error("Error fetching delivery team:", error);
      throw error;
    }
  },
  // Get single delivery person
  async getDeliveryPersonById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/delivery-team/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch delivery person: ${response.statusText}`);
      }
      const data = await response.json();
      return transformDeliveryPerson(data.data || data);
    } catch (error) {
      console.error("Error fetching delivery person:", error);
      throw error;
    }
  },
  // Create delivery person
  async addDeliveryPerson(person) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/delivery-team`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        },
        body: JSON.stringify(transformDeliveryToBackend(person))
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create delivery person");
      }
      const data = await response.json();
      return transformDeliveryPerson(data.data || data);
    } catch (error) {
      console.error("Error creating delivery person:", error);
      throw error;
    }
  },
  // Update delivery person
  async updateDeliveryPerson(id, person) {
    try {
      const payload = transformDeliveryToBackend(person);
      if (!payload.password) {
        delete payload.password;
      }
      const response = await fetch(`${API_BASE_URL}/admin/delivery-team/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update delivery person");
      }
      const data = await response.json();
      return transformDeliveryPerson(data.data || data);
    } catch (error) {
      console.error("Error updating delivery person:", error);
      throw error;
    }
  },
  // Delete delivery person
  async deleteDeliveryPerson(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/delivery-team/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("adminToken") || ""}`
        }
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to delete delivery person");
      }
    } catch (error) {
      console.error("Error deleting delivery person:", error);
      throw error;
    }
  }
};
export {
  deliveryTeamService as d
};
