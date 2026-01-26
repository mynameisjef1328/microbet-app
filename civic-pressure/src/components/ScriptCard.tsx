import { useState } from 'react';
import { Script, PlaceholderValues } from '../types';
import { fillTemplate, copyToClipboard, getDefaultPlaceholders } from '../utils/templates';

interface ScriptCardProps {
  script: Script;
}

export default function ScriptCard({ script }: ScriptCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [values, setValues] = useState<PlaceholderValues>(getDefaultPlaceholders());
  const [copied, setCopied] = useState<'call' | 'email' | null>(null);

  const handleCopy = async (type: 'call' | 'email') => {
    const template = type === 'call' ? script.callScript : script.emailScript;
    const filled = fillTemplate(template, values);
    const success = await copyToClipboard(filled);
    if (success) {
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  const updateValue = (key: keyof PlaceholderValues, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  return (
    <article className="script-card" aria-labelledby={`script-${script.id}`}>
      <button
        className="script-header"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls={`script-content-${script.id}`}
      >
        <h3 id={`script-${script.id}`}>{script.title}</h3>
        <span className="expand-icon" aria-hidden="true">
          {expanded ? '−' : '+'}
        </span>
      </button>

      <p className="script-description">{script.description}</p>

      {expanded && (
        <div id={`script-content-${script.id}`} className="script-content">
          <div className="placeholder-form">
            <h4>Fill in your details</h4>
            <div className="placeholder-fields">
              <div className="form-group">
                <label htmlFor={`${script.id}-name`}>Your Name</label>
                <input
                  id={`${script.id}-name`}
                  type="text"
                  value={values.NAME}
                  onChange={e => updateValue('NAME', e.target.value)}
                  placeholder="Jane Smith"
                />
              </div>
              <div className="form-group">
                <label htmlFor={`${script.id}-city`}>Your City</label>
                <input
                  id={`${script.id}-city`}
                  type="text"
                  value={values.CITY}
                  onChange={e => updateValue('CITY', e.target.value)}
                  placeholder="Springfield"
                />
              </div>
              <div className="form-group">
                <label htmlFor={`${script.id}-incident`}>Issue/Incident</label>
                <input
                  id={`${script.id}-incident`}
                  type="text"
                  value={values.INCIDENT}
                  onChange={e => updateValue('INCIDENT', e.target.value)}
                  placeholder="the recent policy change regarding..."
                />
              </div>
              <div className="form-group">
                <label htmlFor={`${script.id}-ask`}>Your Ask</label>
                <input
                  id={`${script.id}-ask`}
                  type="text"
                  value={values.ASK}
                  onChange={e => updateValue('ASK', e.target.value)}
                  placeholder="assistance with..."
                />
              </div>
              <div className="form-group">
                <label htmlFor={`${script.id}-date`}>Response By Date</label>
                <input
                  id={`${script.id}-date`}
                  type="text"
                  value={values.DATE}
                  onChange={e => updateValue('DATE', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="script-outputs">
            <div className="script-output">
              <div className="script-output-header">
                <h4>Call Script</h4>
                <button
                  className="btn btn-small"
                  onClick={() => handleCopy('call')}
                  aria-label="Copy call script to clipboard"
                >
                  {copied === 'call' ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="script-text">{fillTemplate(script.callScript, values)}</pre>
            </div>

            <div className="script-output">
              <div className="script-output-header">
                <h4>Email Script</h4>
                <button
                  className="btn btn-small"
                  onClick={() => handleCopy('email')}
                  aria-label="Copy email script to clipboard"
                >
                  {copied === 'email' ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="script-subject">
                <strong>Subject:</strong> {script.subject}
              </p>
              <pre className="script-text">{fillTemplate(script.emailScript, values)}</pre>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
