import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { api } from "../api/client";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStudents() {
      try {
        setStudents(await api("/students"));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadStudents();
  }, []);

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Student area</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome, {user?.name}</h1>
          <p className="mt-2 text-slate-600">You are signed in to SkillConnect.</p>
        </div>
        <Button onClick={handleLogout}>Log out</Button>
      </div>
      {error && <Alert type="error">{error}</Alert>}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Students</h2>
        <p className="mt-1 text-sm text-slate-600">Protected student data.</p>
        {loading ? <p className="mt-5 text-slate-600">Loading students...</p> :
          students.length === 0 ? <p className="mt-5 text-slate-600">No student records are available yet.</p> :
          <ul className="mt-5 divide-y divide-slate-100">
            {students.map(student => <li key={student.id} className="flex justify-between gap-2 py-3">
              <span className="font-medium">{student.name}</span><span className="text-slate-600">{student.course}</span>
            </li>)}
          </ul>}
      </div>
      <p className="mt-6 text-sm text-slate-600"> <Link to="/" className="font-semibold text-brand-700">Return home</Link></p>
    </section>
  );
}
