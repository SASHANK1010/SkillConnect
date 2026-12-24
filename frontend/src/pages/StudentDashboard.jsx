import logo from "../assets/Brand.png";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/student-dashboard.css";

const mentors = [
  { initials: "DK", name: "Daniel Kim", skill: "React", rating: "4.8" },
  { initials: "SG", name: "Sofia Garcia", skill: "Spanish", rating: "5.0" },
  { initials: "AP", name: "Ava Patel", skill: "Photography", rating: "4.9" },
];

const messages = [
  { initials: "ML", name: "Maya Lewis", message: "Perfect, see you at 10:30 tomorrow!", unread: "2 new" },
  { initials: "DK", name: "Daniel Kim", message: "I shared the React notes with you." },
  { initials: "SG", name: "Sofia Garcia", message: "¡Muchas gracias! That was helpful.", unread: "1 new" },
];

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.name || "Student";
  const initials = displayName
    .split(" ")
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

  return (
    <div className="student-dashboard">
      <aside className="student-sidebar">
        <Link to="/dashboard" className="student-brand">
            <img src={logo} alt="SkillConnect Logo" />
        </Link>

        <nav className="student-navigation">
          <Link to="/dashboard" className="student-nav-link active">⌂ <span>Home</span></Link>
          <Link to="/explore" className="student-nav-link">◎ <span>Explore</span></Link>
          <Link to="/explore" className="student-nav-link">⌕ <span>Find a Skill</span></Link>
          <Link to="/requests" className="student-nav-link">➤ <span>Requests</span></Link>
          <Link to="/dashboard" className="student-nav-link">▱ <span>Messages</span></Link>
          <Link to="/dashboard" className="student-nav-link">▦ <span>Schedule</span></Link>
          <Link to="/profile" className="student-nav-link">♙ <span>Profile</span></Link>
        </nav>

        <div className="student-sidebar-bottom">
          <Link to="/dashboard" className="student-nav-link">ⓘ <span>Help &amp; Support</span></Link>
          <button onClick={handleLogout} className="student-nav-link">↪ <span>Log out</span></button>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-topbar">
          <div>
            <h1>Home</h1>
            <p>Your sessions, mentors, and messages at a glance</p>
          </div>

          <div className="student-account">
            <button type="button" aria-label="Notifications">♧</button>
            <div className="student-avatar">
              {user?.avatar_url ? (
                <img
                  src={`http://localhost:8000${user.avatar_url}`}
                  alt="Profile"
                />
              ) : (
                initials
               )}
            </div>
            <div>
              <strong>{displayName}</strong>
              <span>{user?.role === "teacher" ? "Teacher" : "Student"}</span>
            </div>
          </div>
        </header>

        <div className="student-content">
          <section className="student-welcome">
            <h2>Welcome back, {displayName.split(" ")[0]}!</h2>
            <p>Here's what's next in your learning journey.</p>
          </section>

          <section className="student-upcoming">
            <div>
              <span className="student-eyebrow">UP NEXT</span>
              <h2>Prototype walkthrough</h2>
              <p>with Maya Lewis</p>
              <span className="student-session-time">◷ Tomorrow at 10:30 AM</span>
              <button type="button" onClick={() => navigate("/explore")}>
                View session <span>→</span>
              </button>
            </div>
            <div className="student-calendar-icon">✓</div>
          </section>

          <section className="student-quick-section">
            <h2>Quick actions</h2>
            <div className="student-quick-actions">
              <Link to="/explore" className="student-quick-card">
                <span className="quick-icon blue">◎</span>
                <span><strong>Explore skills</strong><small>Find your next mentor</small></span>
                <b>›</b>
              </Link>
              <Link to="/explore" className="student-quick-card">
                <span className="quick-icon gold">➤</span>
                <span><strong>New request</strong><small>Ask for learning support</small></span>
                <b>›</b>
              </Link>
              <Link to="/explore" className="student-quick-card">
                <span className="quick-icon green">▦</span>
                <span><strong>Schedule</strong><small>See your upcoming sessions</small></span>
                <b>›</b>
              </Link>
            </div>
          </section>

          <div className="student-bottom-grid">
            <section className="student-panel">
              <div className="student-panel-heading">
                <h2>Recommended mentors</h2>
                <Link to="/explore">See all</Link>
              </div>

              {mentors.map((mentor) => (
                <div className="student-list-row" key={mentor.initials}>
                  <div className="student-small-avatar">{mentor.initials}</div>
                  <div className="student-list-info">
                    <strong>{mentor.name}</strong>
                    <span>{mentor.skill}</span>
                  </div>
                  <b className="student-rating">★ {mentor.rating}</b>
                  <span className="student-chevron">›</span>
                </div>
              ))}
            </section>

            <section className="student-panel">
              <div className="student-panel-heading">
                <h2>Inbox</h2>
                <Link to="/explore">View all</Link>
              </div>

              {messages.map((message) => (
                <div className="student-list-row" key={message.initials}>
                  <div className="student-small-avatar">{message.initials}</div>
                  <div className="student-list-info">
                    <strong>{message.name}</strong>
                    <span>{message.message}</span>
                  </div>
                  {message.unread && <b className="student-unread">{message.unread}</b>}
                </div>
              ))}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
