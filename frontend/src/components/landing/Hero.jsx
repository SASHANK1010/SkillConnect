import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="top" className="bg-linear-to-b from-brand-50 via-white to-white">
      <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_.8fr] lg:py-28">
        <div className="text-center lg:text-left">
          <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">Student skill exchange and peer learning</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">Share what you know. Learn what you love.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600 lg:mx-0">SkillConnect brings students together to exchange practical skills, find learning partners, and make progress through a trusted peer community.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button as={Link} to="/register" className="sm:min-w-44">Get started</Button>
            <Button as="a" href="#features" variant="outline">Explore skills</Button>
          </div>
        </div>
        <div className="rounded-3xl bg-brand-900 p-6 text-white shadow-xl sm:p-8">
          <p className="text-sm font-semibold text-amber-300">LEARN. SHARE. GROW.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl bg-white/10 p-4"><p className="font-semibold">Offer a skill</p><p className="mt-1 text-sm text-brand-100">Help a peer with the knowledge you already have.</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="font-semibold">Find a learning partner</p><p className="mt-1 text-sm text-brand-100">Connect around a goal, a project, or a new skill.</p></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
