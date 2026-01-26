import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Official, OutreachLog } from '../types';
import { useAppContext } from '../context/AppContext';

interface LogModalProps {
  official: Official;
  defaultMethod: 'call' | 'email' | 'website' | 'meeting';
  onClose: () => void;
}

export default function LogModal({ official, defaultMethod, onClose }: LogModalProps) {
  const { deviceId } = useAppContext();
  const [method, setMethod] = useState<OutreachLog['method']>(defaultMethod);
  const [outcome, setOutcome] = useState<OutreachLog['outcome']>('sent_email');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const log: Omit<OutreachLog, 'id'> = {
      deviceId,
      officialId: official.id,
      officialName: official.name,
      office: official.office,
      method,
      outcome,
      timestamp: Date.now(),
      notes: notes.slice(0, 500),
    };

    try {
      await addDoc(collection(db, 'outreachLogs'), log);
      onClose();
    } catch (err) {
      console.error('Error saving log:', err);
      setError('Failed to save log. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="log-modal-title">
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2 id="log-modal-title">Log Your Outreach</h2>
        <p className="modal-subtitle">Record your contact with {official.name}</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="method">Method</label>
            <select
              id="method"
              value={method}
              onChange={e => setMethod(e.target.value as OutreachLog['method'])}
            >
              <option value="call">Phone Call</option>
              <option value="email">Email</option>
              <option value="website">Website Form</option>
              <option value="meeting">Meeting</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="outcome">Outcome</label>
            <select
              id="outcome"
              value={outcome}
              onChange={e => setOutcome(e.target.value as OutreachLog['outcome'])}
            >
              <option value="left_voicemail">Left Voicemail</option>
              <option value="spoke_to_staff">Spoke to Staff</option>
              <option value="no_answer">No Answer</option>
              <option value="sent_email">Sent Email</option>
              <option value="got_reply">Got Reply</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes (optional, max 500 chars)</label>
            <textarea
              id="notes"
              value={notes}
              onChange={e => setNotes(e.target.value.slice(0, 500))}
              placeholder="Any details you want to remember..."
              rows={3}
            />
            <span className="char-count">{notes.length}/500</span>
          </div>

          {error && <p className="error-message">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Skip
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Log'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
