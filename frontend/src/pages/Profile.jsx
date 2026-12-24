
import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";
import { uploadProfileAvatar } from "../api/profile";
import StudentDashboardLayout from "../components/layout/StudentDashboardLayout";
import "../styles/profile.css";

export default function Profile() {
  const { user, updateUser } = useContext(AuthContext);

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const initials = (user?.name || "User")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Image size must be below 2 MB.");
      return;
    }

    setError("");
    setMessage("");
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleUpload() {
    if (!selectedFile) {
      setError("Please select a profile picture first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const data = await uploadProfileAvatar(selectedFile);

      updateUser(data.user);
      setSelectedFile(null);
      setPreview(null);
      setMessage("Profile picture updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const avatar = preview ||
    (user?.avatar_url
      ? `http://localhost:8000${user.avatar_url}`
      : null);

  return (
  <StudentDashboardLayout
    title="My Profile"
    description="Manage your account and personal information."
  >
    <div className="profile-page">
      <header className="profile-page-header">
        <h1>My Profile</h1>
        <p>Manage your SkillConnect account and personal information.</p>
      </header>

      <section className="profile-card">
        <h2>Profile Picture</h2>

        <div className="profile-picture-section">
          <div className="profile-picture-preview">
            {avatar ? (
              <img src={avatar} alt="Profile" />
            ) : (
              initials
            )}
          </div>

          <div className="profile-upload-controls">
            <p>
              Upload a clear profile picture.
              JPG, PNG or WEBP. Maximum size: 2 MB.
            </p>

            <input
              className="profile-file-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
            />

            <button
              className="profile-upload-button"
              type="button"
              onClick={handleUpload}
              disabled={!selectedFile || loading}
            >
              {loading ? "Uploading..." : "Upload Picture"}
            </button>
          </div>
        </div>

        {message && (
          <p className="profile-message">{message}</p>
        )}

        {error && (
          <p className="profile-error">{error}</p>
        )}
      </section>

      <section className="profile-card">
        <h2>Account Information</h2>

        <div className="profile-account-details">
          <div className="profile-detail">
            <span>Full Name</span>
            <strong>{user?.name || "Not available"}</strong>
          </div>

          <div className="profile-detail">
            <span>Email Address</span>
            <strong>{user?.email || "Not available"}</strong>
          </div>

          <div className="profile-detail">
            <span>Account Role</span>
            <strong>{user?.role || "Not available"}</strong>
          </div>

          <div className="profile-detail">
            <span>Member Since</span>
            <strong>
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString()
                : "Not available"}
            </strong>
          </div>
        </div>
      </section>
        </div>
  </StudentDashboardLayout>
  );
}
