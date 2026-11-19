import { a as apiPut, b as apiGet } from "./router-C-sAzpgm.mjs";
const ENDPOINT = "/payments/settings";
const paymentsService = {
  /** Fetch the current payment settings from the backend. */
  async getSettings() {
    const response = await apiGet(ENDPOINT);
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || "Failed to fetch payment settings");
    }
    const data = await response.json();
    return data.settings ?? data;
  },
  /** Save (upsert) payment settings to the backend. */
  async updateSettings(settings) {
    const response = await apiPut(ENDPOINT, settings);
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || "Failed to save payment settings");
    }
    const data = await response.json();
    return data.settings ?? data;
  }
};
export {
  paymentsService as p
};
