import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import useAuth from "../../hooks/useAuth";

export default function Layout() {
  const { pathname } = useLocation();
  const { user, loading } = useAuth();

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isDashboard =
  pathname === "/dashboard" ||
  pathname === "/explore" ||
  pathname === "/find-a-skill" ||
  pathname === "/requests" ||
  pathname === "/profile" ||
  pathname === "/manage-skills";

  if (isAuthPage || (isDashboard && !loading && user)) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}