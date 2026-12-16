import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import useAuth from "../../hooks/useAuth";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      setOpen(false);
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-brand-700">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-sm text-brand-900">SC</span>
          SkillConnect
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.label} to={link.href} className="text-slate-600 hover:text-brand-700">{link.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {!loading && (user ? (
            <>
              <Button as={Link} to="/dashboard" variant="ghost">Dashboard</Button>
              <Button onClick={handleLogout} variant="outline">Log out</Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost">Log in</Button>
              <Button as={Link} to="/register">Get started</Button>
            </>
          ))}
        </div>
        <button type="button" className="min-h-11 rounded-lg px-4 font-semibold text-slate-700 hover:bg-slate-100 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </Container>
      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <Link key={link.label} to={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-base text-slate-700 hover:bg-slate-100">{link.label}</Link>
            ))}
            {!loading && (user ? (
              <>
                <Button as={Link} to="/dashboard" variant="outline" onClick={() => setOpen(false)}>Dashboard</Button>
                <Button onClick={handleLogout}>Log out</Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline" onClick={() => setOpen(false)}>Log in</Button>
                <Button as={Link} to="/register" onClick={() => setOpen(false)}>Get started</Button>
              </>
            ))}
          </Container>
        </div>
      )}
    </header>
  );
}
