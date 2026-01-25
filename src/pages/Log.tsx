import { useState } from 'react'
import { useOutreachLogs } from '../hooks/useOutreachLogs'
import { useOfficials } from '../hooks/useOfficials'
import LogEntryModal from '../components/LogEntryModal'
import Toast from '../components/Toast'
import { logsToCSV, downloadCSV } from '../utils/csvExport'
import { OUTREACH_METHODS, OUTREACH_OUTCOMES } from '../types'
import type { Official } from '../types'
import './Log.css'

export default function Log() {
  const { logs, isLoading, addLog, deleteLog } = useOutreachLogs()
  const { allOfficials } = useOfficials()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedOfficial, setSelectedOfficial] = useState<Official | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)

  const handleAddNew = () => {
    setSelectedOfficial(null)
    setIsModalOpen(true)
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

  const handleDeleteLog = async (logId: string) => {
    if (window.confirm('Are you sure you want to delete this log entry?')) {
      const success = await deleteLog(logId)
      if (success) {
        setToast({ message: 'Log entry deleted.', type: 'success' })
      } else {
        setToast({ message: 'Failed to delete log.', type: 'error' })
      }
    }
  }

  const handleExportCSV = () => {
    if (logs.length === 0) {
      setToast({ message: 'No logs to export.', type: 'info' })
      return
    }
    const csv = logsToCSV(logs)
    const filename = `civic-pressure-logs-${new Date().toISOString().split('T')[0]}.csv`
    downloadCSV(csv, filename)
    setToast({ message: 'Logs exported successfully!', type: 'success' })
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const getMethodLabel = (method: string) => {
    return OUTREACH_METHODS.find(m => m.value === method)?.label || method
  }

  const getOutcomeLabel = (outcome: string) => {
    return OUTREACH_OUTCOMES.find(o => o.value === outcome)?.label || outcome
  }

  return (
    <div className="container" id="main-content">
      <div className="log-page">
        <header className="page-header">
          <div className="log-header-content">
            <div>
              <h1 className="page-title">Outreach Log</h1>
              <p className="page-subtitle">
                Track your civic engagement and hold yourself accountable.
              </p>
            </div>
            <div className="log-header-actions">
              <button
                onClick={handleExportCSV}
                className="btn btn-secondary"
                disabled={logs.length === 0}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Export CSV
              </button>
              <button onClick={handleAddNew} className="btn btn-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Add Entry
              </button>
            </div>
          </div>
        </header>

        <section className="section">
          {isLoading ? (
            <div className="loading">
              <div className="loading-spinner" aria-label="Loading logs" />
            </div>
          ) : logs.length > 0 ? (
            <div className="log-list">
              {logs.map(log => (
                <article key={log.id} className="log-entry card">
                  <div className="log-entry-header">
                    <div className="log-entry-info">
                      <h3 className="log-entry-official">{log.officialName}</h3>
                      <p className="log-entry-office">{log.office}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteLog(log.id!)}
                      className="log-entry-delete"
                      aria-label={`Delete log for ${log.officialName}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                  <div className="log-entry-details">
                    <div className="log-entry-badges">
                      <span className="badge badge-info">{getMethodLabel(log.method)}</span>
                      <span className="badge badge-success">{getOutcomeLabel(log.outcome)}</span>
                    </div>
                    <div className="log-entry-datetime">
                      <span>{formatDate(log.timestamp)}</span>
                      <span>at {formatTime(log.timestamp)}</span>
                    </div>
                  </div>
                  {log.notes && (
                    <p className="log-entry-notes">{log.notes}</p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📝</div>
              <h3 className="empty-state-title">No outreach logged yet</h3>
              <p className="empty-state-text">
                Start tracking your civic engagement by logging your first outreach.
              </p>
              <button onClick={handleAddNew} className="btn btn-primary">
                Log Your First Outreach
              </button>
            </div>
          )}
        </section>

        <section className="section" aria-labelledby="log-tips-title">
          <h2 id="log-tips-title" className="section-title">
            Why Track Your Outreach?
          </h2>
          <div className="log-tips card">
            <div className="log-tip">
              <span className="log-tip-icon" aria-hidden="true">📊</span>
              <div>
                <h3 className="log-tip-title">Stay Accountable</h3>
                <p className="log-tip-text">
                  Tracking helps you maintain consistent engagement over time.
                </p>
              </div>
            </div>
            <div className="log-tip">
              <span className="log-tip-icon" aria-hidden="true">🔄</span>
              <div>
                <h3 className="log-tip-title">Follow Up Effectively</h3>
                <p className="log-tip-text">
                  Know when and how you last contacted each official.
                </p>
              </div>
            </div>
            <div className="log-tip">
              <span className="log-tip-icon" aria-hidden="true">📈</span>
              <div>
                <h3 className="log-tip-title">See Your Impact</h3>
                <p className="log-tip-text">
                  Watch your civic engagement grow over time in the dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <LogEntryModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedOfficial(null)
        }}
        onSubmit={handleLogSubmit}
        official={selectedOfficial || (allOfficials[0] || null)}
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
