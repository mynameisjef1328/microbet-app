import { useState, useEffect } from 'react'
import type { Official, OutreachMethod, OutreachOutcome, OutreachLog } from '../types'
import { OUTREACH_METHODS, OUTREACH_OUTCOMES } from '../types'
import './LogEntryModal.css'

interface LogEntryModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (log: Omit<OutreachLog, 'id' | 'deviceId'>) => Promise<boolean>
  official?: Official | null
}

export default function LogEntryModal({
  isOpen,
  onClose,
  onSubmit,
  official,
}: LogEntryModalProps) {
  const [method, setMethod] = useState<OutreachMethod>('call')
  const [outcome, setOutcome] = useState<OutreachOutcome>('left_voicemail')
  const [notes, setNotes] = useState('')
  const [timestamp, setTimestamp] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // Set default timestamp to now
      const now = new Date()
      const isoString = now.toISOString().slice(0, 16)
      setTimestamp(isoString)
      setMethod('call')
      setOutcome('left_voicemail')
      setNotes('')
    }
  }, [isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!official) return

    setIsSubmitting(true)

    const success = await onSubmit({
      officialId: official.id,
      officialName: official.name,
      office: official.office,
      method,
      outcome,
      timestamp: new Date(timestamp).getTime(),
      notes: notes.slice(0, 500),
    })

    setIsSubmitting(false)

    if (success) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-modal-title"
    >
      <div className="modal log-entry-modal">
        <div className="modal-header">
          <h2 id="log-modal-title" className="modal-title">
            Log Outreach
          </h2>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {official && (
              <div className="log-entry-official">
                <span className="log-entry-official-name">{official.name}</span>
                <span className="log-entry-official-office">{official.office}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="method" className="form-label">
                Contact Method
              </label>
              <select
                id="method"
                className="form-select"
                value={method}
                onChange={(e) => setMethod(e.target.value as OutreachMethod)}
                required
              >
                {OUTREACH_METHODS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="outcome" className="form-label">
                Outcome
              </label>
              <select
                id="outcome"
                className="form-select"
                value={outcome}
                onChange={(e) => setOutcome(e.target.value as OutreachOutcome)}
                required
              >
                {OUTREACH_OUTCOMES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="timestamp" className="form-label">
                Date & Time
              </label>
              <input
                type="datetime-local"
                id="timestamp"
                className="form-input"
                value={timestamp}
                onChange={(e) => setTimestamp(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="notes" className="form-label">
                Notes (optional)
              </label>
              <textarea
                id="notes"
                className="form-textarea"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional details..."
                maxLength={500}
                rows={3}
              />
              <span className="log-entry-char-count">
                {notes.length}/500
              </span>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save Log'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
