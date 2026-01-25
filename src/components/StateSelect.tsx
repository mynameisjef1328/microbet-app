import { useState } from 'react'
import { US_STATES, getStateFromZip, isValidZipCode } from '../utils/zipToState'
import './StateSelect.css'

interface StateSelectProps {
  selectedState: string | null
  onStateChange: (state: string | null) => void
}

export default function StateSelect({
  selectedState,
  onStateChange,
}: StateSelectProps) {
  const [zipCode, setZipCode] = useState('')
  const [zipError, setZipError] = useState('')

  const handleZipSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setZipError('')

    if (!zipCode.trim()) {
      setZipError('Please enter a ZIP code')
      return
    }

    if (!isValidZipCode(zipCode)) {
      setZipError('Please enter a valid 5-digit ZIP code')
      return
    }

    const state = getStateFromZip(zipCode)
    if (state) {
      onStateChange(state)
    } else {
      setZipError('Could not determine state from ZIP code. Please select your state.')
    }
  }

  const handleStateSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    onStateChange(value || null)
  }

  const handleClear = () => {
    setZipCode('')
    setZipError('')
    onStateChange(null)
  }

  return (
    <div className="state-select">
      <div className="state-select-options">
        <form onSubmit={handleZipSubmit} className="state-select-zip-form">
          <div className="form-group">
            <label htmlFor="zip-code" className="form-label">
              Enter your ZIP code
            </label>
            <div className="state-select-zip-input-wrapper">
              <input
                type="text"
                id="zip-code"
                className="form-input"
                value={zipCode}
                onChange={(e) => {
                  setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))
                  setZipError('')
                }}
                placeholder="e.g., 90210"
                maxLength={5}
                inputMode="numeric"
                aria-describedby={zipError ? 'zip-error' : undefined}
              />
              <button
                type="submit"
                className="btn btn-primary state-select-zip-btn"
                aria-label="Find officials by ZIP code"
              >
                Find
              </button>
            </div>
            {zipError && (
              <p id="zip-error" className="state-select-error" role="alert">
                {zipError}
              </p>
            )}
          </div>
        </form>

        <div className="state-select-divider">
          <span>or</span>
        </div>

        <div className="form-group">
          <label htmlFor="state-select" className="form-label">
            Select your state
          </label>
          <select
            id="state-select"
            className="form-select"
            value={selectedState || ''}
            onChange={handleStateSelect}
          >
            <option value="">Choose a state...</option>
            {US_STATES.map((state) => (
              <option key={state.code} value={state.code}>
                {state.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedState && (
        <div className="state-select-current">
          <p className="state-select-current-text">
            Showing officials for:{' '}
            <strong>
              {US_STATES.find((s) => s.code === selectedState)?.name ||
                selectedState}
            </strong>
          </p>
          <button
            onClick={handleClear}
            className="state-select-clear"
            aria-label="Clear selection and choose different state"
          >
            Change
          </button>
        </div>
      )}
    </div>
  )
}
