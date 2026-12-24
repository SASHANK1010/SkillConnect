
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
    role: "teacher",
    avatar: null,
  });

  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Clean up the temporary image preview URL.
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleChange(event) {
    const { name, type, checked, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleAvatarChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setForm((current) => ({ ...current, avatar: null }));
      setPreview("");
      setErrors((current) => ({
        ...current,
        avatar: "Please select a JPG, PNG or WEBP image.",
      }));
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setForm((current) => ({ ...current, avatar: null }));
      setPreview("");
      setErrors((current) => ({
        ...current,
        avatar: "Image size must be 2 MB or less.",
      }));
      event.target.value = "";
      return;
    }

    setForm((current) => ({ ...current, avatar: file }));
    setPreview(URL.createObjectURL(file));
    setErrors((current) => ({ ...current, avatar: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const fullName =
      `${form.firstName.trim()} ${form.lastName.trim()}`.trim();

    const nextErrors = validateRegister({
      name: fullName,
      email: form.email,
      password: form.password,
      confirmPassword: form.confirmPassword,
      acceptedTerms: form.acceptedTerms,
    });

    if (!form.firstName.trim()) {
      nextErrors.firstName = "First name is required";
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = "Last name is required";
    }

    if (!form.avatar) {
      nextErrors.avatar = "Please upload a profile picture.";
    }

    setErrors(nextErrors);
    setMessage("");

    if (Object.values(nextErrors).some(Boolean)) return;

    setLoading(true);

    try {
      await register({
        name: fullName,
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        avatar: form.avatar,
      });

      navigate("/login", {
        replace: true,
        state: { registered: true },
      });
    } catch (error) {
      setMessage(
        error.message || "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthSplitLayout mode="register">
      <header className="sc-auth-heading">
        <h1>Create Your Account</h1>
        <p>Join thousands sharing skills and building connections.</p>
      </header>

      <form className="sc-auth-form" onSubmit={handleSubmit} noValidate>
        <div className="sc-role-switch" role="group" aria-label="Choose account type">
          <button
            type="button"
            className={form.role === "student" ? "active" : ""}
            onClick={() => setForm((v) => ({ ...v, role: "student" }))}
          >
            Student
          </button>

          <button
            type="button"
            className={form.role === "teacher" ? "active" : ""}
            onClick={() => setForm((v) => ({ ...v, role: "teacher" }))}
          >
            Provider
          </button>
        </div>

        <div className="sc-form-grid">
          <label className="sc-field">
            <span>First name</span>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Alex"
              autoComplete="given-name"
            />
            {errors.firstName && <small>{errors.firstName}</small>}
          </label>

          <label className="sc-field">
            <span>Last name</span>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Nelson"
              autoComplete="family-name"
            />
            {errors.lastName && <small>{errors.lastName}</small>}
          </label>
        </div>

        <label className="sc-field sc-field-full">
          <span>Email address</span>
          <div className="sc-input-icon">
            <span aria-hidden="true">✉</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="alex@example.com"
              autoComplete="email"
            />
          </div>
          {errors.email && <small>{errors.email}</small>}
        </label>

        {/* Profile picture upload */}
        <div className="sc-field sc-field-full">
          <span>Profile picture *</span>

          <div className="sc-avatar-upload">
            {preview && (
              <img
                src={preview}
                alt="Profile picture preview"
                style={{
                  width: "76px",
                  height: "76px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: "10px",
                }}
              />
            )}

            <input
              type="file"
              name="avatar"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarChange}
            />

            <small>JPG, PNG or WEBP. Maximum size: 2 MB.</small>
          </div>

          {errors.avatar && <small>{errors.avatar}</small>}
        </div>

        <div className="sc-form-grid">
          <label className="sc-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="new-password"
            />
            {errors.password && <small>{errors.password}</small>}
          </label>

          <label className="sc-field">
            <span>Confirm password</span>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="new-password"
            />
            {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
          </label>
        </div>

        <label className="sc-terms">
          <input
            type="checkbox"
            name="acceptedTerms"
            checked={form.acceptedTerms}
            onChange={handleChange}
          />
          <span>
            I agree to the <Link to="/terms">Terms of Service</Link> and{" "}
            <Link to="/terms">Privacy Policy</Link>.
          </span>
        </label>

        {errors.acceptedTerms && (
          <small className="sc-error-line">{errors.acceptedTerms}</small>
        )}

        {message && (
          <div className="sc-auth-alert">
            <Alert>{message}</Alert>
          </div>
        )}

        <button
          className="sc-primary-button"
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating account…" : "Create Account"}
        </button>
      </form>

      <p className="sc-auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthSplitLayout>
  );
}
