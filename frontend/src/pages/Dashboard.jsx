import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import StudentDashboard from "./StudentDashboard";
import AdminDashboard from "./AdminDashboard";



export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  if (user?.role === "admin") {
  return <AdminDashboard error={error} />;
}

  return <StudentDashboard />;
}
