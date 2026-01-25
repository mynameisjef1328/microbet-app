import { useState } from 'react'
import type { Official } from '../types'
import { createTelLink, createMailtoLink } from '../utils/templateFill'
import './OfficialCard.css'

interface OfficialCardProps {
  official: Official
  onLogAction?: (official: Official) => void
  selectedScript?: {
    subjectLine: string
    emailBody: string
  } | null
}

export default function OfficialCard({
  official,
  onLogAction,
  selectedScript,
}: OfficialCardProps) {
  const [showCopied, setShowCopied] = useState(false)

  const handleCopyMessage = async () => {
    if (selectedScript) {
      const message = `Subject: ${selectedScript.subjectLine}\n\n${selectedScript.emailBody}`
      await navigator.clipboard.writeText(message)
      setShowCopied(true)
      setTimeout(() => setShowCopied(false), 2000)
    }
  }

  const getPartyColor = (party?: string) => {
    switch (party) {
      case 'D':
        return 'party-democrat'
      case 'R':
        return 'party-republican'
      case 'I':
        return 'party-independent'
      default:
        return ''
    }
  }

  const getPartyLabel = (party?: string) => {
    switch (party) {
      case 'D':
        return 'Democrat'
      case 'R':
        return 'Republican'
      case 'I':
        return 'Independent'
      default:
        return ''
    }
  }

  return (
    <article className="official-card card" aria-labelledby={`official-${official.id}`}>
      <div className="official-card-header">
        <div className="official-card-info">
          <h3 id={`official-${official.id}`} className="official-card-name">
            {official.name}
          </h3>
          <p className="official-card-office">{official.office}</p>
          {official.party && (
            <span
              className={`official-card-party ${getPartyColor(official.party)}`}
              aria-label={`Party: ${getPartyLabel(official.party)}`}
            >
              {getPartyLabel(official.party)}
            </span>
          )}
        </div>
      </div>

      <div className="official-card-contact">
        {official.phone && (
          <p className="official-card-detail">
            <span className="official-card-label">Phone:</span>
            <a href={createTelLink(official.phone)}>{official.phone}</a>
          </p>
        )}
        {official.email && (
          <p className="official-card-detail">
            <span className="official-card-label">Email:</span>
            <a href={`mailto:${official.email}`}>{official.email}</a>
          </p>
        )}
        {official.address && (
          <p className="official-card-detail official-card-address">
            <span className="official-card-label">Address:</span>
            <span>{official.address}</span>
          </p>
        )}
      </div>

      <div className="official-card-actions">
        {official.phone && (
          <a
            href={createTelLink(official.phone)}
            className="btn btn-primary official-card-btn"
            aria-label={`Call ${official.name}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Call
          </a>
        )}

        {official.email && (
          <a
            href={
              selectedScript
                ? createMailtoLink(
                    official.email,
                    selectedScript.subjectLine,
                    selectedScript.emailBody
                  )
                : `mailto:${official.email}`
            }
            className="btn btn-secondary official-card-btn"
            aria-label={`Email ${official.name}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Email
          </a>
        )}

        {official.website && (
          <a
            href={official.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary official-card-btn"
            aria-label={`Visit ${official.name}'s website (opens in new tab)`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            Website
          </a>
        )}

        {selectedScript && (
          <button
            onClick={handleCopyMessage}
            className="btn btn-secondary official-card-btn"
            aria-label="Copy message to clipboard"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            {showCopied ? 'Copied!' : 'Copy'}
          </button>
        )}
      </div>

      {onLogAction && (
        <button
          onClick={() => onLogAction(official)}
          className="official-card-log-btn"
          aria-label={`Log outreach to ${official.name}`}
        >
          Log this outreach
        </button>
      )}
    </article>
  )
}
