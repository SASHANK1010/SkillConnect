import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function GuestRoute() {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-8 text-center">Loading...</p>;
  if (user) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
