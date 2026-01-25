import { useState } from 'react'
import type { Script, PlaceholderValues, Official } from '../types'
import {
  fillTemplate,
  getPlaceholderLabel,
} from '../utils/templateFill'
import './ScriptCard.css'

interface ScriptCardProps {
  script: Script
  selectedOfficial?: Official | null
  onSelectScript?: (script: Script, values: PlaceholderValues) => void
  expanded?: boolean
}

export default function ScriptCard({
  script,
  selectedOfficial,
  onSelectScript,
  expanded = false,
}: ScriptCardProps) {
  const [isExpanded, setIsExpanded] = useState(expanded)
  const [showCopied, setShowCopied] = useState<'call' | 'email' | null>(null)
  const [placeholderValues, setPlaceholderValues] = useState<PlaceholderValues>({
    OFFICIAL_NAME: selectedOfficial?.name || '',
    OFFICIAL_TITLE: selectedOfficial?.office || '',
  })

  const handleValueChange = (key: string, value: string) => {
    setPlaceholderValues(prev => ({ ...prev, [key]: value }))
  }

  const getFilledScript = (template: string): string => {
    return fillTemplate(template, {
      ...placeholderValues,
      OFFICIAL_NAME: selectedOfficial?.name || placeholderValues.OFFICIAL_NAME,
      OFFICIAL_TITLE: selectedOfficial?.office || placeholderValues.OFFICIAL_TITLE,
    })
  }

  const copyToClipboard = async (text: string, type: 'call' | 'email') => {
    const filled = getFilledScript(text)
    await navigator.clipboard.writeText(filled)
    setShowCopied(type)
    setTimeout(() => setShowCopied(null), 2000)
  }

  const handleUseScript = () => {
    if (onSelectScript) {
      onSelectScript(script, {
        ...placeholderValues,
        OFFICIAL_NAME: selectedOfficial?.name || placeholderValues.OFFICIAL_NAME,
        OFFICIAL_TITLE: selectedOfficial?.office || placeholderValues.OFFICIAL_TITLE,
      })
    }
  }

  // Filter out official-related placeholders that are auto-filled
  const userPlaceholders = script.placeholders.filter(
    p => !['OFFICIAL_NAME', 'OFFICIAL_TITLE'].includes(p)
  )

  return (
    <article className="script-card card" aria-labelledby={`script-${script.id}`}>
      <button
        className="script-card-header"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        aria-controls={`script-content-${script.id}`}
      >
        <div className="script-card-info">
          <h3 id={`script-${script.id}`} className="script-card-title">
            {script.title}
          </h3>
          <p className="script-card-description">{script.description}</p>
        </div>
        <span
          className={`script-card-chevron ${isExpanded ? 'script-card-chevron--expanded' : ''}`}
          aria-hidden="true"
        >
          ▼
        </span>
      </button>

      {isExpanded && (
        <div
          id={`script-content-${script.id}`}
          className="script-card-content"
        >
          {userPlaceholders.length > 0 && (
            <div className="script-card-placeholders">
              <h4 className="script-card-section-title">Fill in your details:</h4>
              <div className="script-card-fields">
                {userPlaceholders.map(placeholder => (
                  <div key={placeholder} className="form-group">
                    <label
                      htmlFor={`${script.id}-${placeholder}`}
                      className="form-label"
                    >
                      {getPlaceholderLabel(placeholder)}
                    </label>
                    {placeholder === 'INCIDENT' ? (
                      <textarea
                        id={`${script.id}-${placeholder}`}
                        className="form-textarea"
                        value={placeholderValues[placeholder] || ''}
                        onChange={(e) =>
                          handleValueChange(placeholder, e.target.value)
                        }
                        placeholder={`Enter ${getPlaceholderLabel(placeholder).toLowerCase()}`}
                        rows={3}
                      />
                    ) : (
                      <input
                        type="text"
                        id={`${script.id}-${placeholder}`}
                        className="form-input"
                        value={placeholderValues[placeholder] || ''}
                        onChange={(e) =>
                          handleValueChange(placeholder, e.target.value)
                        }
                        placeholder={`Enter ${getPlaceholderLabel(placeholder).toLowerCase()}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="script-card-scripts">
            <div className="script-card-script">
              <div className="script-card-script-header">
                <h4 className="script-card-section-title">Call Script</h4>
                <button
                  onClick={() => copyToClipboard(script.callScript, 'call')}
                  className="btn btn-secondary btn-icon"
                  aria-label="Copy call script to clipboard"
                >
                  {showCopied === 'call' ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
              </div>
              <div className="script-card-script-text">
                {getFilledScript(script.callScript)}
              </div>
            </div>

            <div className="script-card-script">
              <div className="script-card-script-header">
                <h4 className="script-card-section-title">Email Script</h4>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `Subject: ${script.subjectLine}\n\n${script.emailScript}`,
                      'email'
                    )
                  }
                  className="btn btn-secondary btn-icon"
                  aria-label="Copy email script to clipboard"
                >
                  {showCopied === 'email' ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
              </div>
              <div className="script-card-script-subject">
                <strong>Subject:</strong> {getFilledScript(script.subjectLine)}
              </div>
              <div className="script-card-script-text script-card-script-text--email">
                {getFilledScript(script.emailScript)}
              </div>
            </div>
          </div>

          {onSelectScript && (
            <button
              onClick={handleUseScript}
              className="btn btn-primary script-card-use-btn"
            >
              Use this script with your officials
            </button>
          )}
        </div>
      )}
    </article>
  )
}
