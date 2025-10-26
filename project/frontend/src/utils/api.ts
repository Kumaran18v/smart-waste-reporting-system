// For local development
const API_BASE_URL = "http://localhost:5000";

// For production
const API_BASE_URL = "https://smart-waste-reporting-system.onrender.com";

// Auto switch
export const API_URL = import.meta.env.PROD ? API_BASE_URL : "http://localhost:5000";
