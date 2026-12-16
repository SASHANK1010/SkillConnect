
import { useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import logo from "../assets/Brand.png";
import "../styles/requests.css";

const mentors = [
  {
    initials: "ML",
    name: "Maya Lewis",
    skill: "UI/UX design · Figma",
    rating: "4.9",
  },
  {
    initials: "DK",
    name: "Daniel Kim",
    skill: "React · JavaScript",
    rating: "4.8",
  },
  {
    initials: "SG",
    name: "Sofia Garcia",
    skill: "Conversational Spanish",
    rating: "5.0",
  },
];

const navigation = [
  { label: "Home", icon: "⌂", path: "/dashboard" },
  { label: "Explore", icon: "◎", path: "/explore" },
  { label: "Find a Skill", icon: "⌕", path: "/explore" },
  { label: "Requests", icon: "➤", path: "/requests" },
  { label: "Messages", icon: "▱", path: "/dashboard" },
  { label: "Schedule", icon: "▦", path: "/dashboard" },
  { label: "Profile", icon: "♙", path: "/dashboard" },
];

const times = ["9:00 AM", "10:30 AM", "1:00 PM", "3:30 PM"];

export default function Requests() {
  const { user, logout } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState(14);
  const [selectedTime, setSelectedTime] = useState("10:30 AM");
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);

  const [requestForm, setRequestForm] = useState({
  skill: "",
  description: "",
  date: "",
});

const [requestSuccess, setRequestSuccess] = useState("");

  const displayName = user?.name || "Student";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const filteredMentors = mentors.filter((mentor) =>
    `${mentor.name} ${mentor.skill}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim())
  );

function handleRequestSubmit(event) {
  event.preventDefault();
  setRequestSuccess("");

  const skill = requestForm.skill.trim();
  const description = requestForm.description.trim();

  if (!skill || !description || !requestForm.date) {
    return;
  }

  setRequestSuccess(
    `Your request for ${skill} has been created successfully.`
  );

  setRequestForm({
    skill: "",
    description: "",
    date: "",
  });

  setShowRequestForm(false);
}
  
  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  }

  return (
    <div className="requests-layout">
      <aside className="requests-sidebar">
        <Link to="/dashboard" className="requests-brand">
          <img src={logo} alt="SkillConnect" />
        </Link>

        <nav className="requests-navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`requests-nav-link ${
                item.label === "Requests" ? "active" : ""
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="requests-sidebar-bottom">
          <Link to="/dashboard" className="requests-nav-link">
            <span>ⓘ</span> Help &amp; Support
          </Link>
          <button
            type="button"
            className="requests-nav-link"
            onClick={handleLogout}
          >
            <span>↪</span> Log out
          </button>
        </div>
      </aside>

      <main className="requests-main">
        <header className="requests-header">
          <div>
            <h1>Requests &amp; Search</h1>
            <p>Find support or manage your learning requests</p>
          </div>

          <div className="requests-user">
            <button type="button" aria-label="Notifications">♧</button>
            <div className="requests-avatar">{initials}</div>
            <div>
              <strong>{displayName}</strong>
              <span>Student</span>
            </div>
          </div>
        </header>

        <div className="requests-content">
          <div className="requests-left">
            <section className="requests-banner">
              <div>
                <h2>What would you like to learn?</h2>
                <p>Tell the community what support you need.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowRequestForm(!showRequestForm)}
              >
                + &nbsp; Create Request
              </button>
            </section>

            {showRequestForm && (
  <section className="requests-create-panel">
    <div className="requests-form-heading">
      <div>
        <h2>Create a learning request</h2>
        <p>Tell mentors what you want to learn.</p>
      </div>

      <button
        type="button"
        onClick={() => setShowRequestForm(false)}
      >
        ✕
      </button>
    </div>

    <form onSubmit={handleRequestSubmit}>
      <label>
        Skill or topic
        <input
          type="text"
          placeholder="e.g. React, UI/UX Design"
          value={requestForm.skill}
          onChange={(event) =>
            setRequestForm({
              ...requestForm,
              skill: event.target.value,
            })
          }
          required
        />
      </label>

      <label>
        Description
        <textarea
          placeholder="Explain what you want to learn..."
          value={requestForm.description}
          onChange={(event) =>
            setRequestForm({
              ...requestForm,
              description: event.target.value,
            })
          }
          required
        />
      </label>

      <label>
        Preferred date
        <input
          type="date"
          value={requestForm.date}
          onChange={(event) =>
            setRequestForm({
              ...requestForm,
              date: event.target.value,
            })
          }
          min={new Date().toISOString().split("T")[0]}
          required
        />
      </label>

      <div className="requests-form-actions">
        <button type="submit">Submit Request</button>
        <button
          type="button"
          onClick={() => setShowRequestForm(false)}
        >
          Cancel
        </button>
      </div>
    </form>
  </section>
)}

{requestSuccess && (
  <div className="requests-success">
    {requestSuccess}
  </div>
)}

            <div className="requests-search-row">
              <input
                type="search"
                placeholder="Search requests and mentors"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
              >
                ☷ &nbsp; Filters
              </button>
            </div>

            {showFilters && (
              <div className="requests-filter-panel">
                Showing available recommended mentors.
              </div>
            )}

            <section className="requests-mentors">
              <div className="requests-section-heading">
                <h2>Recommended mentors</h2>
                <Link to="/explore">See all</Link>
              </div>

              {filteredMentors.length === 0 ? (
                <p className="requests-empty">No matching mentors found.</p>
              ) : (
                filteredMentors.map((mentor) => (
                  <article className="requests-mentor-card" key={mentor.initials}>
                    <div className="requests-mentor-avatar">
                      {mentor.initials}
                    </div>
                    <div className="requests-mentor-info">
                      <h3>{mentor.name}</h3>
                      <p>{mentor.skill}</p>
                      <div>
                        <span className="requests-available">Available</span>
                        <span className="requests-rating">★ {mentor.rating}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMentor(mentor)}
                    >
                      View
                    </button>
                  </article>
                ))
              )}
            </section>
          </div>

          <aside className="requests-calendar">
            <div className="requests-month">
              <button type="button" aria-label="Previous month">‹</button>
              <h2>August 2026</h2>
              <button type="button" aria-label="Next month">›</button>
            </div>

            <div className="requests-weekdays">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                <span key={index}>{day}</span>
              ))}
            </div>

            <div className="requests-days">
              {Array.from({ length: 35 }, (_, index) => {
                const day = index - 4;
                return (
                  <button
                    key={index}
                    type="button"
                    disabled={day < 1 || day > 31}
                    className={`
                      ${day === selectedDate ? "selected" : ""}
                      ${day === 19 ? "highlighted" : ""}
                    `}
                    onClick={() => setSelectedDate(day)}
                  >
                    {day >= 1 && day <= 31 ? day : ""}
                  </button>
                );
              })}
            </div>

            <h2 className="requests-slots-title">Available slots</h2>

            <div className="requests-time-slots">
              {times.map((time) => (
                <button
                  key={time}
                  type="button"
                  className={selectedTime === time ? "selected" : ""}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="requests-session-button"
              onClick={() => setShowRequestForm(true)}
            >
              Request Session
            </button>

            {selectedMentor && (
              <div className="requests-selected-mentor">
                Selected mentor: <strong>{selectedMentor.name}</strong>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
