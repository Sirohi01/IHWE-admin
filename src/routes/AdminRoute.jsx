import { Navigate } from "react-router-dom";
import { isCurrentUserAdmin } from "../utils/roles";

export default function AdminRoute({ children }) {
  if (!isCurrentUserAdmin()) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}
