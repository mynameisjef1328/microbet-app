import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAppContext } from '../context/AppContext';
import { OutreachLog } from '../types';

export default function Dashboard() {
  const { deviceId } = useAppContext();
  const [logs, setLogs] = useState<OutreachLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!deviceId) return;

    const q = query(
      collection(db, 'outreachLogs'),
      where('deviceId', '==', deviceId)
    );

    const unsubscribe = onSnapshot(q, snapshot => {
      const newLogs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as OutreachLog[];
      setLogs(newLogs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [deviceId]);

  const now = Date.now();
  const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000;
  const oneMonthAgo = now - 30 * 24 * 60 * 60 * 1000;

  const thisWeek = logs.filter(l => l.timestamp >= oneWeekAgo);
  const thisMonth = logs.filter(l => l.timestamp >= oneMonthAgo);
  const replies = logs.filter(l => l.outcome === 'got_reply');

  const byOfficial = logs.reduce((acc, log) => {
    acc[log.officialName] = (acc[log.officialName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byMethod = logs.reduce((acc, log) => {
    acc[log.method] = (acc[log.method] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const methodLabels: Record<string, string> = {
    call: 'Phone Calls',
    email: 'Emails',
    website: 'Website Forms',
    meeting: 'Meetings',
  };

  if (loading) {
    return (
      <div className="page dashboard-page">
        <h1>Dashboard</h1>
        <div className="loading">Loading your stats...</div>
      </div>
    );
  }

  return (
    <div className="page dashboard-page">
      <h1>Dashboard</h1>
      <p className="page-intro">Track your civic engagement over time.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">{thisWeek.length}</span>
          <span className="stat-label">This Week</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{thisMonth.length}</span>
          <span className="stat-label">This Month</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{logs.length}</span>
          <span className="stat-label">Total Actions</span>
        </div>
        <div className="stat-card highlight">
          <span className="stat-value">{replies.length}</span>
          <span className="stat-label">Responses Received</span>
        </div>
      </div>

      {logs.length > 0 && (
        <>
          <section className="dashboard-section">
            <h2>By Official</h2>
            <div className="breakdown-list">
              {Object.entries(byOfficial)
                .sort((a, b) => b[1] - a[1])
                .map(([name, count]) => (
                  <div key={name} className="breakdown-item">
                    <span className="breakdown-name">{name}</span>
                    <span className="breakdown-count">{count}</span>
                  </div>
                ))}
            </div>
          </section>

          <section className="dashboard-section">
            <h2>By Method</h2>
            <div className="breakdown-list">
              {Object.entries(byMethod)
                .sort((a, b) => b[1] - a[1])
                .map(([method, count]) => (
                  <div key={method} className="breakdown-item">
                    <span className="breakdown-name">{methodLabels[method] || method}</span>
                    <span className="breakdown-count">{count}</span>
                  </div>
                ))}
            </div>
          </section>
        </>
      )}

      {logs.length === 0 && (
        <div className="empty-state">
          <p>No outreach logged yet. Start contacting officials to see your stats!</p>
        </div>
      )}
    </div>
  );
}
