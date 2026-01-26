import { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAppContext } from '../context/AppContext';
import { OutreachLog } from '../types';
import { exportToCSV } from '../utils/csv';

export default function Log() {
  const { deviceId } = useAppContext();
  const [logs, setLogs] = useState<OutreachLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!deviceId) return;

    const q = query(
      collection(db, 'outreachLogs'),
      where('deviceId', '==', deviceId),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(q, snapshot => {
      const newLogs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as OutreachLog[];
      setLogs(newLogs);
      setLoading(false);
    }, error => {
      console.error('Error fetching logs:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [deviceId]);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const formatMethod = (method: string) => {
    const methods: Record<string, string> = {
      call: 'Phone Call',
      email: 'Email',
      website: 'Website',
      meeting: 'Meeting',
    };
    return methods[method] || method;
  };

  const formatOutcome = (outcome: string) => {
    const outcomes: Record<string, string> = {
      left_voicemail: 'Left Voicemail',
      spoke_to_staff: 'Spoke to Staff',
      no_answer: 'No Answer',
      sent_email: 'Sent Email',
      got_reply: 'Got Reply',
      other: 'Other',
    };
    return outcomes[outcome] || outcome;
  };

  return (
    <div className="page log-page">
      <div className="page-header">
        <h1>Outreach Log</h1>
        {logs.length > 0 && (
          <button
            className="btn btn-secondary"
            onClick={() => exportToCSV(logs)}
            aria-label="Export logs to CSV file"
          >
            Export CSV
          </button>
        )}
      </div>

      <p className="page-intro">
        Track your civic engagement. Every contact you make is recorded here.
      </p>

      {loading ? (
        <div className="loading">Loading your logs...</div>
      ) : logs.length === 0 ? (
        <div className="empty-state">
          <p>No outreach recorded yet.</p>
          <p>After contacting an official, you'll be prompted to log your action.</p>
        </div>
      ) : (
        <div className="logs-list">
          {logs.map(log => (
            <article key={log.id} className="log-entry">
              <div className="log-header">
                <h3>{log.officialName}</h3>
                <span className="log-date">{formatDate(log.timestamp)}</span>
              </div>
              <p className="log-office">{log.office}</p>
              <div className="log-details">
                <span className="log-method">{formatMethod(log.method)}</span>
                <span className="log-outcome">{formatOutcome(log.outcome)}</span>
              </div>
              {log.notes && <p className="log-notes">{log.notes}</p>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
