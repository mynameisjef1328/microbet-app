import { Link } from 'react-router-dom'
import { useOutreachLogs } from '../hooks/useOutreachLogs'
import { useDashboardStats } from '../hooks/useDashboardStats'
import { OUTREACH_METHODS } from '../types'
import './Dashboard.css'

export default function Dashboard() {
  const { logs, isLoading } = useOutreachLogs()
  const stats = useDashboardStats(logs)

  const getMethodLabel = (method: string) => {
    return OUTREACH_METHODS.find(m => m.value === method)?.label || method
  }

  // Sort officials by count
  const sortedOfficials = Object.entries(stats.actionsByOfficial)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  return (
    <div className="container" id="main-content">
      <div className="dashboard-page">
        <header className="page-header">
          <h1 className="page-title">Your Dashboard</h1>
          <p className="page-subtitle">
            Track your civic engagement progress and impact over time.
          </p>
        </header>

        {isLoading ? (
          <div className="loading">
            <div className="loading-spinner" aria-label="Loading dashboard" />
          </div>
        ) : logs.length > 0 ? (
          <>
            <section className="section" aria-labelledby="stats-title">
              <h2 id="stats-title" className="visually-hidden">
                Engagement Statistics
              </h2>
              <div className="dashboard-stats">
                <div className="dashboard-stat card">
                  <span className="dashboard-stat-value">{stats.totalActionsThisWeek}</span>
                  <span className="dashboard-stat-label">This Week</span>
                </div>
                <div className="dashboard-stat card">
                  <span className="dashboard-stat-value">{stats.totalActionsThisMonth}</span>
                  <span className="dashboard-stat-label">This Month</span>
                </div>
                <div className="dashboard-stat card">
                  <span className="dashboard-stat-value">{logs.length}</span>
                  <span className="dashboard-stat-label">Total Actions</span>
                </div>
                <div className="dashboard-stat card dashboard-stat--highlight">
                  <span className="dashboard-stat-value">{stats.responsesReceived}</span>
                  <span className="dashboard-stat-label">Responses Received</span>
                </div>
              </div>
            </section>

            <div className="dashboard-grid">
              <section className="section" aria-labelledby="methods-title">
                <h2 id="methods-title" className="section-title">
                  By Contact Method
                </h2>
                <div className="dashboard-breakdown card">
                  {OUTREACH_METHODS.map(method => (
                    <div key={method.value} className="dashboard-breakdown-item">
                      <div className="dashboard-breakdown-info">
                        <span className="dashboard-breakdown-label">
                          {method.label}
                        </span>
                        <span className="dashboard-breakdown-value">
                          {stats.actionsByMethod[method.value] || 0}
                        </span>
                      </div>
                      <div className="dashboard-breakdown-bar">
                        <div
                          className="dashboard-breakdown-fill"
                          style={{
                            width: `${Math.min(
                              ((stats.actionsByMethod[method.value] || 0) / logs.length) * 100,
                              100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="section" aria-labelledby="officials-title">
                <h2 id="officials-title" className="section-title">
                  Top Officials Contacted
                </h2>
                <div className="dashboard-breakdown card">
                  {sortedOfficials.length > 0 ? (
                    sortedOfficials.map(([official, count]) => (
                      <div key={official} className="dashboard-breakdown-item">
                        <div className="dashboard-breakdown-info">
                          <span className="dashboard-breakdown-label dashboard-breakdown-label--official">
                            {official}
                          </span>
                          <span className="dashboard-breakdown-value">{count}</span>
                        </div>
                        <div className="dashboard-breakdown-bar">
                          <div
                            className="dashboard-breakdown-fill dashboard-breakdown-fill--alt"
                            style={{
                              width: `${Math.min(
                                (count / sortedOfficials[0][1]) * 100,
                                100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="dashboard-empty">No officials contacted yet.</p>
                  )}
                </div>
              </section>
            </div>

            <section className="section" aria-labelledby="encouragement-title">
              <h2 id="encouragement-title" className="visually-hidden">
                Encouragement
              </h2>
              <div className="dashboard-encouragement card">
                <p className="dashboard-encouragement-text">
                  {stats.totalActionsThisWeek === 0 ? (
                    <>
                      You haven't logged any outreach this week yet.{' '}
                      <Link to="/">Contact an official today!</Link>
                    </>
                  ) : stats.totalActionsThisWeek < 3 ? (
                    <>
                      Great start! You've made {stats.totalActionsThisWeek} contact
                      {stats.totalActionsThisWeek === 1 ? '' : 's'} this week. Keep the momentum going!
                    </>
                  ) : stats.totalActionsThisWeek < 7 ? (
                    <>
                      Excellent work! {stats.totalActionsThisWeek} contacts this week shows real dedication
                      to civic engagement.
                    </>
                  ) : (
                    <>
                      Outstanding! You're a civic engagement champion with {stats.totalActionsThisWeek} contacts
                      this week. Your voice matters!
                    </>
                  )}
                </p>
              </div>
            </section>
          </>
        ) : (
          <section className="section">
            <div className="empty-state">
              <div className="empty-state-icon">📊</div>
              <h3 className="empty-state-title">No data yet</h3>
              <p className="empty-state-text">
                Start logging your outreach to see your engagement statistics here.
              </p>
              <Link to="/" className="btn btn-primary">
                Get Started
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
