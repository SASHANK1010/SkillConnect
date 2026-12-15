
import { Link } from "react-router-dom";
import "../../styles/auth-split.css";
import authPanel from "../../assets/auth-panel.png";
import authPanelBackup from "../../assets/auth-panel-backup.png";

export default function AuthSplitLayout({ children, mode }) {
  const panelImage =
    mode === "register" ? authPanelBackup : authPanel;

  return (
    <main className={`sc-auth-page sc-auth-${mode}`}>
      <section className="sc-auth-art" aria-label="SkillConnect introduction">
        <img
          src={panelImage}
          alt="SkillConnect introduction"
        />
      </section>

      <section className="sc-auth-form-side">
        <div className="sc-auth-form-wrap">{children}</div>

        <p className="sc-auth-mobile-brand">
          Skill<span>Connect</span>
        </p>

        <div className="sc-auth-mobile-links">
          {mode === "register" ? (
            <span>
              Already have an account? <Link to="/login">Sign in</Link>
            </span>
          ) : (
            <span>
              New to SkillConnect? <Link to="/register">Create an account</Link>
            </span>
          )}
        </div>
      </section>
    </main>
  );
}
