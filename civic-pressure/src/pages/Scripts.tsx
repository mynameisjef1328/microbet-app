import ScriptCard from '../components/ScriptCard';
import { scripts } from '../data/scripts';

export default function Scripts() {
  return (
    <div className="page scripts-page">
      <h1>Outreach Scripts</h1>
      <p className="page-intro">
        Use these templates to communicate effectively with your elected officials.
        Fill in the placeholders and copy the script to use in your calls or emails.
      </p>

      <div className="scripts-list">
        {scripts.map(script => (
          <ScriptCard key={script.id} script={script} />
        ))}
      </div>
    </div>
  );
}
