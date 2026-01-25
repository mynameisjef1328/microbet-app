import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import StateSelect from '../components/StateSelect'
import OfficialCard from '../components/OfficialCard'
import EffectiveTipsCard from '../components/EffectiveTipsCard'
import LogEntryModal from '../components/LogEntryModal'
import Toast from '../components/Toast'
import { useOfficials } from '../hooks/useOfficials'
import { useOutreachLogs } from '../hooks/useOutreachLogs'
import { useScripts } from '../hooks/useScripts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { fillTemplate } from '../utils/templateFill'
import type { Official, Script, PlaceholderValues } from '../types'
import './Home.css'

export default function Home() {
  const [savedState, setSavedState] = useLocalStorage<string | null>('civic_pressure_state', null)
  const { officials, isLoading } = useOfficials({ state: savedState })
  const { addLog } = useOutreachLogs()
  const { scripts } = useScripts()

  const [selectedOfficial, setSelectedOfficial] = useState<Official | null>(null)
  const [isLogModalOpen, setIsLogModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)

  // Quick script state
  const [selectedScriptId, setSelectedScriptId] = useState<string | null>(null)
  const [placeholderValues, setPlaceholderValues] = useLocalStorage<PlaceholderValues>('civic_pressure_values', {})

  const selectedScript = useMemo(() => {
    return scripts.find(s => s.id === selectedScriptId) || null
  }, [scripts, selectedScriptId])

  const filledScript = useMemo(() => {
    if (!selectedScript) return null
    return {
      subjectLine: fillTemplate(selectedScript.subjectLine, placeholderValues),
      emailBody: fillTemplate(selectedScript.emailScript, placeholderValues),
    }
  }, [selectedScript, placeholderValues])

  const handleLogAction = (official: Official) => {
    setSelectedOfficial(official)
    setIsLogModalOpen(true)
  }

  const handleLogSubmit = async (log: Parameters<typeof addLog>[0]) => {
    const success = await addLog(log)
    if (success) {
      setToast({ message: 'Outreach logged successfully!', type: 'success' })
    } else {
      setToast({ message: 'Failed to save log. Please try again.', type: 'error' })
    }
    return success
  }

  const handleScriptSelect = (script: Script, values: PlaceholderValues) => {
    setSelectedScriptId(script.id)
    setPlaceholderValues(prev => ({ ...prev, ...values }))
    setToast({ message: 'Script selected! Scroll down to use it with your officials.', type: 'info' })
  }

  return (
    <div className="container" id="main-content">
      <div className="home">
        <header className="page-header">
          <h1 className="page-title">Contact Your Officials</h1>
          <p className="page-subtitle">
            Turn concern into action. Find your representatives and make your voice heard.
          </p>
        </header>

        <section className="section" aria-labelledby="location-title">
          <h2 id="location-title" className="section-title">
            Your Location
          </h2>
          <div className="card">
            <StateSelect
              selectedState={savedState}
              onStateChange={setSavedState}
            />
          </div>
        </section>

        <section className="section" aria-labelledby="scripts-title">
          <div className="section-header">
            <h2 id="scripts-title" className="section-title">
              Quick Scripts
            </h2>
            <Link to="/scripts" className="home-scripts-link">
              View all scripts
            </Link>
          </div>
          <div className="home-quick-scripts">
            {scripts.slice(0, 3).map(script => (
              <button
                key={script.id}
                className={`home-quick-script ${selectedScriptId === script.id ? 'home-quick-script--selected' : ''}`}
                onClick={() => handleScriptSelect(script, placeholderValues)}
                aria-pressed={selectedScriptId === script.id}
              >
                <span className="home-quick-script-title">{script.title}</span>
                <span className="home-quick-script-desc">{script.description}</span>
              </button>
            ))}
          </div>
          {selectedScript && (
            <div className="home-selected-script card">
              <p className="home-selected-script-label">Selected script:</p>
              <p className="home-selected-script-title">{selectedScript.title}</p>
              <Link to="/scripts" className="btn btn-secondary">
                Customize script
              </Link>
            </div>
          )}
        </section>

        {savedState ? (
          <section className="section" aria-labelledby="officials-title">
            <h2 id="officials-title" className="section-title">
              Your Officials
            </h2>
            {isLoading ? (
              <div className="loading">
                <div className="loading-spinner" aria-label="Loading officials" />
              </div>
            ) : officials.length > 0 ? (
              <div className="home-officials-grid">
                {officials.map(official => (
                  <OfficialCard
                    key={official.id}
                    official={official}
                    onLogAction={handleLogAction}
                    selectedScript={filledScript}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <h3 className="empty-state-title">No officials found</h3>
                <p className="empty-state-text">
                  We don't have data for this state yet. Please try a different state.
                </p>
              </div>
            )}
          </section>
        ) : (
          <section className="section">
            <div className="empty-state">
              <div className="empty-state-icon">🗺️</div>
              <h3 className="empty-state-title">Select your state</h3>
              <p className="empty-state-text">
                Enter your ZIP code or choose your state above to see your elected officials.
              </p>
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="tips-heading">
          <h2 id="tips-heading" className="visually-hidden">
            Tips for Effective Communication
          </h2>
          <EffectiveTipsCard />
        </section>
      </div>

      <LogEntryModal
        isOpen={isLogModalOpen}
        onClose={() => {
          setIsLogModalOpen(false)
          setSelectedOfficial(null)
        }}
        onSubmit={handleLogSubmit}
        official={selectedOfficial}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}
