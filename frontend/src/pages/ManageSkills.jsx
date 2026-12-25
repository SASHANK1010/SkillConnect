
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  getSkillMaterialUrl,
} from "../api/skills";
import logo from "../assets/Brand.png";
import "../styles/explore-skills.css";
import "../styles/manage-skills.css";

const navigation = [
  { label: "Home", icon: "⌂", path: "/dashboard" },
  { label: "Explore", icon: "◎", path: "/explore" },
  { label: "Find a Skill", icon: "⌕", path: "/explore" },
  { label: "Manage Skills", icon: "▤", path: "/manage-skills" },
  { label: "Requests", icon: "➤", path: "/requests" },
  { label: "Messages", icon: "▱", path: "/messages" },
  { label: "Schedule", icon: "▦", path: "/schedule" },
  { label: "Profile", icon: "♙", path: "/profile" },
];

const emptyForm = {
  code: "",
  title: "",
  category: "",
  level: "Beginner",
  hours: "",
  description: "",
};

export default function ManageSkills() {
  const { user, logout } = useAuth();

  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [materialFile, setMaterialFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const isAdmin = user?.role === "admin";

  const displayName =
    user?.name || user?.email?.split("@")[0] || "User";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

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

  useEffect(() => {
    loadSkills();
  }, []);

  // Teachers see only their own skills.
  // Admins can see every skill.
  const managedSkills = useMemo(() => {
    const visibleSkills = isAdmin
      ? skills
      : skills.filter(
          (skill) => Number(skill.created_by) === Number(user?.id)
        );

    return visibleSkills.filter((skill) => {
      const search = searchTerm.toLowerCase().trim();

      return (
        skill.title?.toLowerCase().includes(search) ||
        skill.code?.toLowerCase().includes(search) ||
        skill.category?.toLowerCase().includes(search)
      );
    });
  }, [skills, searchTerm, isAdmin, user?.id]);

  function openCreateForm() {
    setEditingSkill(null);
    setFormData(emptyForm);
    setMaterialFile(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  }

  function openEditForm(skill) {
    setEditingSkill(skill);

    setFormData({
      code: skill.code || "",
      title: skill.title || "",
      category: skill.category || "",
      level: skill.level || "Beginner",
      hours: skill.hours ?? "",
      description: skill.description || "",
    });

    setMaterialFile(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingSkill(null);
    setFormData(emptyForm);
    setMaterialFile(null);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      setMaterialFile(null);
      return;
    }

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a PDF document.");
      event.target.value = "";
      setMaterialFile(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("PDF file must be smaller than 10 MB.");
      event.target.value = "";
      setMaterialFile(null);
      return;
    }

    setError("");
    setMaterialFile(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.code.trim() ||
      !formData.title.trim() ||
      !formData.category.trim() ||
      !formData.hours ||
      !formData.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (Number(formData.hours) <= 0) {
      setError("Duration must be greater than zero.");
      return;
    }

    try {
      setSaving(true);

      const skillData = {
        ...formData,
        code: formData.code.trim(),
        title: formData.title.trim(),
        category: formData.category.trim(),
        hours: Number(formData.hours),
        description: formData.description.trim(),
      };

      if (editingSkill) {
        await updateSkill(
          editingSkill.id,
          skillData,
          materialFile
        );

        setSuccess("Skill updated successfully.");
      } else {
        await createSkill(skillData, materialFile);

        setSuccess("New skill created successfully.");
      }

      closeForm();
      await loadSkills();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(skill) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${skill.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteSkill(skill.id);
      setSuccess("Skill deleted successfully.");

      await loadSkills();
    } catch (error) {
      setError(error.message);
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
                item.label === "Manage Skills" ? "active" : ""
              }`}
            >
              <span className="explore-nav-icon">
                {item.icon}
              </span>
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
            <h1>Manage Skills</h1>
            <p>Create, update and manage your learning skills</p>
          </div>

          <div className="explore-user">
            <div className="explore-avatar">
              {initials || "ST"}
            </div>

            <div className="explore-user-details">
              <strong>{displayName}</strong>
              <span>{user?.role}</span>
            </div>
          </div>
        </header>

        <section className="explore-content manage-content">
          <div className="manage-welcome">
            <div>
              <h2>Your Skills</h2>
              <p>
                Manage your teaching skills and share learning
                materials with students.
              </p>
            </div>

            <button
              type="button"
              className="manage-primary-button"
              onClick={openCreateForm}
            >
              + Add New Skill
            </button>
          </div>

          <div className="manage-stats">
            <div className="manage-stat-card">
              <span>Total Skills</span>
              <strong>
                {isAdmin
                  ? skills.length
                  : skills.filter(
                      (skill) =>
                        Number(skill.created_by) === Number(user?.id)
                    ).length}
              </strong>
            </div>

            <div className="manage-stat-card">
              <span>With Learning Material</span>
              <strong>
                {skills.filter(
                  (skill) =>
                    (isAdmin ||
                      Number(skill.created_by) === Number(user?.id)) &&
                    skill.material_path
                ).length}
              </strong>
            </div>

            <div className="manage-stat-card">
              <span>Without Learning Material</span>
              <strong>
                {skills.filter(
                  (skill) =>
                    (isAdmin ||
                      Number(skill.created_by) === Number(user?.id)) &&
                    !skill.material_path
                ).length}
              </strong>
            </div>
          </div>

          <div className="manage-toolbar">
            <div>
              <h2>{isAdmin ? "All Learning Skills" : "My Learning Skills"}</h2>
              <p>
                {isAdmin
                  ? "Manage all skills on SkillConnect."
                  : "Manage the skills you have created."}
              </p>
            </div>

            <input
              type="search"
              className="manage-search"
              placeholder="Search your skills..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          {error && !showForm && (
            <div className="manage-message error">
              {error}
            </div>
          )}

          {success && (
            <div className="manage-message success">
              {success}
            </div>
          )}

          {loading ? (
            <div className="explore-empty">
              Loading your skills...
            </div>
          ) : managedSkills.length === 0 ? (
            <div className="manage-empty">
              <h3>No skills found</h3>
              <p>
                Start by adding a new skill to your SkillConnect
                profile.
              </p>
              <button
                type="button"
                className="manage-primary-button"
                onClick={openCreateForm}
              >
                + Create Your First Skill
              </button>
            </div>
          ) : (
            <div className="manage-skills-grid">
              {managedSkills.map((skill) => (
                <article
                  className="manage-skill-card"
                  key={skill.id}
                >
                  <div className="manage-skill-heading">
                    <span className="manage-skill-code">
                      {skill.code}
                    </span>
                    <span className="manage-level">
                      {skill.level}
                    </span>
                  </div>

                  <h3>{skill.title}</h3>

                  <span className="manage-category">
                    {skill.category}
                  </span>

                  <p className="manage-description">
                    {skill.description}
                  </p>

                  <div className="manage-skill-details">
                    <span>Duration</span>
                    <strong>{skill.hours} hours</strong>
                  </div>

                  <div className="manage-material">
                    {skill.material_path ? (
                      <a
                        href={getSkillMaterialUrl(skill.id)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Learning Material ↗
                      </a>
                    ) : (
                      <span>No PDF material uploaded</span>
                    )}
                  </div>

                  {isAdmin && (
                    <p className="manage-creator">
                      Created by: {skill.creator_name || "Unknown"}
                    </p>
                  )}

                  <div className="manage-card-actions">
                    <button
                      type="button"
                      onClick={() => openEditForm(skill)}
                      className="manage-edit-button"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(skill)}
                      className="manage-delete-button"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {showForm && (
            <div className="manage-modal-overlay">
              <div className="manage-form-modal">
                <div className="manage-modal-heading">
                  <div>
                    <h2>
                      {editingSkill ? "Edit Skill" : "Create New Skill"}
                    </h2>
                    <p>
                      Enter the details of your learning skill.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="manage-close-button"
                    onClick={closeForm}
                    aria-label="Close form"
                  >
                    ×
                  </button>
                </div>

                {error && (
                  <div className="manage-message error">
                    {error}
                  </div>
                )}

                <form
                  className="manage-skill-form"
                  onSubmit={handleSubmit}
                >
                  <label>
                    Skill Code
                    <input
                      name="code"
                      value={formData.code}
                      onChange={handleChange}
                      placeholder="e.g. JS101"
                      required
                    />
                  </label>

                  <label>
                    Skill Title
                    <input
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g. JavaScript Fundamentals"
                      required
                    />
                  </label>

                  <div className="manage-form-row">
                    <label>
                      Category
                      <input
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g. Programming"
                        required
                      />
                    </label>

                    <label>
                      Skill Level
                      <select
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </label>
                  </div>

                  <label>
                    Duration (hours)
                    <input
                      type="number"
                      name="hours"
                      min="1"
                      value={formData.hours}
                      onChange={handleChange}
                      placeholder="e.g. 5"
                      required
                    />
                  </label>

                  <label>
                    Description
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe what students will learn..."
                      rows="4"
                      required
                    />
                  </label>

                  <label>
                    Learning Material (PDF, maximum 10 MB)
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleFileChange}
                    />
                  </label>

                  {materialFile && (
                    <p className="manage-selected-file">
                      Selected: {materialFile.name}
                    </p>
                  )}

                  {editingSkill?.material_path && !materialFile && (
                    <p className="manage-selected-file">
                      An existing PDF is already uploaded. Select
                      another PDF to replace it.
                    </p>
                  )}

                  <div className="manage-form-actions">
                    <button
                      type="button"
                      className="manage-cancel-button"
                      onClick={closeForm}
                      disabled={saving}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="manage-primary-button"
                      disabled={saving}
                    >
                      {saving
                        ? "Saving..."
                        : editingSkill
                          ? "Save Changes"
                          : "Create Skill"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
