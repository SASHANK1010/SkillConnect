import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

function formatCreatedAt(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">SkillConnect account</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome, {user?.name}</h1>
          <p className="mt-2 text-slate-600">You are successfully signed in.</p>
        </div>
        <Button onClick={handleLogout}>Log out</Button>
      </div>

      {error && <div className="mb-5"><Alert type="error">{error}</Alert></div>}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Your account details</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-slate-500">Full name</dt>
            <dd className="mt-1 text-base font-semibold text-slate-900">{user?.name || "Not available"}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Email address</dt>
            <dd className="mt-1 text-base font-semibold text-slate-900">{user?.email || "Not available"}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Role</dt>
            <dd className="mt-1 text-base font-semibold capitalize text-slate-900">{user?.role || "Not available"}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Account created</dt>
            <dd className="mt-1 text-base font-semibold text-slate-900">{formatCreatedAt(user?.created_at)}</dd>
          </div>
        </dl>
      </div>

      <p className="mt-6 text-sm text-slate-600">
        <Link to="/" className="font-semibold text-brand-700 hover:underline">Return to home</Link>
      </p>
    </section>
  );
}
