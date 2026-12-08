import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";

const sections = [
  ["Introduction", "SkillConnect is a student skill exchange and peer learning platform. By using the platform, you agree to these Terms and Conditions."],
  ["Student account registration", "You must provide accurate information, protect your password, and use an account only for yourself."],
  ["User responsibilities", "You are responsible for the content you share, the requests you make, and communicating respectfully with other students."],
  ["Skill exchange rules", "Offer skills honestly, set clear expectations, and use SkillPoints fairly when that feature becomes available."],
  ["Peer learning sessions", "Arrange sessions safely, respect agreed times, and keep learning interactions professional and supportive."],
  ["Community guidelines", "Treat every member with respect. Harassment, discrimination, threats, and abusive behaviour are not allowed."],
  ["Prohibited activities", "Do not impersonate others, post harmful content, misuse the platform, or attempt to access another user's account."],
  ["Portfolio and uploaded content", "You keep ownership of your work. By uploading content, you allow SkillConnect to display it for the platform's learning purpose."],
  ["Privacy and data handling", "We use account information to operate SkillConnect and protect it using reasonable security measures. Do not share another member's personal information without permission."],
  ["Account suspension and termination", "SkillConnect may suspend or terminate accounts that break these terms or put the community at risk."],
  ["Changes to terms", "These terms may change as SkillConnect develops. Continued use after an update means you accept the revised terms."],
];

export default function TermsAndConditions() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">SkillConnect</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Terms and Conditions</h1>
        <p className="mt-3 text-slate-600">Please read these terms before creating or using a SkillConnect account.</p>
        <div className="mt-8 space-y-4">
          {sections.map(([title, text]) => <Card key={title}><h2 className="text-lg font-semibold text-slate-900">{title}</h2><p className="mt-2 text-slate-600">{text}</p></Card>)}
        </div>
        <p className="mt-8 text-center text-sm text-slate-600"><Link to="/register" className="font-semibold text-brand-700">Back to registration</Link></p>
      </div>
    </Container>
  );
}
