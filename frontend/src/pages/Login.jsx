import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", role: "student", remember: true });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    setMessage("");
    if (Object.values(nextErrors).some(Boolean)) return;
    setLoading(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      const destination = location.state?.from?.pathname || "/dashboard";
      navigate(destination, { replace: true });
    } catch (error) {
      setMessage(error.message || "Unable to sign in. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthSplitLayout mode="login">
      <header className="sc-auth-heading">
        <h1>Welcome Back!</h1>
        <p>Sign in to continue your learning journey.</p>
      </header>
      {location.state?.registered && <div className="sc-auth-alert"><Alert type="success">Account created successfully. You can sign in now.</Alert></div>}
      <form className="sc-auth-form sc-login-form" onSubmit={handleSubmit} noValidate>
        <div className="sc-role-switch" role="group" aria-label="Choose account type">
          <button type="button" className={form.role === "student" ? "active" : ""} onClick={() => setForm((v) => ({ ...v, role: "student" }))}>Student</button>
          <button type="button" className={form.role === "teacher" ? "active" : ""} onClick={() => setForm((v) => ({ ...v, role: "teacher" }))}>Provider</button>
        </div>
        <label className="sc-field sc-field-full"><span>Email address</span><div className="sc-input-icon"><span aria-hidden="true">✉</span><input type="email" name="email" value={form.email} onChange={handleChange} placeholder="alex@example.com" autoComplete="email" /></div>{errors.email && <small>{errors.email}</small>}</label>
        <label className="sc-field sc-field-full"><span>Password</span><div className="sc-input-icon"><span aria-hidden="true">▣</span><input type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" autoComplete="current-password" /></div>{errors.password && <small>{errors.password}</small>}</label>
        <div className="sc-login-options"><label className="sc-remember"><input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} />Remember me</label><button type="button" className="sc-text-button" onClick={() => setMessage("Password reset is not available yet. Please contact the platform administrator.")}>Forgot password?</button></div>
        {message && <div className="sc-auth-alert"><Alert>{message}</Alert></div>}
        <button className="sc-primary-button" type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign In"}</button>
        <div className="sc-divider"><span>OR CONTINUE WITH</span></div>
        <div className="sc-social-row"><button type="button" disabled>◎ &nbsp; Google</button><button type="button" disabled>in &nbsp; LinkedIn</button></div>
      </form>
      <p className="sc-auth-switch">New to SkillConnect? <Link to="/register">Create an account</Link></p>
    </AuthSplitLayout>
  );
}
