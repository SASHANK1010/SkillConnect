
import logo from "../assets/Brand.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/student-dashboard.css";

export default function StudentDashboardLayout({
  title,
  description,
  children,
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const displayName = user?.name || "Student";

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  }

  const menu = [
    { path: "/dashboard", icon: "⌂", label: "Home" },
    { path: "/explore", icon: "◎", label: "Explore" },
    { path: "/explore", icon: "⌕", label: "Find a Skill" },

    ...(user?.role === "teacher" || user?.role === "admin"
      ? [
          {
            path: "/manage-skills",
            icon: "▤",
            label: "Manage Skills",
          },
        ]
      : []),

    ...(user?.role === "admin"
      ? [
          {
            path: "/students",
            icon: "♙",
            label: "Student Management",
          },
        ]
      : []),

    { path: "/requests", icon: "➤", label: "Requests" },
    { path: "/dashboard", icon: "▱", label: "Messages" },
    { path: "/dashboard", icon: "▦", label: "Schedule" },
    { path: "/profile", icon: "♙", label: "Profile" },
  ];

  return (
    <div className="student-dashboard">
      <aside className="student-sidebar">
        <Link to="/dashboard" className="student-brand">
          <img src={logo} alt="SkillConnect Logo" />
        </Link>

        <nav className="student-navigation">
          {menu.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`student-nav-link ${
                pathname === item.path &&
                ["Home", "Profile", "Requests", "Explore"].includes(item.label)
                  ? "active"
                  : ""
              }`}
            >
              {item.icon} <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="student-sidebar-bottom">
          <Link to="/dashboard" className="student-nav-link">
            ⓘ <span>Help &amp; Support</span>
          </Link>

          <button onClick={handleLogout} className="student-nav-link">
            ↪ <span>Log out</span>
          </button>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-topbar">
          <div>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>

          <div className="student-account">
            <button type="button" aria-label="Notifications">
              ♧
            </button>

            <div className="student-avatar">
              {user?.avatar_url ? (
                <img
                  src={`http://localhost:8000${user.avatar_url}`}
                  alt="Profile"
                  className="dashboard-avatar-image"
                />
              ) : (
                initials
              )}
            </div>

            <div>
              <strong>{displayName}</strong>
              <span>
                {user?.role
                  ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                  : "Student"}
              </span>
            </div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
