import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { getStateFromZip, getAllStates, getStateName } from '../utils/location';

export default function LocationPicker() {
  const { selectedState, zipCode, updateLocation } = useAppContext();
  const [inputZip, setInputZip] = useState(zipCode);
  const [inputState, setInputState] = useState(selectedState);
  const [error, setError] = useState('');

  const states = getAllStates();

  const handleZipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!/^\d{5}$/.test(inputZip)) {
      setError('Please enter a valid 5-digit ZIP code');
      return;
    }

    const state = getStateFromZip(inputZip);
    if (state) {
      updateLocation(state, inputZip);
      setInputState(state);
    } else {
      setError('Could not determine state from ZIP. Please select your state below.');
    }
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const state = e.target.value;
    setInputState(state);
    updateLocation(state, inputZip);
    setError('');
  };

  return (
    <section className="location-picker" aria-labelledby="location-heading">
      <h2 id="location-heading" className="sr-only">Select Your Location</h2>

      <form onSubmit={handleZipSubmit} className="zip-form">
        <div className="form-group">
          <label htmlFor="zipCode">Enter your ZIP code</label>
          <div className="input-group">
            <input
              type="text"
              id="zipCode"
              value={inputZip}
              onChange={e => setInputZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
              placeholder="12345"
              maxLength={5}
              pattern="\d{5}"
              aria-describedby="zip-error"
            />
            <button type="submit" className="btn btn-primary">
              Find Officials
            </button>
          </div>
          {error && <p id="zip-error" className="error-message">{error}</p>}
        </div>
      </form>

      <div className="state-select">
        <label htmlFor="state">Or select your state</label>
        <select
          id="state"
          value={inputState}
          onChange={handleStateChange}
        >
          <option value="">Choose a state...</option>
          {states.map(state => (
            <option key={state.code} value={state.code}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      {selectedState && (
        <p className="current-location">
          Showing officials for <strong>{getStateName(selectedState)}</strong>
        </p>
      )}
    </section>
  );
}
