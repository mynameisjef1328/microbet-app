export default function Privacy() {
  return (
    <div className="page privacy-page">
      <h1>Privacy Policy</h1>

      <section>
        <h2>What We Collect</h2>
        <p>
          Civic Pressure collects only the minimum data necessary to provide the service:
        </p>
        <ul>
          <li><strong>Device ID:</strong> A randomly generated identifier stored in your browser's local storage. This allows us to associate your outreach logs with your device without requiring account creation.</li>
          <li><strong>ZIP Code / State:</strong> Used to display your elected officials. Stored locally in your browser.</li>
          <li><strong>Outreach Logs:</strong> When you log a contact with an official, we store the official's name, the method of contact, outcome, timestamp, and any notes you provide.</li>
        </ul>
      </section>

      <section>
        <h2>What We Don't Collect</h2>
        <ul>
          <li>Your name, email, or phone number (unless you choose to include them in notes)</li>
          <li>Your exact address</li>
          <li>The content of your communications with officials</li>
          <li>Any financial information</li>
          <li>Tracking or advertising data</li>
        </ul>
      </section>

      <section>
        <h2>Data Storage</h2>
        <p>
          Outreach logs are stored in Firebase Firestore. Your data is associated only with your device ID, not with any personally identifiable information.
        </p>
      </section>

      <section>
        <h2>Data Sharing</h2>
        <p>
          We do not sell, share, or transfer your data to third parties. Your outreach logs are private to you.
        </p>
      </section>

      <section>
        <h2>Your Rights</h2>
        <p>
          You can clear your local data at any time by clearing your browser's local storage.
          If you wish to delete your outreach logs from our database, please contact us.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          We may update this policy from time to time. Significant changes will be noted on this page.
        </p>
      </section>

      <p className="last-updated">Last updated: January 2025</p>
    </div>
  );
}
