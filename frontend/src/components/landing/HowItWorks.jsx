import Container from "../layout/Container";

const steps = [
  { title: "Create your account", text: "Join the student community with a secure SkillConnect account." },
  { title: "Share and discover skills", text: "Tell the community what you can offer and what you want to learn." },
  { title: "Learn with peers", text: "Find a partner, collaborate, and grow through real learning experiences." },
];

export default function HowItWorks() {
  return (
    <section id="about" className="scroll-mt-16 bg-slate-50 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">Peer learning benefits</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">How SkillConnect works</h2>
          <p className="mt-3 text-slate-600">Peer learning makes knowledge more accessible, encourages confidence, and helps students turn individual strengths into shared opportunities.</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white">{index + 1}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-slate-600">{step.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
