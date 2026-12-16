import logo from "../assets/Brand.png";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/explore-skills.css";

const categories = [
  "All Skills",
  "Design",
  "Technology",
  "Languages",
  "Creative",
  "Business",
];

const people = [
  {
    id: 1,
    name: "Maya Lewis",
    initials: "ML",
    profession: "Product Designer",
    skill: "UI/UX Design",
    category: "Design",
    rating: "4.9",
    description: "Friendly, practical sessions tailored to your current level and goals.",
  },
  {
    id: 2,
    name: "Daniel Kim",
    initials: "DK",
    profession: "Frontend Engineer",
    skill: "React",
    category: "Technology",
    rating: "4.8",
    description: "Friendly, practical sessions tailored to your current level and goals.",
  },
  {
    id: 3,
    name: "Sofia Garcia",
    initials: "SG",
    profession: "Language Coach",
    skill: "Spanish",
    category: "Languages",
    rating: "5.0",
    description: "Friendly, practical sessions tailored to your current level and goals.",
  },
  {
    id: 4,
    name: "Jon Bell",
    initials: "JB",
    profession: "Music Producer",
    skill: "Guitar",
    category: "Creative",
    rating: "4.7",
    description: "Friendly, practical sessions tailored to your current level and goals.",
  },
  {
    id: 5,
    name: "Ava Patel",
    initials: "AP",
    profession: "Photographer",
    skill: "Photography",
    category: "Creative",
    rating: "4.9",
    description: "Friendly, practical sessions tailored to your current level and goals.",
  },
  {
    id: 6,
    name: "Liam Walker",
    initials: "LW",
    profession: "Marketing Lead",
    skill: "Brand Strategy",
    category: "Business",
    rating: "4.8",
    description: "Friendly, practical sessions tailored to your current level and goals.",
  },
];

const navigation = [
  { label: "Home", icon: "⌂", path: "/dashboard" },
  { label: "Explore", icon: "◎", path: "/explore" },
  { label: "Find a Skill", icon: "⌕", path: "/explore" },
  { label: "Requests", icon: "➤", path: "/requests" },
  { label: "Messages", icon: "▱", path: "/messages" },
  { label: "Schedule", icon: "▦", path: "/schedule" },
  { label: "Profile", icon: "♙", path: "/profile" },
];

export default function ExploreSkills() {
  const { user, logout } = useAuth();
  const [activeCategory, setActiveCategory] = useState("All Skills");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filteredPeople = useMemo(() => {
    return people.filter((person) => {
      const matchesCategory =
        activeCategory === "All Skills" ||
        person.category === activeCategory;

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        person.name.toLowerCase().includes(search) ||
        person.profession.toLowerCase().includes(search) ||
        person.skill.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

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
              <strong>Explore people by category</strong>
              <p>Select a category below to filter the recommendations.</p>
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
            <span>Sort by: Most relevant ↓</span>
          </div>

          {filteredPeople.length === 0 ? (
            <div className="explore-empty">
              No matching people found. Try another search.
            </div>
          ) : (
            <div className="explore-people-grid">
              {filteredPeople.map((person) => (
                <article className="explore-person-card" key={person.id}>
                  <div className="explore-person-top">
                    <div className="explore-person-avatar">
                      {person.initials}
                    </div>

                    <div className="explore-person-info">
                      <h3>{person.name}</h3>
                      <p>{person.profession}</p>
                    </div>

                    <div className="explore-rating">
                      <span>☆</span> {person.rating}
                    </div>
                  </div>

                  <span className="explore-teaching">TEACHING</span>

                  <div className="explore-skill-tag">
                    {person.skill}
                  </div>

                  <p className="explore-person-description">
                    {person.description}
                  </p>

                  <button
                    type="button"
                    className="explore-view-profile"
                    onClick={() =>
                      alert(`${person.name}'s profile will be available soon.`)
                    }
                  >
                    View Profile
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
