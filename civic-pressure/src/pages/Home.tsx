import { useAppContext } from '../context/AppContext';
import LocationPicker from '../components/LocationPicker';
import OfficialCard from '../components/OfficialCard';
import EffectiveTips from '../components/EffectiveTips';
import { getOfficialsByState } from '../utils/location';

export default function Home() {
  const { selectedState } = useAppContext();
  const officials = selectedState ? getOfficialsByState(selectedState) : [];

  return (
    <div className="page home-page">
      <section className="hero">
        <h1>Contact Your Elected Officials</h1>
        <p className="hero-subtitle">
          Turn concern into calm, lawful civic action. Find your representatives,
          use our scripts, and track your outreach.
        </p>
      </section>

      <LocationPicker />

      {officials.length > 0 && (
        <section className="officials-section" aria-labelledby="officials-heading">
          <h2 id="officials-heading">Your Officials</h2>
          <div className="officials-grid">
            {officials.map(official => (
              <OfficialCard key={official.id} official={official} />
            ))}
          </div>
        </section>
      )}

      {!selectedState && (
        <section className="empty-state">
          <p>Enter your ZIP code or select your state to see your elected officials.</p>
        </section>
      )}

      <EffectiveTips />
    </div>
  );
}
