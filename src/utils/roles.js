// Role helpers — derive role from the JWT payload first so editing adminInfo in storage cannot escalate UI privileges.
export const getAdminInfo = () => {
  try {
    return JSON.parse(localStorage.getItem("adminInfo") || sessionStorage.getItem("adminInfo") || "{}");
  } catch {
    return {};
  }
};

export const getTokenRole = () => {
  try {
    const token = localStorage.getItem("adminToken") || sessionStorage.getItem("adminToken");
    if (!token || token.split(".").length !== 3) return "";
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload?.role || "";
  } catch {
    return "";
  }
};

export const isSuperAdminRole = (role = "") => {
  const slug = String(role).toLowerCase().replace(/[^a-z]/g, "");
  return slug === "superadmin" || slug === "ihwesuperadministrator";
};

export const isAdminRole = (role = "") => {
  if (isSuperAdminRole(role)) return true;
  const slug = String(role).toLowerCase().replace(/[^a-z]/g, "");
  return slug === "admin" || slug === "superadministrator";
};

export const isCurrentUserSuperAdmin = () => isSuperAdminRole(getTokenRole() || getAdminInfo().role);
export const isCurrentUserAdmin = () => isAdminRole(getTokenRole() || getAdminInfo().role);
