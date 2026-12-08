import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  { title: "Smart Skill Matching", description: "Find students who can teach the skills you want to learn." },
  { title: "SkillPoints Exchange", description: "Recognise helpful learning support through a fair exchange system." },
  { title: "Collaborative Project Hub", description: "Meet peers and turn shared knowledge into meaningful projects." },
  { title: "Skill Verification", description: "Build confidence in the skills shared across the community." },
  { title: "Learning Partner Matching", description: "Connect with compatible peers who share your learning goals." },
  { title: "Peer Learning", description: "Learn together through practical, supportive student-led sessions." },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <p className="text-center text-sm font-semibold uppercase tracking-wider text-amber-600">Platform features</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900 sm:text-4xl">Everything students need to learn together</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">SkillConnect makes it easier to offer what you know, discover what you need, and grow through peer learning.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} number={index + 1} title={feature.title} description={feature.description} />
          ))}
        </div>
      </Container>
    </section>
  );
}
