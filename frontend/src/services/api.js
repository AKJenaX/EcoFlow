const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export function isTokenExpired(token) {
  if (!token || typeof token !== "string") return true;
  const parts = token.split(".");
  if (parts.length !== 3) return true;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    if (typeof payload.exp === "number" && Date.now() >= payload.exp * 1000) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

export function hasValidAccessToken() {
  const token = localStorage.getItem("accessToken");
  if (!token || isTokenExpired(token)) {
    localStorage.removeItem("accessToken");
    return false;
  }
  return true;
}

function handleUnauthorized(path) {
  if (path.startsWith("/auth/")) return;
  localStorage.removeItem("accessToken");
  if (
    typeof window !== "undefined" &&
    !window.location.pathname.startsWith("/login") &&
    !window.location.pathname.startsWith("/register")
  ) {
    window.location.replace("/login");
  }
}

function getHeaders() {
  const token = localStorage.getItem("accessToken");
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

export function getApiErrorMessage(err, fallback = "API unavailable — showing mock data.") {
  if (err?.status === 401) return "Session expired — redirecting to login…";
  return fallback;
}

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...getHeaders(), ...options.headers },
  });
  if (res.status === 401) {
    handleUnauthorized(path);
  }
  if (!res.ok) {
    const error = new Error(`API error: ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res;
}

async function request(path, options = {}) {
  const res = await apiFetch(path, options);
  return res.json();
}

export const getAuthorities = () => request("/authority");
export const addAuthority = (data) => request("/authority/add", { method: "POST", body: JSON.stringify(data) });
export const updateAuthority = (id, data) => request(`/authority/update/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteAuthority = (id) => request(`/authority/delete/${id}`, { method: "DELETE" });

export const getDrivers = () => request("/driver");
export const addDriver = (data) => request("/driver/add", { method: "POST", body: JSON.stringify(data) });
export const updateDriver = (id, data) => request(`/driver/update/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteDriver = (id) => request(`/driver/delete/${id}`, { method: "DELETE" });

export const getVehicles = () => request("/vehicle");
export const addVehicle = (data) => request("/vehicle/add", { method: "POST", body: JSON.stringify(data) });
export const updateVehicle = (id, data) => request(`/vehicle/update/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteVehicle = (id) => request(`/vehicle/delete/${id}`, { method: "DELETE" });

export const getBins = () => request("/bin");
export const getBinPrediction = (id) => request(`/bin/${id}/prediction`);
export const addBin = (data) => request("/bin/add", { method: "POST", body: JSON.stringify(data) });
export const updateBin = (id, data) => request(`/bin/update/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteBin = (id) => request(`/bin/delete/${id}`, { method: "DELETE" });

export const getIot = () => request("/iot");
export const getAnalytics = () => request("/analytics/overview");
export const getIncidents = () => request("/incidents");
export const getAnomalies = () => request("/anomalies");
export const getComplaints = () => request("/complaints");
export const optimizeRoute = (threshold) => request(`/api/routes/optimize?threshold=${threshold}`);

export const login = (username, password) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

export const generateMfaSecret = (tempToken) =>
  request("/auth/mfa/generate", {
    method: "POST",
    headers: { "Authorization": `Bearer ${tempToken}` }
  });

export const verifyMfaCode = (tempToken, code) =>
  request("/auth/mfa/verify", {
    method: "POST",
    headers: { "Authorization": `Bearer ${tempToken}` },
    body: JSON.stringify({ code })
  });

export const register = (username, password, accessCode) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, password, accessCode }),
  });

// ── Pickup Requests ──────────────────────────────────────────────────────────
export const getPickupRequests = (status) =>
  request(`/api/pickup-requests${status ? `?status=${status}` : ""}`);

export const createPickupRequest = (data) =>
  request("/api/pickup-requests", { method: "POST", body: JSON.stringify(data) });

export const updatePickupRequest = (id, data) =>
  request(`/api/pickup-requests/${id}`, { method: "PUT", body: JSON.stringify(data) });

export const deletePickupRequest = (id) =>
  request(`/api/pickup-requests/${id}`, { method: "DELETE" });

