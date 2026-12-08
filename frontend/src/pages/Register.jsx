import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import { validateRegister } from "../utils/validators";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", acceptedTerms: false });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm({ ...form, [event.target.name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to create account");
      setMessage("Registration successful. You can now log in.");
      setForm({ name: "", email: "", password: "", confirmPassword: "", acceptedTerms: false });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join students who share skills and learn together"
      footer={<><span>Already have an account? </span><Link to="/login" className="font-semibold text-brand-700">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type={message.startsWith("Registration") ? "success" : "error"}>{message}</Alert>
        <Input id="name" name="name" label="Full name" placeholder="Your name" autoComplete="name" value={form.name} onChange={handleChange} error={errors.name} />
        <Input id="email" name="email" type="email" label="Email" placeholder="you@example.com" autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} />
        <PasswordInput id="password" name="password" label="Password" autoComplete="new-password" value={form.password} onChange={handleChange} error={errors.password} />
        <PasswordInput id="confirmPassword" name="confirmPassword" label="Confirm password" autoComplete="new-password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input type="checkbox" name="acceptedTerms" checked={form.acceptedTerms} onChange={handleChange} className="mt-0.5 h-4 w-4 accent-brand-600" />
          <span>I agree to the <Link to="/terms" className="font-semibold text-brand-700">Terms and Conditions</Link>.</span>
        </label>
        {errors.acceptedTerms && <p className="-mt-2 text-sm text-red-600">{errors.acceptedTerms}</p>}
        <Button type="submit" className="w-full" disabled={loading}>{loading ? "Creating account..." : "Create account"}</Button>
        <Link to="/" className="text-center text-sm font-medium text-brand-700">Back to home</Link>
      </form>
    </AuthCard>
  );
}
