// src/services/api.js
import axios from "axios";

const API_BASE =
  process.env.REACT_APP_API_URL?.replace(/\/$/, "") ||
  "https://message-dashboard-vju3.onrender.com/api/messages";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export const sendMessage = async (payload) => {
  // payload: { from, to, body }
  const res = await api.post("/send", payload);
  // controller returns created doc under res.data (201)
  return res.data;
};

export const fetchMessages = async () => {
  const res = await api.get("/all");
  return res.data;
};

export default api;
