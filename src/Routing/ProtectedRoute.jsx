import { Navigate, Outlet } from "react-router";
import { getUser } from "../services/userServices";

export default function ProtectedRoute() {
  return getUser() ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location.pathname }} />
  );
}
