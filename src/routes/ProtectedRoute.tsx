import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute() {
  const authed = localStorage.getItem("assetforge-auth");
  return authed ? <Outlet /> : <Navigate to="/login" replace />;
}
