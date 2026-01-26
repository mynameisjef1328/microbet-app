import { useState } from 'react';
import { Official } from '../types';
import LogModal from './LogModal';

interface OfficialCardProps {
  official: Official;
  onLogAction?: () => void;
}

export default function OfficialCard({ official, onLogAction }: OfficialCardProps) {
  const [showLogModal, setShowLogModal] = useState(false);
  const [lastAction, setLastAction] = useState<'call' | 'email' | 'website' | null>(null);

  const handleCall = () => {
    setLastAction('call');
    window.location.href = `tel:${official.phone.replace(/\D/g, '')}`;
    setTimeout(() => setShowLogModal(true), 500);
  };

  const handleEmail = () => {
    setLastAction('email');
    window.location.href = `mailto:${official.email || ''}?subject=Constituent%20Inquiry`;
    setTimeout(() => setShowLogModal(true), 500);
  };

  const handleWebsite = () => {
    setLastAction('website');
    window.open(official.website, '_blank', 'noopener,noreferrer');
    setTimeout(() => setShowLogModal(true), 500);
  };

  const partyLabel = {
    D: 'Democrat',
    R: 'Republican',
    I: 'Independent',
  }[official.party] || official.party;

  return (
    <>
      <article className="official-card" aria-labelledby={`official-${official.id}`}>
        <div className="official-header">
          <h3 id={`official-${official.id}`} className="official-name">
            {official.name}
          </h3>
          <span className={`party-badge party-${official.party.toLowerCase()}`}>
            {partyLabel}
          </span>
        </div>
        <p className="official-office">{official.office}</p>
        <p className="official-phone">{official.phone}</p>

        <div className="official-actions">
          <button
            className="btn btn-primary"
            onClick={handleCall}
            aria-label={`Call ${official.name}`}
          >
            Call
          </button>
          {official.email && (
            <button
              className="btn btn-secondary"
              onClick={handleEmail}
              aria-label={`Email ${official.name}`}
            >
              Email
            </button>
          )}
          <button
            className="btn btn-secondary"
            onClick={handleWebsite}
            aria-label={`Visit ${official.name}'s website`}
          >
            Website
          </button>
        </div>
      </article>

      {showLogModal && (
        <LogModal
          official={official}
          defaultMethod={lastAction || 'call'}
          onClose={() => {
            setShowLogModal(false);
            setLastAction(null);
            onLogAction?.();
          }}
        />
      )}
    </>
  );
}
