import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import {
  createRequest,
  getRequests,
  updateRequest,
  deleteRequest,
} from "../api/requests";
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
  const [myRequests, setMyRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(true);
const [requestsError, setRequestsError] = useState("");
const [editingRequestId, setEditingRequestId] = useState(null);

const [editForm, setEditForm] = useState({
  skill: "",
  description: "",
  date: "",
});

const [actionLoading, setActionLoading] = useState(false);
useEffect(() => {
  async function loadRequests() {
    try {
      setRequestsLoading(true);
      const data = await getRequests();
      setMyRequests(data);
      setRequestsError("");
    } catch (error) {
      setRequestsError(error.message);
    } finally {
      setRequestsLoading(false);
    }
  }

  loadRequests();
}, []);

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
const [requestError, setRequestError] = useState("");
const [requestLoading, setRequestLoading] = useState(false);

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


async function handleRequestSubmit(event) {
  event.preventDefault();

  setRequestSuccess("");
  setRequestError("");

  const skill = requestForm.skill.trim();
  const description = requestForm.description.trim();

  if (!skill || !description || !requestForm.date) {
    setRequestError("Please complete all fields.");
    return;
  }

  try {
    setRequestLoading(true);

    await createRequest({
  skill,
  description,
  preferred_date: requestForm.date,
});

const updatedRequests = await getRequests();
setMyRequests(updatedRequests);

    setRequestSuccess(
      `Your request for ${skill} has been saved successfully!`
    );

    setRequestForm({
      skill: "",
      description: "",
      date: "",
    });

    setShowRequestForm(false);
  } catch (error) {
    setRequestError(error.message);
  } finally {
    setRequestLoading(false);
  }
}


function handleEditClick(request) {
  setEditingRequestId(request.id);

  setEditForm({
    skill: request.skill,
    description: request.description,
    date: request.preferred_date.slice(0, 10),
  });

  setRequestError("");
  setRequestSuccess("");
}

async function handleUpdateRequest(event) {
  event.preventDefault();

  setRequestError("");
  setRequestSuccess("");

  const skill = editForm.skill.trim();
  const description = editForm.description.trim();

  if (!skill || !description || !editForm.date) {
    setRequestError("Please complete all fields.");
    return;
    
  }
  // Check that the selected date is not in the past
  const today = new Date();
today.setHours(0, 0, 0, 0);

const selectedDate = new Date(`${editForm.date}T00:00:00`);

if (selectedDate < today) {
  setRequestError("Please choose today or a future date.");
  return;
}

  try {
    setActionLoading(true);

    await updateRequest(editingRequestId, {
      skill,
      description,
      preferred_date: editForm.date,
    });

    const updatedRequests = await getRequests();
    setMyRequests(updatedRequests);

    setEditingRequestId(null);

    setRequestSuccess("Learning request updated successfully!");
  } catch (error) {
    setRequestError(error.message);
  } finally {
    setActionLoading(false);
  }
}

async function handleDeleteRequest(id) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this learning request?"
  );

  if (!confirmed) return;

  setRequestError("");
  setRequestSuccess("");

  try {
    setActionLoading(true);

    await deleteRequest(id);

    setMyRequests((previousRequests) =>
      previousRequests.filter((request) => request.id !== id)
    );

    setRequestSuccess("Learning request deleted successfully!");
  } catch (error) {
    setRequestError(error.message);
  } finally {
    setActionLoading(false);
  }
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
              <span>
                {user?.role
                  ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                  : "Student"}
              </span>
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

              {(user?.role === "student" || user?.role === "admin") && (
                <button
                  type="button"
                  onClick={() => setShowRequestForm(!showRequestForm)}
                >
                  + &nbsp; Create Request
                </button>
              )}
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
        <button
          type="submit"
          disabled={requestLoading || actionLoading}
        >
          {requestLoading ? "Submitting..." : "Submit Request"}
        </button>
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

{requestError && (
  <div className="requests-error">
    {requestError}
  </div>
)}



<section className="my-requests-section">
  <div className="requests-section-heading">
    <h2>
  {user?.role === "teacher"
    ? "Student Learning Requests"
    : user?.role === "admin"
      ? "All Learning Requests"
      : "My Learning Requests"}
</h2>
    <span>{myRequests.length} requests</span>
  </div>

  {requestsLoading ? (
    <p>Loading your requests...</p>
  ) : requestsError ? (
    <p className="requests-error">{requestsError}</p>
  ) : myRequests.length === 0 ? (
    <p className="requests-empty">
      You haven't created any learning requests yet.
    </p>
  ) : (
    myRequests.map((request) => (
      <article className="my-request-card" key={request.id}>
        {editingRequestId === request.id ? (
          <form
            className="my-request-edit-form"
            onSubmit={handleUpdateRequest}
          >
            <h3>Edit learning request</h3>

            <label>
              Skill or topic
              <input
                type="text"
                value={editForm.skill}
                onChange={(event) =>
                  setEditForm({
                    ...editForm,
                    skill: event.target.value,
                  })
                }
                required
              />
            </label>

            <label>
              Description
              <textarea
                value={editForm.description}
                onChange={(event) =>
                  setEditForm({
                    ...editForm,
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
                value={editForm.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(event) =>
                  setEditForm({
                    ...editForm,
                    date: event.target.value,
                  })
                }
                required
              />
            </label>

            <div className="my-request-actions">
              <button type="submit" disabled={actionLoading}>
                {actionLoading ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => setEditingRequestId(null)}
                disabled={actionLoading}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
  <>
    <div className="my-request-details">
      <h3>{request.skill}</h3>

      <p>{request.description}</p>

      <p>
        <strong>Preferred date:</strong>{" "}
        {request.preferred_date
          ? new Date(request.preferred_date).toLocaleDateString()
          : "Not specified"}
      </p>
    </div>

    {(user?.role === "student" || user?.role === "admin") && (
      <div className="my-request-actions">
        <button
          type="button"
          onClick={() => handleEditClick(request)}
          disabled={actionLoading}
        >
          Edit
        </button>

        <button
          type="button"
          className="my-request-delete"
          onClick={() => handleDeleteRequest(request.id)}
          disabled={actionLoading}
        >
          Delete
        </button>
      </div>
    )}
  </>
)}
      </article>
    ))
  )}
</section>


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
