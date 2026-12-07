// src/utils/auth.js
import api from "../lib/api";

export const logout = () => {
  // Notify backend session logout (best-effort)
  api.post("/api/logout").catch(() => {});

  // Clear auth data from all storage
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminInfo");
  localStorage.removeItem("rememberMe");

  sessionStorage.removeItem("adminToken");
  sessionStorage.removeItem("adminInfo");
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");

  // Delayed redirect (SweetAlert ke baad)
  setTimeout(() => {
    window.location.replace("/login");
  }, 100);
};

export const isAuthenticated = () => {
  const rememberMe = localStorage.getItem("rememberMe") === "true";
  if (rememberMe) {
    return !!localStorage.getItem("adminToken");
  }
  return !!sessionStorage.getItem("adminToken");
};

