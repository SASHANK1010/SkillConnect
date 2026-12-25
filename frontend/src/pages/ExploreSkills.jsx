import logo from "../assets/Brand.png";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import {
  getSkills,
  getSkillMaterialUrl,
} from "../api/skills";
import "../styles/explore-skills.css";



export default function ExploreSkills() {
  const { user, logout } = useAuth();
  const navigation = [
  { label: "Home", icon: "⌂", path: "/dashboard" },
  { label: "Explore", icon: "◎", path: "/explore" },
  { label: "Find a Skill", icon: "⌕", path: "/explore" },

  ...(user?.role === "teacher" || user?.role === "admin"
    ? [{ label: "Manage Skills", icon: "▤", path: "/manage-skills" }]
    : []),

  { label: "Requests", icon: "➤", path: "/requests" },
  { label: "Messages", icon: "▱", path: "/messages" },
  { label: "Schedule", icon: "▦", path: "/schedule" },
  { label: "Profile", icon: "♙", path: "/profile" },
];
  const [skills, setSkills] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Skills");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
const [selectedLevel, setSelectedLevel] = useState("All Levels");
const [selectedDuration, setSelectedDuration] = useState("All Durations");
const [sortBy, setSortBy] = useState("newest");
  useEffect(() => {
  async function loadSkills() {
    try {
      setLoading(true);
      setError("");

      const data = await getSkills();
      setSkills(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  loadSkills();
}, []);

const filteredSkills = useMemo(() => {
  let result = skills.filter((skill) => {
    const matchesCategory =
      activeCategory === "All Skills" ||
      skill.category === activeCategory;

    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      skill.title?.toLowerCase().includes(search) ||
      skill.code?.toLowerCase().includes(search) ||
      skill.category?.toLowerCase().includes(search) ||
      skill.creator_name?.toLowerCase().includes(search) ||
      skill.description?.toLowerCase().includes(search);

    const matchesLevel =
      selectedLevel === "All Levels" ||
      skill.level === selectedLevel;

    const hours = Number(skill.hours) || 0;

    let matchesDuration = true;

    if (selectedDuration === "Under 2 hours") {
      matchesDuration = hours < 2;
    } else if (selectedDuration === "2–5 hours") {
      matchesDuration = hours >= 2 && hours <= 5;
    } else if (selectedDuration === "Over 5 hours") {
      matchesDuration = hours > 5;
    }

    return (
      matchesCategory &&
      matchesSearch &&
      matchesLevel &&
      matchesDuration
    );
  });

  result = [...result];

  if (sortBy === "newest") {
    result.sort(
      (a, b) =>
        new Date(b.created_at || 0) - new Date(a.created_at || 0)
    );
  } else if (sortBy === "oldest") {
    result.sort(
      (a, b) =>
        new Date(a.created_at || 0) - new Date(b.created_at || 0)
    );
  } else if (sortBy === "shortest") {
    result.sort(
      (a, b) => Number(a.hours || 0) - Number(b.hours || 0)
    );
  } else if (sortBy === "longest") {
    result.sort(
      (a, b) => Number(b.hours || 0) - Number(a.hours || 0)
    );
  }

  return result;
}, [
  skills,
  activeCategory,
  searchTerm,
  selectedLevel,
  selectedDuration,
  sortBy,
]);

const categories = useMemo(() => {
  const skillCategories = [
    ...new Set(
      skills
        .map((skill) => skill.category)
        .filter(Boolean)
    ),
  ];

  return ["All Skills", ...skillCategories];
}, [skills]);

  const displayName = user?.name || user?.email?.split("@")[0] || "Student";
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
    } catch (error) {
      console.error("Logout failed:", error.message);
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
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`explore-nav-link ${
                item.label === "Explore" ? "active" : ""
              }`}
            >
              <span className="explore-nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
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
            <h1>Explore Skills & People</h1>
            <p>Find the right person for your next learning goal</p>
          </div>

          <div className="explore-user">
            <button
              type="button"
              className="explore-notification"
              aria-label="Notifications"
            >
              ♧
            </button>

            <div className="explore-avatar">{initials || "ST"}</div>

            <div className="explore-user-details">
              <strong>{displayName}</strong>
              <span>{user?.role || "Student"}</span>
            </div>
          </div>
        </header>

        <section className="explore-content">
          <div className="explore-search-row">
            <div className="explore-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search by skill, topic, or person..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <button
              type="button"
              className="explore-filter-button"
              onClick={() => setShowFilters(!showFilters)}
            >
              ☷ Filters
            </button>
          </div>

          {showFilters && (
  <div className="explore-filter-panel">
    <strong>Advanced Filters</strong>

    <div className="explore-filter-controls">
      <label>
        Skill Level
        <select
          value={selectedLevel}
          onChange={(event) => setSelectedLevel(event.target.value)}
        >
          <option value="All Levels">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </label>

      <label>
        Duration
        <select
          value={selectedDuration}
          onChange={(event) => setSelectedDuration(event.target.value)}
        >
          <option value="All Durations">All Durations</option>
          <option value="Under 2 hours">Under 2 hours</option>
          <option value="2–5 hours">2–5 hours</option>
          <option value="Over 5 hours">Over 5 hours</option>
        </select>
      </label>

      <label>
        Sort By
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="shortest">Shortest Duration</option>
          <option value="longest">Longest Duration</option>
        </select>
      </label>

      <button
        type="button"
        onClick={() => {
          setSelectedLevel("All Levels");
          setSelectedDuration("All Durations");
          setSortBy("newest");
        }}
      >
        Clear Filters
      </button>
    </div>
  </div>
)}

          <div className="explore-categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`explore-category ${
                  activeCategory === category ? "selected" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="explore-section-heading">
            <h2>Recommended for you</h2>
            <span>
              Sort by: {
                {
                  newest: "Newest First",
                  oldest: "Oldest First",
                  shortest: "Shortest Duration",
                  longest: "Longest Duration",
                }[sortBy]
              } ↓
            </span>
          </div>

          {loading ? (
  <div className="explore-empty">
    Loading available skills...
  </div>
) : error ? (
  <div className="explore-empty">
    {error}
  </div>
) : filteredSkills.length === 0 ? (
  <div className="explore-empty">
    No matching skills found. Try another search.
  </div>
) : (
  <div className="explore-people-grid">
    {filteredSkills.map((skill) => (
      <article
        className="explore-person-card"
        key={skill.id}
      >
        <div className="explore-person-top">
          <div className="explore-person-avatar">
            {(skill.creator_name || "SK")
              .split(" ")
              .filter(Boolean)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>

          <div className="explore-person-info">
            <h3>{skill.title}</h3>
            <p>{skill.creator_name || "SkillConnect Member"}</p>
          </div>
        </div>

        <span className="explore-teaching">
          {skill.category}
        </span>

        <div className="explore-skill-tag">
          {skill.level || "All Levels"}
        </div>

        <p className="explore-person-description">
          {skill.description}
        </p>

        <p>
          <strong>Duration:</strong> {skill.hours} hours
        </p>

        {skill.material_path ? (
          <a
            className="explore-view-profile"
            href={getSkillMaterialUrl(skill.id)}
          >
            Download Learning Material
          </a>
        ) : (
          <p>No learning material uploaded yet.</p>
        )}
      </article>
    ))}
  </div>
)}
        </section>
      </main>
    </div>
  );
}
