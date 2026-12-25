
import { Link } from "react-router-dom";
import Alert from "../components/ui/Alert";
import StudentDashboardLayout from "./StudentDashboardLayout";
import "../styles/manage-skills.css";

const sessions = [
  { initials: "OM", name: "Olivia Martin", detail: "UI Design Mentoring", time: "10:30 AM", status: "Confirmed" },
  { initials: "NW", name: "Noah Williams", detail: "Spanish Conversation", time: "1:00 PM", status: "Pending" },
  { initials: "MA", name: "Mia Anderson", detail: "Product Photography", time: "3:30 PM", status: "Confirmed" },
  { initials: "EL", name: "Ethan Lee", detail: "React Fundamentals", time: "5:00 PM", status: "Pending" },
];

const categories = [
  { icon: "◉", name: "Design", count: "342" },
  { icon: "</>", name: "Technology", count: "298" },
  { icon: "文", name: "Languages", count: "245" },
  { icon: "▣", name: "Business", count: "184" },
];

export default function AdminDashboard({ error }) {
  return (
    <StudentDashboardLayout
      title="Admin Dashboard"
      description="Manage your SkillConnect platform"
    >
      <section className="explore-content manage-content">
        {error && (
          <div className="admin-error">
            <Alert type="error">{error}</Alert>
          </div>
        )}

        <div className="student-welcome">
          <h2>Welcome back, Admin! 👋</h2>
          <p>Here is an overview of your platform.</p>
        </div>

        <div className="manage-stats">
            <div className="manage-stat-card">
                <span>Total Members</span>
                <strong>2,846</strong>
            </div>

            <div className="manage-stat-card">
                <span>Active Providers</span>
                <strong>684</strong>
            </div>

            <div className="manage-stat-card">
                <span>Skill Requests</span>
                <strong>1,204</strong>
            </div>
            
          
        </div>

        <div className="admin-panels-grid manage-stats">
          <section className="manage-stat-card admin-panel-card">
            <div className="student-panel-heading">
              <h2>Upcoming Sessions</h2>
              <Link to="/requests">View all</Link>
            </div>

            {sessions.map((session) => (
              <div className="student-list-row" key={session.initials}>
                <div className="student-small-avatar">
                  {session.initials}
                </div>

                <div className="student-list-info">
                  <strong>{session.name}</strong>
                  <span>{session.detail}</span>
                </div>

                <span className="admin-session-time">{session.time}</span>
                <span className="admin-session-status">
                  {session.status}
                </span>
              </div>
            ))}
          </section>

          <section className="manage-stat-card admin-panel-card">
            <div className="student-panel-heading">
              <h2>Top Categories</h2>
              <Link to="/manage-skills">Details</Link>
            </div>

            {categories.map((category) => (
              <div className="student-list-row" key={category.name}>
                <div className="student-small-avatar">
                  {category.icon}
                </div>

                <div className="student-list-info">
                  <strong>{category.name}</strong>
                </div>

                <strong>{category.count}</strong>
              </div>
            ))}
          </section>
        </div>

        <p className="admin-demo-note">
          Dashboard preview — statistics and session information are
          currently sample data.
        </p>
      </section>
    </StudentDashboardLayout>
  );
}
