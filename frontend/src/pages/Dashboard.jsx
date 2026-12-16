import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import "../styles/admin-dashboard.css";

function formatCreatedAt(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(date);
}

const sessions = [
  { initials: "OM", name: "Olivia Martin", detail: "UI Design Mentoring", time: "10:30 AM", status: "Confirmed" },
  { initials: "NW", name: "Noah Williams", detail: "Spanish Conversation", time: "1:00 PM", status: "Pending" },
  { initials: "MA", name: "Mia Anderson", detail: "Product Photography", time: "3:30 PM", status: "Confirmed" },
  { initials: "EL", name: "Ethan Lee", detail: "React Fundamentals", time: "5:00 PM", status: "Pending" },
];
const categories = [
  { icon: "◉", name: "Design", count: "342", tone: "blue" },
  { icon: "</>", name: "Technology", count: "298", tone: "green" },
  { icon: "文", name: "Languages", count: "245", tone: "yellow" },
  { icon: "▣", name: "Business", count: "184", tone: "pink" },
];

function AdminDashboard({ user, onLogout, onNavigateStudents, error }) {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const menu = [
    ["▦", "Dashboard"], ["♧", "Users"], ["▱", "Requests"], ["▦", "Sessions"],
    ["▤", "Categories"], ["⌁", "Reports"],
  ];
  const initials = (user?.name || "Admin").split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="sc-admin-shell">
      <aside className="sc-admin-sidebar">
        <div className="sc-admin-brand">Skill <span>Connect</span></div>
        <nav className="sc-admin-nav" aria-label="Admin navigation">
          {menu.map(([icon, label]) => (
            <button
              key={label}
              type="button"
              className={activeItem === label ? "active" : ""}
              onClick={() => setActiveItem(label)}
            >
              <span className="sc-nav-icon">{icon}</span>
              {label}
            </button>
          ))}

  <button
    type="button"
    onClick={onNavigateStudents}
  >
    <span className="sc-nav-icon">♙</span>
    Student Management
  </button>
</nav>
        <div className="sc-admin-sidebar-bottom">
          <button type="button" onClick={() => setActiveItem("Help & Support")} className={activeItem === "Help & Support" ? "active" : ""}><span className="sc-nav-icon">ⓘ</span>Help &amp; Support</button>
          <button type="button" onClick={onLogout}><span className="sc-nav-icon">↪</span>Log out</button>
        </div>
      </aside>

      <main className="sc-admin-main">
        <header className="sc-admin-topbar">
          <div className="sc-admin-welcome">
            <h1>Hello, {user?.name || "Admin"} <span>👋</span></h1>
            <p>Admin overview for Monday, 12 August</p>
          </div>
          <div className="sc-admin-profile">
            <button className="sc-notification" type="button" aria-label="Notifications">♧</button>
            <div className="sc-admin-avatar">{initials}</div>
            <div className="sc-admin-profile-name"><strong>{user?.name || "Admin"}</strong><span>Administrator</span></div>
            <span className="sc-profile-chevron">⌄</span>
          </div>
        </header>

        {error && <div className="sc-admin-error"><Alert type="error">{error}</Alert></div>}

        <section className="sc-admin-content">
          <div className="sc-admin-stats">
            <article className="sc-stat-card">
              <div className="sc-stat-icon blue">♧</div><div><span>Total Members</span><strong>2,846</strong><small>+12.5% this month</small></div>
            </article>
            <article className="sc-stat-card">
              <div className="sc-stat-icon gold">◇</div><div><span>Active Providers</span><strong>684</strong><small>+8.2% this month</small></div>
            </article>
            <article className="sc-stat-card">
              <div className="sc-stat-icon mint">➤</div><div><span>Skill Requests</span><strong>1,204</strong><small>+18.1% this month</small></div>
            </article>
          </div>

          <div className="sc-admin-panels">
            <section className="sc-admin-panel sc-sessions-panel">
              <div className="sc-panel-heading"><h2>Upcoming Sessions</h2><button type="button">View all</button></div>
              <div className="sc-session-list">
                {sessions.map((session) => (
                  <div className="sc-session-row" key={session.initials}>
                    <div className="sc-session-avatar">{session.initials}</div>
                    <div className="sc-session-person"><strong>{session.name}</strong><span>{session.detail}</span></div>
                    <time>{session.time}</time>
                    <span className={`sc-session-status ${session.status.toLowerCase()}`}>{session.status}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="sc-admin-panel sc-categories-panel">
              <div className="sc-panel-heading"><h2>Top Categories</h2><button type="button">Details</button></div>
              <div className="sc-category-list">
                {categories.map((category) => (
                  <div className="sc-category-row" key={category.name}>
                    <span className={`sc-category-icon ${category.tone}`}>{category.icon}</span>
                    <strong>{category.name}</strong><b>{category.count}</b>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <p className="sc-admin-demo-note">Dashboard preview — connect live statistics and session data as the backend features are completed.</p>
        </section>
      </main>
    </div>
  );
}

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
    return (
      <AdminDashboard
        user={user}
        onLogout={handleLogout}
        onNavigateStudents={() => navigate("/students")}
        error={error}
      />
  );
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-sm font-semibold uppercase tracking-wide text-brand-700">SkillConnect account</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome, {user?.name}</h1><p className="mt-2 text-slate-600">You are successfully signed in.</p></div>
        <Button onClick={handleLogout}>Log out</Button>
      </div>
      {error && <div className="mb-5"><Alert type="error">{error}</Alert></div>}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Your account details</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div><dt className="text-sm font-medium text-slate-500">Full name</dt><dd className="mt-1 text-base font-semibold text-slate-900">{user?.name || "Not available"}</dd></div>
          <div><dt className="text-sm font-medium text-slate-500">Email address</dt><dd className="mt-1 text-base font-semibold text-slate-900">{user?.email || "Not available"}</dd></div>
          <div><dt className="text-sm font-medium text-slate-500">Role</dt><dd className="mt-1 text-base font-semibold capitalize text-slate-900">{user?.role || "Not available"}</dd></div>
          <div><dt className="text-sm font-medium text-slate-500">Account created</dt><dd className="mt-1 text-base font-semibold text-slate-900">{formatCreatedAt(user?.created_at)}</dd></div>
        </dl>
      </div>
      <p className="mt-6 text-sm text-slate-600"><Link to="/" className="font-semibold text-brand-700 hover:underline">Return to home</Link></p>
    </section>
  );
}
