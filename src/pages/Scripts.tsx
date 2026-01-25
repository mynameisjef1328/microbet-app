import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ScriptCard from '../components/ScriptCard'
import { useScripts } from '../hooks/useScripts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Script, PlaceholderValues } from '../types'
import './Scripts.css'

export default function Scripts() {
  const navigate = useNavigate()
  const { scripts } = useScripts()
  const [, setPlaceholderValues] = useLocalStorage<PlaceholderValues>('civic_pressure_values', {})
  const [selectedScriptId, setSelectedScriptId] = useLocalStorage<string | null>('civic_pressure_script', null)
  const [expandedScript, setExpandedScript] = useState<string | null>(null)

  const handleSelectScript = (script: Script, values: PlaceholderValues) => {
    setSelectedScriptId(script.id)
    setPlaceholderValues(values)
    navigate('/')
  }

  return (
    <div className="container" id="main-content">
      <div className="scripts-page">
        <header className="page-header">
          <h1 className="page-title">Script Library</h1>
          <p className="page-subtitle">
            Choose a script template, customize it with your details, and use it to contact your officials.
          </p>
        </header>

        <section className="section">
          <div className="scripts-intro card">
            <h2 className="scripts-intro-title">How to use these scripts</h2>
            <ol className="scripts-intro-steps">
              <li>Click on a script to expand it and see the full template</li>
              <li>Fill in the placeholder fields with your specific details</li>
              <li>Copy the script or click "Use this script" to apply it to your officials</li>
              <li>Call or email your representatives using the prepared message</li>
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="scripts-list-title">
          <h2 id="scripts-list-title" className="section-title">
            Available Scripts
          </h2>
          <div className="scripts-list">
            {scripts.map(script => (
              <ScriptCard
                key={script.id}
                script={script}
                onSelectScript={handleSelectScript}
                expanded={expandedScript === script.id || selectedScriptId === script.id}
              />
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="tips-title">
          <h2 id="tips-title" className="section-title">
            Writing Tips
          </h2>
          <div className="scripts-tips card">
            <div className="scripts-tip">
              <h3 className="scripts-tip-title">Be Clear and Specific</h3>
              <p className="scripts-tip-text">
                State exactly what action you want the official to take. Vague requests are easier to ignore.
              </p>
            </div>
            <div className="scripts-tip">
              <h3 className="scripts-tip-title">Keep It Professional</h3>
              <p className="scripts-tip-text">
                Use respectful language even when expressing strong disagreement. Personal attacks undermine your message.
              </p>
            </div>
            <div className="scripts-tip">
              <h3 className="scripts-tip-title">Make It Personal</h3>
              <p className="scripts-tip-text">
                Share how the issue affects you personally. Constituent stories are more memorable than statistics.
              </p>
            </div>
            <div className="scripts-tip">
              <h3 className="scripts-tip-title">Request a Response</h3>
              <p className="scripts-tip-text">
                Always ask for a written response. This creates accountability and gives you something to follow up on.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
