import { Link } from 'react-router-dom'
import './Privacy.css'

export default function Privacy() {
  return (
    <div className="container" id="main-content">
      <div className="privacy-page">
        <header className="page-header">
          <h1 className="page-title">Privacy Policy</h1>
          <p className="page-subtitle">
            Your privacy matters. Here's how Civic Pressure handles your data.
          </p>
        </header>

        <article className="privacy-content card">
          <section className="privacy-section">
            <h2>What We Collect</h2>
            <p>
              Civic Pressure is designed with privacy in mind. We collect only what's
              necessary to provide the service:
            </p>
            <ul>
              <li>
                <strong>State/ZIP Code:</strong> Used to show you your relevant
                elected officials. Stored locally in your browser.
              </li>
              <li>
                <strong>Outreach Logs:</strong> Records of your civic engagement
                activities (official contacted, method, outcome, notes). Used to
                track your engagement over time.
              </li>
              <li>
                <strong>Device Identifier:</strong> A randomly generated anonymous
                ID stored in your browser. Used to associate your logs with your
                device. We do not know who you are.
              </li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2>What We Don't Collect</h2>
            <ul>
              <li>We don't collect your name, email, or contact information</li>
              <li>We don't require account creation or authentication</li>
              <li>We don't track your browsing behavior outside this app</li>
              <li>We don't sell or share your data with third parties</li>
              <li>We don't use cookies for advertising or tracking</li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2>Where Data Is Stored</h2>
            <p>
              Your data is stored in two places:
            </p>
            <ul>
              <li>
                <strong>Browser Local Storage:</strong> Your state selection,
                script customizations, and device ID are stored locally in your
                browser and never leave your device.
              </li>
              <li>
                <strong>Firebase Firestore (Optional):</strong> If Firebase is
                configured, your outreach logs are stored in Google's Firebase
                Firestore database. Each log is associated only with your anonymous
                device ID. If Firebase is not configured, logs are stored locally
                in your browser.
              </li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2>Data Security</h2>
            <p>
              We use industry-standard security practices:
            </p>
            <ul>
              <li>All data transmission uses HTTPS encryption</li>
              <li>Firebase Firestore has security rules that prevent users from
                accessing other users' data</li>
              <li>No sensitive personal information is collected</li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2>Your Rights</h2>
            <ul>
              <li>
                <strong>Access:</strong> All your data is visible to you in the app
              </li>
              <li>
                <strong>Deletion:</strong> You can delete individual log entries
                from the Log page. To delete all data, clear your browser's local
                storage for this site.
              </li>
              <li>
                <strong>Export:</strong> You can export your outreach logs as a CSV
                file from the Log page
              </li>
              <li>
                <strong>Portability:</strong> Your exported CSV can be used in any
                spreadsheet application
              </li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2>Third-Party Services</h2>
            <p>
              When you click "Call" or "Email" buttons, your device's default phone
              or email app will open. Civic Pressure does not control these external
              applications.
            </p>
            <p>
              When you click "Website" buttons, you will be directed to the
              official's website, which has its own privacy policy.
            </p>
            <p>
              If Firebase is enabled, data is stored using Google Firebase services.
              See{' '}
              <a
                href="https://firebase.google.com/support/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Firebase Privacy Policy
              </a>{' '}
              for details.
            </p>
          </section>

          <section className="privacy-section">
            <h2>Contact</h2>
            <p>
              This is an open-source project. If you have questions about privacy
              or want to review the code, visit the project repository.
            </p>
          </section>

          <section className="privacy-section">
            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. Any changes will
              be reflected on this page with an updated date.
            </p>
            <p className="privacy-updated">
              Last updated: January 2025
            </p>
          </section>
        </article>

        <div className="privacy-back">
          <Link to="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
