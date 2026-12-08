import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to log in");
      setMessage(`Welcome back, ${data.user.name}. You are now logged in.`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to continue your SkillConnect learning journey"
      footer={<><span>New here? </span><Link to="/register" className="font-semibold text-brand-700">Create an account</Link></>}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type={message.startsWith("Welcome") ? "success" : "error"}>{message}</Alert>
        <Input id="email" name="email" type="email" label="Email" placeholder="you@example.com" autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} />
        <PasswordInput id="password" name="password" label="Password" autoComplete="current-password" value={form.password} onChange={handleChange} error={errors.password} />
        <Button type="submit" className="w-full" disabled={loading}>{loading ? "Logging in..." : "Log in"}</Button>
        <Link to="/" className="text-center text-sm font-medium text-brand-700">Back to home</Link>
      </form>
    </AuthCard>
  );
}
