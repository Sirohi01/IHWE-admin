import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated, logout } from "../utils/auth";
import api from "../lib/api";

const isTokenStructurallyValid = () => {
  const token = localStorage.getItem("adminToken") || sessionStorage.getItem("adminToken");
  if (!token || token.split(".").length !== 3) return false;
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    if (payload?.exp && payload.exp * 1000 < Date.now()) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
};

export default function ProtectedRoute() {
  const [verified, setVerified] = useState(() => isAuthenticated() && isTokenStructurallyValid());

  useEffect(() => {
    if (!verified) return;
    let active = true;
    api.get("/api/verify-token").catch((err) => {
      if (active && err?.response?.status === 401) {
        logout();
        setVerified(false);
      }
    });
    return () => {
      active = false;
    };
  }, [verified]);

  if (!verified) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
