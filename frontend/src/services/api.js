const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8000";

function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, value);
    }
  });
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export async function uploadCSV(formData) {
  const response = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    body: formData,
  });
  return response.json();
}

export async function getSummary() {
  const response = await fetch(`${API_BASE}/summary`);
  return response.json();
}

export async function getAnalytics(period = "day") {
  const response = await fetch(`${API_BASE}/analytics?period=${period}`);
  return response.json();
}

export async function getInventory(params = {}) {
  const response = await fetch(`${API_BASE}/inventory${buildQuery(params)}`);
  return response.json();
}

export async function getRegions() {
  const response = await fetch(`${API_BASE}/regions`);
  return response.json();
}

export async function getAlerts() {
  const response = await fetch(`${API_BASE}/alerts`);
  return response.json();
}

export async function getReports() {
  const response = await fetch(`${API_BASE}/reports`);
  return response.json();
}





