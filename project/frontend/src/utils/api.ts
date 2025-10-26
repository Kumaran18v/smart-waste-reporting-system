// src/utils/api.ts

// Automatically switch between local & production API
export const API_BASE_URL = import.meta.env.PROD
  ? "https://smart-waste-reporting-system.onrender.com"
  : "http://localhost:5000";

// Example API calls
export const getReports = async () => {
  const res = await fetch(`${API_BASE_URL}/api/reports`);
  if (!res.ok) throw new Error("Failed to fetch reports");
  return res.json();
};

export const submitReport = async (data: any) => {
  const res = await fetch(`${API_BASE_URL}/api/reports`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit report");
  return res.json();
};
