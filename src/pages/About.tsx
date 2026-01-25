import { Link } from 'react-router-dom'
import './About.css'

export default function About() {
  return (
    <div className="container" id="main-content">
      <div className="about-page">
        <header className="page-header">
          <h1 className="page-title">About Civic Pressure</h1>
          <p className="page-subtitle">
            Turning concern into constructive action through peaceful civic engagement.
          </p>
        </header>

        <article className="about-content">
          <section className="about-section card">
            <h2>Our Purpose</h2>
            <p>
              Civic Pressure is a tool for nonviolent civic engagement. It helps you
              find your elected officials, prepare thoughtful messages, and track
              your outreach — all in one place.
            </p>
            <p>
              In a democracy, your voice matters. But it's most effective when
              channeled through legitimate, peaceful means. This app is designed
              to make that process easier and more sustainable.
            </p>
          </section>

          <section className="about-section card">
            <h2>Why This Matters</h2>
            <div className="about-grid">
              <div className="about-item">
                <span className="about-icon" aria-hidden="true">🗳️</span>
                <h3>Democracy Works When We Participate</h3>
                <p>
                  Elected officials work for you. They need to hear from
                  constituents to understand community priorities. Your input
                  shapes policy.
                </p>
              </div>
              <div className="about-item">
                <span className="about-icon" aria-hidden="true">📞</span>
                <h3>Calls and Letters Get Counted</h3>
                <p>
                  Congressional offices track constituent contacts. A surge in
                  calls on an issue signals that voters care. Your voice adds to
                  that count.
                </p>
              </div>
              <div className="about-item">
                <span className="about-icon" aria-hidden="true">🔄</span>
                <h3>Consistency Creates Pressure</h3>
                <p>
                  One call is good. Following up creates accountability. Regular
                  engagement shows you're paying attention and won't forget.
                </p>
              </div>
              <div className="about-item">
                <span className="about-icon" aria-hidden="true">✨</span>
                <h3>Calm Is More Persuasive</h3>
                <p>
                  Emotional outbursts are easy to dismiss. Clear, specific,
                  respectful communication is harder to ignore and more likely
                  to get a real response.
                </p>
              </div>
            </div>
          </section>

          <section className="about-section card">
            <h2>Principles</h2>
            <ul className="about-principles">
              <li>
                <strong>Nonviolent.</strong> This tool is for peaceful, lawful
                civic participation only. We do not support or encourage threats,
                harassment, or any illegal activity.
              </li>
              <li>
                <strong>Nonpartisan.</strong> We provide contact information for
                officials of all parties. Civic engagement is for everyone.
              </li>
              <li>
                <strong>Privacy-First.</strong> We collect minimal data and don't
                require accounts. Your civic activity is your business.
              </li>
              <li>
                <strong>Empowering.</strong> We provide tools and templates, but
                you decide what to say and who to contact. Your voice, your choice.
              </li>
            </ul>
          </section>

          <section className="about-section card">
            <h2>How to Be Effective</h2>
            <ol className="about-steps">
              <li>
                <strong>Be specific.</strong> Don't just say you're "concerned."
                State exactly what action you want the official to take.
              </li>
              <li>
                <strong>Be respectful.</strong> Even when you disagree strongly,
                maintain a professional tone. Staff are more receptive to civil
                discourse.
              </li>
              <li>
                <strong>Be persistent.</strong> One contact is a data point.
                Consistent follow-up creates accountability. Track your outreach
                and follow up on responses.
              </li>
              <li>
                <strong>Be local.</strong> Focus on your own representatives.
                They're most responsive to their actual constituents.
              </li>
              <li>
                <strong>Request a response.</strong> Always ask for a written
                reply. This creates a record and signals you expect accountability.
              </li>
            </ol>
          </section>

          <section className="about-section card about-cta">
            <h2>Ready to Get Started?</h2>
            <p>
              Your representatives are waiting to hear from you. Find your
              officials, choose a script, and make your voice heard.
            </p>
            <Link to="/" className="btn btn-primary btn-lg">
              Find Your Officials
            </Link>
          </section>
        </article>
      </div>
    </div>
  )
}
