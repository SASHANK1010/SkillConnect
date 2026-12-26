
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Brand.png";
import useAuth from "../hooks/useAuth";
import { getSkills } from "../api/skills";
import "../styles/explore-skills.css";

export default function Explore() {
  const { user, logout } = useAuth();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSkills() {
      try {
        const data = await getSkills();
        setSkills(data);
      } catch (err) {
        setError(err.message || "Unable to load skills.");
      } finally {
        setLoading(false);
      }
    }

    loadSkills();
  }, []);

  const categories = [
    ...new Set(skills.map((skill) => skill.category).filter(Boolean)),
  ];

  const recentSkills = [...skills]
    .sort(
      (a, b) =>
        new Date(b.created_at || 0) - new Date(a.created_at || 0)
    )
    .slice(0, 6);

  const displayName =
    user?.name || user?.email?.split("@")[0] || "Student";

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
    } catch (err) {
      console.error("Logout failed:", err.message);
    }
  }

  return (
    <div className="explore-layout">
      <aside className="explore-sidebar">
        <Link to="/dashboard" className="explore-brand">
          <img
            src={logo}
            alt="SkillConnect"
            className="explore-brand-image"
          />
        </Link>

        <nav className="explore-navigation">
          <Link to="/dashboard" className="explore-nav-link">
            <span className="explore-nav-icon">⌂</span>
            Home
          </Link>

          <Link to="/explore" className="explore-nav-link active">
            <span className="explore-nav-icon">◎</span>
            Explore
          </Link>

          <Link to="/find-a-skill" className="explore-nav-link">
            <span className="explore-nav-icon">⌕</span>
            Find a Skill
          </Link>

          {(user?.role === "teacher" || user?.role === "admin") && (
            <Link to="/manage-skills" className="explore-nav-link">
              <span className="explore-nav-icon">▤</span>
              Manage Skills
            </Link>
          )}

          <Link to="/requests" className="explore-nav-link">
            <span className="explore-nav-icon">➤</span>
            Requests
          </Link>

          <Link to="/profile" className="explore-nav-link">
            <span className="explore-nav-icon">♙</span>
            Profile
          </Link>
        </nav>

        <div className="explore-sidebar-bottom">
          <Link to="/dashboard" className="explore-nav-link">
            <span className="explore-nav-icon">?</span>
            Help & Support
          </Link>

          <button
            type="button"
            className="explore-nav-link explore-logout"
            onClick={handleLogout}
          >
            <span className="explore-nav-icon">⇥</span>
            Log out
          </button>
        </div>
      </aside>

      <main className="explore-main">
        <header className="explore-header">
          <div>
            <h1>Explore SkillConnect</h1>
            <p>Discover skills, explore new interests and connect with learners.</p>
          </div>

          <div className="explore-user">
            <div className="explore-avatar">{initials || "ST"}</div>
            <div className="explore-user-details">
              <strong>{displayName}</strong>
              <span>{user?.role || "Student"}</span>
            </div>
          </div>
        </header>

        <section className="explore-content">
          <div className="discovery-banner">
            <div>
              <h2>Learn something new. Share what you know.</h2>
              <p>
                Explore learning opportunities and connect with people
                who share your interests.
              </p>
              <Link to="/find-a-skill" className="discovery-button">
                Find a Skill
              </Link>
            </div>
          </div>

          <div className="discovery-heading">
            <h2>Explore Categories</h2>
            <p>Discover different areas of learning on SkillConnect.</p>
          </div>

          {loading ? (
            <div className="explore-empty">Loading categories...</div>
          ) : error ? (
            <div className="explore-empty">{error}</div>
          ) : categories.length === 0 ? (
            <div className="explore-empty">
              No skill categories are available yet.
            </div>
          ) : (
            <div className="discovery-category-grid">
              {categories.map((category) => (
                <Link
                  to="/find-a-skill"
                  className="discovery-category-card"
                  key={category}
                >
                  <span>✦</span>
                  <h3>{category}</h3>
                  <p>
                    Explore skills in {category}.
                  </p>
                </Link>
              ))}
            </div>
          )}

          <div className="discovery-heading">
            <h2>Recently Added Skills</h2>
            <p>Take a look at the latest learning opportunities.</p>
          </div>

          {loading ? (
            <div className="explore-empty">Loading recent skills...</div>
          ) : recentSkills.length === 0 ? (
            <div className="explore-empty">
              No skills have been added yet.
            </div>
          ) : (
            <div className="discovery-recent-grid">
              {recentSkills.map((skill) => (
                <article className="explore-person-card" key={skill.id}>
                  <span className="explore-teaching">
                    {skill.category}
                  </span>
                  <h3>{skill.title}</h3>
                  <p className="explore-person-description">
                    {skill.description || "Explore this learning opportunity."}
                  </p>
                  <p>
                    <strong>Level:</strong> {skill.level}
                  </p>
                  <p>
                    <strong>Duration:</strong> {skill.hours} hours
                  </p>
                  <p>
                    <strong>Provider:</strong>{" "}
                    {skill.creator_name || "SkillConnect Member"}
                  </p>
                </article>
              ))}
            </div>
          )}

          <div className="discovery-footer">
            <h2>Ready to start learning?</h2>
            <p>Find a skill that matches your interests and learning goals.</p>
            <Link to="/find-a-skill" className="discovery-button">
              Browse All Skills
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
